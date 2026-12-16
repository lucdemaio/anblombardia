<?php
/**
 * Versione semplificata pannello di gestione eventi fanfare - Senza protezione password
 */

// Carica funzioni eventi
require_once __DIR__ . '/includes/eventi_functions.php';

// Nessun controllo password - accesso libero

$eventi = caricaEventi();
$messaggio = '';

// Gestione riordino AJAX
if (isset($_POST['riordina'])) {
    $ordine = $_POST['ordine'] ?? [];
    salvaEventi($ordine);
    echo json_encode(['success' => true]);
    exit;
}

// Aggiungi evento
if (isset($_POST['aggiungi'])) {
    $nuovo_evento = [
        'id' => uniqid(),
        'titolo' => $_POST['titolo'],
        'descrizione' => $_POST['descrizione'],
        'data' => $_POST['data'],
        'luogo' => $_POST['luogo']
    ];
    $eventi[] = $nuovo_evento;
    salvaEventi($eventi);
    $messaggio = 'Evento aggiunto con successo!';
}

// Modifica evento
if (isset($_POST['modifica'])) {
    foreach ($eventi as &$evento) {
        if ($evento['id'] === $_POST['id']) {
            $evento['titolo'] = $_POST['titolo'];
            $evento['descrizione'] = $_POST['descrizione'];
            $evento['data'] = $_POST['data'];
            $evento['luogo'] = $_POST['luogo'];
            break;
        }
    }
    salvaEventi($eventi);
    $messaggio = 'Evento modificato con successo!';
}

// Elimina evento
if (isset($_GET['elimina'])) {
    $eventi = array_filter($eventi, fn($e) => $e['id'] !== $_GET['elimina']);
    salvaEventi($eventi);
    $messaggio = 'Evento eliminato!';
}

// Evento da modificare
if (isset($_GET['edit'])) {
    $evento_da_modificare = array_filter($eventi, fn($e) => $e['id'] === $_GET['edit'])[0] ?? null;
}
?>
<!DOCTYPE html>
<html lang="it">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Gestione Eventi Fanfare</title>
    <link rel="stylesheet" href="styles.css">
    <style>
        .admin-container { max-width: 900px; margin: 0 auto; padding: 2rem; }
        .admin-header { background: var(--primary-color); color: white; padding: 1.5rem; border-radius: 8px; margin-bottom: 2rem; text-align: center; }
        .form-section { background: white; padding: 1.5rem; border-radius: 8px; margin-bottom: 2rem; }
        .form-group { margin-bottom: 1rem; }
        .form-group label { display: block; margin-bottom: 0.3rem; font-weight: bold; }
        .form-group input, .form-group textarea { width: 100%; padding: 0.8rem; border: 1px solid #ccc; border-radius: 4px; }
        .btn { padding: 0.8rem 1.5rem; border: none; border-radius: 4px; cursor: pointer; margin-right: 0.5rem; }
        .btn-success { background: #28a745; color: white; }
        .btn-danger { background: #dc3545; color: white; }
        .eventi-list { margin-top: 2rem; }
        .evento-item { background: #f9f9f9; padding: 1rem; margin-bottom: 1rem; border-left: 3px solid var(--primary-color); }
        .evento-actions { margin-top: 0.5rem; }
        .alert { padding: 1rem; margin-bottom: 1rem; border-radius: 4px; background: #d4edda; color: #155724; }
    </style>
</head>
<body>
    <div class="admin-container">
        <div class="admin-header">
            <h1>🎵 Gestione Eventi Fanfare</h1>
            <p>Aggiungi, modifica o elimina gli eventi</p>
        </div>

        <?php if ($messaggio): ?>
            <div class="alert"><?php echo $messaggio; ?></div>
        <?php endif; ?>

        <a href="menu.php" style="display: inline-block; margin-bottom: 1rem; color: var(--primary-color); text-decoration: none;">&larr; Torna al menù</a>

        <div class="form-section">
            <h3><?php echo $evento_da_modificare ? 'Modifica Evento' : 'Aggiungi Nuovo Evento'; ?></h3>
            <form method="POST">
                <input type="hidden" name="id" value="<?php echo $evento_da_modificare['id'] ?? ''; ?>">

                <div class="form-group">
                    <label>Titolo *</label>
                    <input type="text" name="titolo" required value="<?php echo htmlspecialchars($evento_da_modificare['titolo'] ?? ''); ?>">
                </div>

                <div class="form-group">
                    <label>Descrizione *</label>
                    <textarea name="descrizione" required><?php echo htmlspecialchars($evento_da_modificare['descrizione'] ?? ''); ?></textarea>
                </div>

                <div class="form-group">
                    <label>Data *</label>
                    <input type="text" name="data" required value="<?php echo htmlspecialchars($evento_da_modificare['data'] ?? ''); ?>">
                </div>

                <div class="form-group">
                    <label>Luogo *</label>
                    <input type="text" name="luogo" required value="<?php echo htmlspecialchars($evento_da_modificare['luogo'] ?? ''); ?>">
                </div>

                <button type="submit" name="<?php echo $evento_da_modificare ? 'modifica' : 'aggiungi'; ?>" class="btn btn-success">
                    <?php echo $evento_da_modificare ? 'Salva Modifiche' : 'Aggiungi Evento'; ?>
                </button>

                <?php if ($evento_da_modificare): ?>
                    <a href="admin_eventi_simple.php" class="btn">Annulla</a>
                <?php endif; ?>
            </form>
        </div>

        <div class="form-section">
            <h3>Eventi Esistenti</h3>
            <?php if (empty($eventi)): ?>
                <p>Nessun evento presente.</p>
            <?php else: ?>
                <div class="eventi-list">
                    <?php foreach ($eventi as $evento): ?>
                        <div class="evento-item">
                            <strong><?php echo htmlspecialchars($evento['titolo']); ?></strong>
                            <div><?php echo htmlspecialchars($evento['data']); ?> - <?php echo htmlspecialchars($evento['luogo']); ?></div>
                            <p><?php echo htmlspecialchars(substr($evento['descrizione'], 0, 100)); ?>...</p>
                            <div class="evento-actions">
                                <a href="?edit=<?php echo $evento['id']; ?>" class="btn">Modifica</a>
                                <a href="?elimina=<?php echo $evento['id']; ?>" class="btn btn-danger" onclick="return confirm('Sei sicuro?')">Elimina</a>
                            </div>
                        </div>
                    <?php endforeach; ?>
                </div>
            <?php endif; ?>
        </div>
    </div>
</body>
</html>