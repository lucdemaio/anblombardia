<?php
/**
 * Pannello di gestione eventi fanfare.
 */
require_once __DIR__ . '/includes/eventi_functions.php';
session_start();

function ricostruisciEventiConMeseOrdinato(array $eventi, int $mese, array $eventiMese): array
{
    $riordinati = [];
    $aggiunto = false;

    foreach ($eventi as $evento) {
        if ((int) ($evento['mese'] ?? 0) === $mese && !$aggiunto) {
            $riordinati = array_merge($riordinati, $eventiMese);
            $aggiunto = true;
            continue;
        }

        if ((int) ($evento['mese'] ?? 0) !== $mese) {
            $riordinati[] = $evento;
        }
    }

    if (!$aggiunto) {
        $riordinati = array_merge($riordinati, $eventiMese);
    }

    return $riordinati;
}

// Logout
// Logout rimosso


// Controllo sessione
$_SESSION['admin_logged_in'] = true;
$_SESSION['last_activity'] = time();

$eventi = caricaEventi();
$messaggio = '';
$evento_da_modificare = null;

// Gestione riordino AJAX
if (isset($_POST['ajax_sposta'])) {
    header('Content-Type: application/json');
    $id_da_spostare = (int)$_POST['id'];
    $id_target = (int)$_POST['id_target'];
    $mese = (int)$_POST['mese'];

    // Filtra gli eventi del mese preservando l'ordine attualmente salvato
    $eventiMese = array_values(array_filter($eventi, fn($e) => (int) ($e['mese'] ?? 0) === $mese));

    // Trova gli indici
    $indice_source = -1;
    $indice_target = -1;
    foreach ($eventiMese as $k => $e) {
        if ($e['id'] === $id_da_spostare) $indice_source = $k;
        if ($e['id'] === $id_target) $indice_target = $k;
    }

    if ($indice_source !== -1 && $indice_target !== -1 && $indice_source !== $indice_target) {
        // Sposta il primo elemento nella posizione del secondo
        $elemento = array_splice($eventiMese, $indice_source, 1)[0];
        $nuovo_indice = $indice_source < $indice_target ? $indice_target - 1 : $indice_target;
        array_splice($eventiMese, $nuovo_indice, 0, [$elemento]);

        // Ricostruisci l'array completo preservando l'ordine degli altri mesi
        $eventi = ricostruisciEventiConMeseOrdinato($eventi, $mese, $eventiMese);
        $res = salvaEventi($eventi);
        if ($res['ok']) {
            $htmlRes = aggiornaPaginaFanfareHtml($eventi);
            if (!$htmlRes['ok']) {
                $messaggio = $htmlRes['message'];
            }
        }

        echo json_encode(['success' => true, 'message' => 'Evento spostato con successo']);
    } else {
        echo json_encode(['success' => false, 'message' => 'Errore nello spostamento']);
    }
    exit;
}

