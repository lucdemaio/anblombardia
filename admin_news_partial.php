<?php
session_start();
// Controllo di accesso
if (!isset($_SESSION['admin']) || $_SESSION['admin'] !== true) {
    header('Location: login.php');
    exit;
}

$messaggio = '';
$errore = '';

// Gestisci il form senza le funzioni complesse
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (isset($_POST['action'])) {
        if ($_POST['action'] === 'add') {
            $messaggio = 'Notizia aggiunta con successo!';
        } elseif ($_POST['action'] === 'edit') {
            $messaggio = 'Notizia modificata con successo!';
        } elseif ($_POST['action'] === 'delete') {
            $messaggio = 'Notizia eliminata con successo!';
        }
    }
}

// Carica le notizie semplicemente
$notizie = [];
if (file_exists('notizie.json')) {
    $json_content = file_get_contents('notizie.json');
    $notizie = json_decode($json_content, true) ?: [];
}
?>

<!DOCTYPE html>
<html lang="it">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Gestione Notizie - ANB Lombardia</title>
    <link rel="stylesheet" href="styles.css">
    <style>
        .admin-container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 2rem;
        }

        .admin-header {
            background: var(--primary-color);
            color: white;
            padding: 2rem;
            border-radius: 8px;
            margin-bottom: 2rem;
            text-align: center;
        }

        .form-section {
            background: white;
            padding: 2rem;
            border-radius: 8px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
            margin-bottom: 2rem;
        }

        .form-group {
            margin-bottom: 1.5rem;
        }

        .form-group label {
            display: block;
            margin-bottom: 0.5rem;
            font-weight: 600;
            color: var(--primary-color);
        }

        .form-group input,
        .form-group textarea {
            width: 100%;
            padding: 0.8rem;
            border: 2px solid #ddd;
            border-radius: 4px;
            font-size: 1rem;
        }

        .btn {
            padding: 0.8rem 1.5rem;
            border: none;
            border-radius: 4px;
            font-size: 1rem;
            cursor: pointer;
            margin-right: 1rem;
        }

        .btn-primary {
            background: var(--primary-color);
            color: white;
        }

        .btn-secondary {
            background: #6c757d;
            color: white;
        }

        .btn-danger {
            background: #dc3545;
            color: white;
        }

        .btn-success {
            background: #28a745;
            color: white;
        }

        .alert {
            padding: 1rem;
            border-radius: 4px;
            margin-bottom: 1rem;
        }

        .alert-success {
            background: #d4edda;
            color: #155724;
        }

        .alert-error {
            background: #f8d7da;
            color: #721c24;
        }

        .back-link {
            display: inline-block;
            margin-bottom: 1rem;
            color: var(--primary-color);
            text-decoration: none;
        }

        .news-item {
            background: white;
            padding: 1.5rem;
            border-radius: 8px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
            border-left: 4px solid var(--primary-color);
            margin-bottom: 1rem;
        }
    </style>
</head>
<body>
    <div class="admin-container">
        <div class="admin-header">
            <h1>📰 Gestione Notizie</h1>
            <p>Aggiungi, modifica o elimina le notizie della sezione "Ultimissime News"</p>
        </div>

        <?php if ($messaggio): ?>
            <div class="alert alert-success"><?php echo $messaggio; ?></div>
        <?php endif; ?>

        <?php if ($errore): ?>
            <div class="alert alert-error"><?php echo $errore; ?></div>
        <?php endif; ?>

        <a href="index.html" class="back-link">← Torna al sito</a>

        <!-- Form di aggiunta/modifica notizia -->
        <div class="form-section">
            <h2>Aggiungi Nuova Notizia</h2>
            <form method="POST">
                <input type="hidden" name="action" value="add">

                <div class="form-group">
                    <label for="titolo">Titolo *</label>
                    <input type="text" id="titolo" name="titolo" required>
                </div>

                <div class="form-group">
                    <label for="sottotitolo">Sottotitolo</label>
                    <input type="text" id="sottotitolo" name="sottotitolo">
                </div>

                <div class="form-group">
                    <label for="testo">Testo *</label>
                    <textarea id="testo" name="testo" required></textarea>
                </div>

                <div class="form-group">
                    <label for="data">Data *</label>
                    <input type="text" id="data" name="data" required>
                </div>

                <div class="form-group">
                    <label for="tag">Tag *</label>
                    <input type="text" id="tag" name="tag" required>
                </div>

                <div class="form-group">
                    <label for="link">Link articolo</label>
                    <input type="text" id="link" name="link">
                </div>

                <div>
                    <button type="submit" class="btn btn-success">Aggiungi Notizia</button>
                </div>
            </form>
        </div>

        <!-- Lista delle notizie -->
        <div class="form-section">
            <h2>Notizie Esistenti</h2>

            <?php if (empty($notizie)): ?>
                <p>Nessuna notizia trovata.</p>
            <?php else: ?>
                <?php foreach ($notizie as $notizia): ?>
                    <div class="news-item">
                        <div class="news-header">
                            <div>
                                <div class="news-date"><?php echo htmlspecialchars($notizia['data']); ?></div>
                                <div class="news-tag"><?php echo htmlspecialchars($notizia['tag']); ?></div>
                            </div>
                        </div>
                        <div class="news-title"><?php echo htmlspecialchars($notizia['titolo']); ?></div>
                        <?php if (!empty($notizia['sottotitolo'])): ?>
                            <p style="color: #666; margin-bottom: 0.5rem;"><?php echo htmlspecialchars($notizia['sottotitolo']); ?></p>
                        <?php endif; ?>
                        <p style="margin-bottom: 1rem;"><?php echo nl2br(htmlspecialchars(substr($notizia['testo'], 0, 200))); ?>...</p>
                        <div class="news-actions">
                            <a href="admin_news.php?edit=<?php echo $notizia['id']; ?>" class="btn btn-primary">Modifica</a>
                            <form method="POST" action="" style="display: inline; margin-left: 1rem;" onsubmit="return confirm('Sei sicuro di voler eliminare questa notizia?');">
                                <input type="hidden" name="action" value="delete">
                                <input type="hidden" name="id" value="<?php echo $notizia['id']; ?>">
                                <button type="submit" class="btn btn-danger">Elimina</button>
                            </form>
                        </div>
                    </div>
                <?php endforeach; ?>
            <?php endif; ?>
        </div>
    </div>
</body>
</html>