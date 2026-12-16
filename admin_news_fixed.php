<?php
session_start();
// Controllo di accesso
if (!isset($_SESSION['admin']) || $_SESSION['admin'] !== true) {
    header('Location: login.php');
    exit;
}

// Funzione per generare l'HTML delle notizie
function generateNewsHTML() {
    $html = '';

    // Leggi le notizie dal file JSON
    if (file_exists('notizie.json')) {
        $json_content = file_get_contents('notizie.json');
        $notizie = json_decode($json_content, true) ?: [];

        foreach ($notizie as $notizia) {
            $titolo = htmlspecialchars($notizia['titolo']);
            $sottotitolo = htmlspecialchars($notizia['sottotitolo']);
            $testo = htmlspecialchars($notizia['testo']);
            $data = htmlspecialchars($notizia['data']);
            $tag = htmlspecialchars($notizia['tag']);
            $link = htmlspecialchars($notizia['link']);
            $notizia_id = $notizia['id'];

            // Gestione delle foto
            $fotos = $notizia['fotos'] ?? [];
            $prima_foto = !empty($fotos) ? $fotos[0] : ($notizia['immagine'] ?? '');

            $html .= <<<HTML
                    <article class="news-card fade-in">
                        <div class="news-header">
                            <div class="news-date">{$data}</div>
                            <div class="news-tag">{$tag}</div>
                        </div>
HTML;

            if (!empty($prima_foto)) {
                $html .= <<<HTML
                        <div class="news-image">
                            <img src="{$prima_foto}" alt="{$titolo}">
                        </div>
HTML;

                if (count($fotos) > 1) {
                    $gallery_url = "news/{$notizia_id}/gallery.php";
                    $html .= <<<HTML
                        <div style="text-align: center; margin-top: 0.5rem;">
                            <a href="{$gallery_url}" class="news-link" style="font-size: 0.9rem;">
                                📸 Visualizza gallery ({count($fotos)} foto)
                            </a>
                        </div>
HTML;
                }
            }

            $html .= <<<HTML
                        <div class="news-content">
                            <h3>{$titolo}</h3>
HTML;

            if (!empty($sottotitolo)) {
                $html .= <<<HTML
                            <p class="news-subtitle">{$sottotitolo}</p>
HTML;
            }

            $html .= <<<HTML
                            <p class="news-text">
                                {$testo}
                            </p>
HTML;

            if (!empty($link)) {
                $html .= <<<HTML
                            <a href="{$link}" class="news-link">Leggi →</a>
HTML;
            }

            $html .= <<<HTML
                        </div>
                    </article>
HTML;
        }
    }

    return $html;
}

// Funzione per aggiornare index.html (versione semplificata)
function updateIndexHTML() {
    // Leggi l'index.html
    if (!file_exists('index.html')) {
        echo "Errore: index.html non trovato!";
        return false;
    }

    $index_content = file_get_contents('index.html');

    // Genera le notizie
    $news_html = generateNewsHTML();

    // Sostituisci la sezione delle notizie - regex più semplice
    $search = '<!-- NOTIZIE GRID 3 COLONNE -->';
    $pos = strpos($index_content, $search);

    if ($pos === false) {
        echo "Errore: Non trovo il marcatore delle notizie!";
        return false;
    }

    // Trova la fine del blocco
    $end_search = '<!-- FOTO LIGNANO 2026 CARD - LARGER -->';
    $end_pos = strpos($index_content, $end_search, $pos);

    if ($end_pos === false) {
        echo "Errore: Non trovo la fine del blocco notizie!";
        return false;
    }

    // Costruisci il nuovo contenuto
    $before = substr($index_content, 0, $pos);
    $after = substr($index_content, $end_pos);
    $new_content = $before . $search . "\n" . $news_html . "\n" . $after;

    // Salva il file
    if (file_put_contents('index.html', $new_content)) {
        return true;
    } else {
        echo "Errore nel salvataggio del file!";
        return false;
    }
}

$messaggio = '';
$errore = '';

// Aggiungi nuova notizia
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['action']) && $_POST['action'] === 'add') {
    $titolo = trim($_POST['titolo']);
    $sottotitolo = trim($_POST['sottotitolo']);
    $testo = trim($_POST['testo']);
    $data = trim($_POST['data']);
    $tag = trim($_POST['tag']);
    $link = trim($_POST['link']);
    $immagine = trim($_POST['immagine']);

    if (empty($titolo) || empty($data) || empty($tag)) {
        $errore = 'Titolo, data e tag sono obbligatori';
    } else {
        // Salva la notizia in un file JSON
        $notizia = [
            'id' => time(),
            'titolo' => $titolo,
            'sottotitolo' => $sottotitolo,
            'testo' => $testo,
            'data' => $data,
            'tag' => $tag,
            'link' => $link,
            'immagine' => $immagine,
            'data_aggiunta' => date('Y-m-d H:i:s')
        ];

        // Prova a salvare in diverse posizioni
        $files_to_try = [
            'notizie.json',
            'data/notizie.json',
            'tmp/notizie.json'
        ];

        $notizie_saved = false;
        $notizie = [];

        foreach ($files_to_try as $file) {
            if (file_exists($file)) {
                $json_content = file_get_contents($file);
                $notizie = json_decode($json_content, true) ?: [];
                array_unshift($notizie, $notizia);
                if (file_put_contents($file, json_encode($notizie, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE))) {
                    $notizie_saved = true;
                    break;
                }
            }
        }

        // Se nessun file esiste, crea il primo
        if (!$notizie_saved) {
            // Prova a creare la cartella
            foreach (['data', 'tmp'] as $dir) {
                if (!is_dir($dir) && mkdir($dir, 0777)) {
                    $file = $dir . '/notizie.json';
                    $notizie = [$notizia];
                    if (file_put_contents($file, json_encode($notizie, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE))) {
                        $notizie_saved = true;
                        break;
                    }
                }
            }
        }

        if ($notizie_saved) {
            // Aggiorna immediatamente index.html
            if (updateIndexHTML()) {
                $messaggio = 'Notizia aggiunta e pubblicata con successo!';
            } else {
                $messaggio = 'Notizia aggiunta ma errore nell\'aggiornamento del sito!';
            }
        } else {
            $errore = 'Impossibile salvare la notizia. Controlla i permessi della cartella.';
        }
    }
}

// ... (continua con le altre funzioni)
?>

<!DOCTYPE html>
<html lang="it">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Gestione Notizie - ANB Lombardia</title>
    <link rel="stylesheet" href="styles.css">
    <style>
        /* Stili rimossi per brevità */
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

                <div>
                    <button type="submit" class="btn btn-success">Aggiungi Notizia</button>
                </div>
            </form>
        </div>
    </div>
</body>
</html>