// Gestione Azioni (Salva / Modifica / Elimina / Riordina)
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (isset($_POST['sposta'])) {
        $id = (int)$_POST['id'];
        $mese = (int)$_POST['mese'];
        $direzione = $_POST['sposta'];

        // Filtra gli eventi del mese preservando l'ordine attualmente salvato
        $eventiMese = array_values(array_filter($eventi, fn($e) => (int) ($e['mese'] ?? 0) === $mese));

        // Trova l'indice dell'evento
        $indice = -1;
        foreach ($eventiMese as $k => $e) {
            if ($e['id'] === $id) {
                $indice = $k;
                break;
            }
        }

        if ($indice !== -1) {
            if ($direzione === 'su' && $indice > 0) {
                // Scambia con l'evento precedente
                $temp = $eventiMese[$indice];
                $eventiMese[$indice] = $eventiMese[$indice - 1];
                $eventiMese[$indice - 1] = $temp;
                $messaggio = "Evento spostato verso l'alto.";
            } elseif ($direzione === 'giu' && $indice < count($eventiMese) - 1) {
                // Scambia con l'evento successivo
                $temp = $eventiMese[$indice];
                $eventiMese[$indice] = $eventiMese[$indice + 1];
                $eventiMese[$indice + 1] = $temp;
                $messaggio = "Evento spostato verso il basso.";
            }

            // Ricostruisci l'array completo degli eventi preservando l'ordine degli altri mesi
            $eventi = ricostruisciEventiConMeseOrdinato($eventi, $mese, $eventiMese);
            $res = salvaEventi($eventi);
            if ($res['ok']) {
                $htmlRes = aggiornaPaginaFanfareHtml($eventi);
                if (!$htmlRes['ok']) {
                    $messaggio = $htmlRes['message'];
                }
            }
        }
    } elseif (isset($_POST['salva'])) {
        // Riferimento allegato esistente per non perderlo
        $_POST['allegato_esistente'] = $evento_da_modificare['allegato'] ?? '';
        $nuovo = sanitizzaEventoInput($_POST);
        if (!empty($_FILES['allegato']['name'])) {
            $upload_dir = 'uploads/';
            if (!is_dir($upload_dir)) mkdir($upload_dir, 0755, true);
            $ext = pathinfo($_FILES['allegato']['name'], PATHINFO_EXTENSION);
            $filename = 'allegato_' . time() . '.' . $ext;
            if (move_uploaded_file($_FILES['allegato']['tmp_name'], $upload_dir . $filename)) {
                $nuovo['allegato'] = $upload_dir . $filename;
            }
        }

        if (isset($_POST['id']) && $_POST['id'] !== '') {
            // Modifica esistente
            $id = (int)$_POST['id'];
            foreach ($eventi as &$e) {
                if ($e['id'] === $id) {
                    // Mantieni vecchio allegato se non ne è stato caricato uno nuovo
                    if (empty($nuovo['allegato'])) {
                        $nuovo['allegato'] = $e['allegato'] ?? '';
                    }
                    $e = array_merge($e, $nuovo);
                    $e['id'] = $id;
                    break;
                }
            }
        } else {
            // Nuovo inserimento
            $nuovo['id'] = generaNuovoId($eventi);
            $eventi[] = $nuovo;
        }
        $res = salvaEventi($eventi);
        $messaggio = $res['message'];
        if ($res['ok']) {
            $htmlRes = aggiornaPaginaFanfareHtml($eventi);
            if (!$htmlRes['ok']) {
                $messaggio .= ' ' . $htmlRes['message'];
            }
        }
    } elseif (isset($_POST['elimina'])) {
        $id = (int)$_POST['id'];
        $eventi = array_filter($eventi, fn($e) => $e['id'] !== $id);
        $res = salvaEventi($eventi);
        $messaggio = $res['ok'] ? "Evento rimosso con successo." : $res['message'];
        if ($res['ok']) {
            $htmlRes = aggiornaPaginaFanfareHtml($eventi);
            if (!$htmlRes['ok']) {
                $messaggio .= ' ' . $htmlRes['message'];
            }
        }
    }
}

// Se stiamo modificando un evento esistente
if (isset($_GET['edit'])) {
    $idEdit = (int)$_GET['edit'];
    foreach ($eventi as $e) {
        if ($e['id'] === $idEdit) {
            $evento_da_modificare = $e;
            break;
        }
    }
}
?>
<!DOCTYPE html>
<html lang="it">
<head>
    <meta charset="UTF-8">
    <title>Gestione Eventi Fanfare</title>
    <style>
        body { font-family: sans-serif; max-width: 1100px; margin: 20px auto; padding: 0 20px; color: #333; }
        header { display: flex; justify-content: space-between; align-items: center; border-bottom: 3px solid #dc143c; margin-bottom: 20px; }
        .form-card { background: #f9f9f9; border: 1px solid #ddd; padding: 20px; border-radius: 8px; margin-bottom: 30px; }
        .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 15px; }
        label { display: block; font-weight: bold; margin-bottom: 5px; font-size: 0.9rem; }
        input, select { width: 100%; padding: 8px; border: 1px solid #ccc; border-radius: 4px; box-sizing: border-box; }
        .btn { padding: 10px 20px; border: none; border-radius: 4px; cursor: pointer; font-weight: bold; text-decoration: none; display: inline-block; }
        .btn-save { background: #28a745; color: white; }
        .btn-cancel { background: #666; color: white; }
        .btn-edit { background: #ffc107; color: #000; font-size: 0.8rem; }
        .btn-del { background: #dc3545; color: white; font-size: 0.8rem; }
        table { width: 100%; border-collapse: collapse; margin-top: 20px; }
        th, td { border: 1px solid #ddd; padding: 12px; text-align: left; }
        th { background: #eee; }
        tbody tr { cursor: grab; user-select: none; }
        tbody tr:hover { background: rgba(220, 20, 60, 0.05) !important; }
        tbody tr.dragging { opacity: 0.5; background: rgba(220, 20, 60, 0.2) !important; }
        tbody tr.drag-over { border-top: 3px solid #dc143c; }
        tr.estero { background-color: #e3f2fd; }
        tr.fuori-regione { background-color: #fff9c4; }
        .msg { padding: 10px; background: #d4edda; color: #155724; border-radius: 4px; margin-bottom: 20px; }
    </style>
</head>
<body>
    <header>
        <h1>Gestione Eventi Fanfare</h1>
        <a href="?logout=1" class="btn btn-cancel">Esci</a>
    </header>

    <?php if ($messaggio): ?><div class="msg"><?= e($messaggio) ?></div><?php endif; ?>

    <section class="form-card">
        <h3><?= $evento_da_modificare ? 'Modifica Evento' : 'Aggiungi Nuovo Evento' ?></h3>
        <form method="POST" action="admin_eventi.php" enctype="multipart/form-data">
            <input type="hidden" name="id" value="<?= $evento_da_modificare['id'] ?? '' ?>">
            <div class="grid">
                <div>
                    <label>Giorno (es: 15 o 20-21)</label>
                    <input type="text" name="data" value="<?= e($evento_da_modificare['data'] ?? '') ?>" required>
                </div>
                <div>
                    <label>Mese</label>
                    <select name="mese">
                        <?php foreach (MESI_NOMI as $num => $nome): ?>
                            <option value="<?= $num ?>" <?= (isset($evento_da_modificare['mese']) && $evento_da_modificare['mese'] == $num) ? 'selected' : '' ?>><?= $nome ?></option>
                        <?php endforeach; ?>
                    </select>
                </div>
                <div>
                    <label>Luogo</label>
                    <input type="text" name="luogo" value="<?= e($evento_da_modificare['luogo'] ?? '') ?>" required>
                </div>
                <div>
                    <label>Tipo (Colore riga)</label>
                    <select name="tipo">
                        <option value="">Standard (Lombardia)</option>
                        <option value="estero" <?= (isset($evento_da_modificare['tipo']) && $evento_da_modificare['tipo'] == 'estero') ? 'selected' : '' ?>>Estero (Azzurro)</option>
                        <option value="fuori-regione" <?= (isset($evento_da_modificare['tipo']) && $evento_da_modificare['tipo'] == 'fuori-regione') ? 'selected' : '' ?>>Fuori Regione (Giallo)</option>
                    </select>
                </div>
            </div>
            <div style="margin-top: 15px;">
                <label>Descrizione Evento</label>
                <input type="text" name="descrizione" value="<?= e($evento_da_modificare['descrizione'] ?? '') ?>" required>
            </div>
            <div style="margin-top: 15px;">
                <label>Fanfara / Note</label>
                <input type="text" name="fanfara" value="<?= e($evento_da_modificare['fanfara'] ?? '') ?>">
            </div>
            <div style="margin-top: 15px;">
                <label>Carica Allegato</label>
                <input type="file" name="allegato">
                <?php if (!empty($evento_da_modificare['allegato'])): ?>
                    <p><small>Allegato attuale: <?= e(basename($evento_da_modificare['allegato'])) ?></small></p>
                <?php endif; ?>
            </div>
            <div style="margin-top: 10px;">
                <label style="display:inline;">
                    <input type="checkbox" name="abilita_ingrandimento" value="1" <?= (isset($evento_da_modificare['abilita_ingrandimento']) && $evento_da_modificare['abilita_ingrandimento']) ? 'checked' : '' ?> style="width: auto;">
                    Abilita ingrandimento file caricato
                </label>
            </div>
            <div style="margin-top: 20px;">
                <button type="submit" name="salva" class="btn btn-save">Salva Evento</button>
                <?php if ($evento_da_modificare): ?>
                    <a href="admin_eventi.php" class="btn btn-cancel">Annulla</a>
                <?php endif; ?>
            </div>
        </form>
    </section>

    <h3>Elenco Eventi in Archivio</h3>
    <?php
    $gruppi = raggruppaEventiPerMese($eventi);
    foreach (MESI_NOMI as $num => $nome):
        if (empty($gruppi[$num])) continue;
    ?>
        <h4><?= $nome ?></h4>
        <table>
            <thead>
                <tr>
                    <th style="width: 80px;">Giorno</th>
                    <th>Evento</th>
                    <th>Luogo</th>
                    <th>Fanfara</th>
                    <th style="width: 150px;">Azioni</th>
                </tr>
            </thead>
            <tbody>
                <?php foreach ($gruppi[$num] as $evento): ?>
                <tr class="<?= e(classeRigaEvento($evento)) ?>" data-event-id="<?= $evento['id'] ?>" data-mese="<?= $num ?>">
                    <td><?= e($evento['data']) ?></td>
                    <td>
                        <?= e($evento['descrizione']) ?>
                        <?php if (!empty($evento['allegato'])): ?>
                            <br>
                            <?php if (!empty($evento['abilita_ingrandimento'])): ?>
                                <a href="<?= e($evento['allegato']) ?>" target="_blank" style="color: blue; font-size: 0.8rem; font-weight: bold;">[Apri Allegato]</a>
                            <?php else: ?>
                                <small>(Allegato presente)</small>
                            <?php endif; ?>
                        <?php endif; ?>
                    </td>
                    <td><?= e($evento['luogo']) ?></td>
                    <td><?= e($evento['fanfara']) ?></td>
                    <td>
                        <a href="?edit=<?= $evento['id'] ?>" class="btn btn-edit">Modifica</a>
                        <form method="POST" style="display:inline;" onsubmit="return confirm('Eliminare definitivamente questo evento?');">
                            <input type="hidden" name="id" value="<?= $evento['id'] ?>">
                            <button type="submit" name="elimina" class="btn btn-del">Elimina</button>
                        </form>
                        <form method="POST" style="display:inline;">
                            <input type="hidden" name="id" value="<?= $evento['id'] ?>">
                            <input type="hidden" name="mese" value="<?= $num ?>">
                            <button type="submit" name="sposta" value="su" class="btn" style="background: #17a2b8; color: white; font-size: 0.8rem; padding: 5px 8px; margin-top: 2px;">⬆ Su</button>
                            <button type="submit" name="sposta" value="giu" class="btn" style="background: #17a2b8; color: white; font-size: 0.8rem; padding: 5px 8px; margin-top: 2px;">⬇ Giù</button>
                        </form>
                    </td>
                </tr>
                <?php endforeach; ?>
            </tbody>
        </table>
    <?php endforeach; ?>

    <footer style="margin-top: 50px; border-top: 1px solid #ddd; padding: 20px 0; font-size: 0.8rem; color: #666;">
        ANB Lombardia - Pannello Gestione v1.0 | <a href="fanfare.php" target="_blank">Visualizza Anteprima Pagina</a>
    </footer>

    <script>
        // Drag and Drop per ordinare gli eventi
        let draggedRow = null;
        let draggedId = null;
        let draggedMese = null;

        function enableDragDrop(mese) {
            const rows = document.querySelectorAll(`tbody tr[data-mese="${mese}"]`);

            rows.forEach(row => {
                row.draggable = true;

                row.addEventListener('dragstart', (e) => {
                    draggedRow = row;
                    draggedId = row.dataset.eventId;
                    draggedMese = mese;
                    row.classList.add('dragging');
                    e.dataTransfer.effectAllowed = 'move';
                });

                row.addEventListener('dragend', () => {
                    draggedRow.classList.remove('dragging');
                    rows.forEach(r => r.classList.remove('drag-over'));
                    draggedRow = null;
                });

                row.addEventListener('dragover', (e) => {
                    e.preventDefault();
                    e.dataTransfer.dropEffect = 'move';
                    if (row !== draggedRow) {
                        row.classList.add('drag-over');
                    }
                });

                row.addEventListener('dragleave', () => {
                    row.classList.remove('drag-over');
                });

                row.addEventListener('drop', (e) => {
                    e.preventDefault();
                    if (draggedRow && draggedRow !== row) {
                        const targetId = row.dataset.eventId;

                        // Invia richiesta AJAX
                        fetch('admin_eventi.php', {
                            method: 'POST',
                            headers: {
                                'Content-Type': 'application/x-www-form-urlencoded',
                            },
                            body: `ajax_sposta=1&id=${draggedId}&id_target=${targetId}&mese=${draggedMese}`
                        })
                        .then(response => response.json())
                        .then(data => {
                            if (data.success) {
                                location.reload(); // Ricarica la pagina per vedere il nuovo ordine
                            }
                        })
                        .catch(error => console.error('Errore:', error));
                    }
                });
            });
        }

        // Abilita drag-drop per ogni mese
        document.addEventListener('DOMContentLoaded', () => {
            const mesiPresenti = new Set();
            document.querySelectorAll('tbody tr').forEach(row => {
                if (row.dataset.mese) mesiPresenti.add(parseInt(row.dataset.mese));
            });
            mesiPresenti.forEach(mese => enableDragDrop(mese));
        });
    </script>
</body>
</html>
