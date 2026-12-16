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
                            <img src="{$prima_foto}" alt="{$titolo}" onclick="openLightbox(this.src, this.alt)">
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

// Funzione per aggiornare index.html
function updateIndexHTML() {
    // Leggi l'index.html
    if (!file_exists('index.html')) {
        return false;
    }

    $index_content = file_get_contents('index.html');

    // Genera le notizie
    $news_html = generateNewsHTML();

    // Sostituisci la sezione delle notizie
    $search = '<!-- NOTIZIE GRID 3 COLONNE -->';
    $pos = strpos($index_content, $search);

    if ($pos === false) {
        return false;
    }

    // Trova la fine del blocco
    $end_search = '<!-- FOTO LIGNANO 2026 CARD - LARGER -->';
    $end_pos = strpos($index_content, $end_search, $pos);

    if ($end_pos === false) {
        return false;
    }

    // Costruisci il nuovo contenuto
    $before = substr($index_content, 0, $pos);
    $after = substr($index_content, $end_pos);
    $new_content = $before . $search . "\n" . $news_html . "\n" . $after;

    // Salva il file
    return file_put_contents('index.html', $new_content) !== false;
}

$messaggio = '';
$errore = '';

// Carica notizie per la modifica
$notizie_da_modificare = [];
if (isset($_GET['edit'])) {
    $id = $_GET['edit'];
    if (file_exists('notizie.json')) {
        $json_content = file_get_contents('notizie.json');
        $notizie = json_decode($json_content, true) ?: [];
        foreach ($notizie as $notizia) {
            if ($notizia['id'] == $id) {
                $notizie_da_modificare = $notizia;
                break;
            }
        }
    }
}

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
            updateIndexHTML();
            $messaggio = 'Notizia aggiunta e pubblicata con successo!';
        } else {
            $errore = 'Impossibile salvare la notizia. Controlla i permessi della cartella.';
        }
    }
}

// Modifica notizia
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['action']) && $_POST['action'] === 'edit') {
    $id = $_POST['id'];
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
        // Leggi notizie esistenti
        $notizie = [];
        if (file_exists('notizie.json')) {
            $json_content = file_get_contents('notizie.json');
            $notizie = json_decode($json_content, true) ?: [];
        }

        // Trova e aggiorna la notizia
        foreach ($notizie as &$notizia) {
            if ($notizia['id'] == $id) {
                $notizia['titolo'] = $titolo;
                $notizia['sottotitolo'] = $sottotitolo;
                $notizia['testo'] = $testo;
                $notizia['data'] = $data;
                $notizia['tag'] = $tag;
                $notizia['link'] = $link;
                $notizia['immagine'] = $immagine;
                $notizia['data_modifica'] = date('Y-m-d H:i:s');
                break;
            }
        }

        // Salva il file
        file_put_contents('notizie.json', json_encode($notizie, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE));

        // Aggiorna immediatamente index.html
        updateIndexHTML();

        $messaggio = 'Notizia modificata e pubblicata con successo!';
    }
}

// Elimina notizia
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['action']) && $_POST['action'] === 'delete') {
    $id = $_POST['id'];

    // Leggi notizie esistenti
    $notizie = [];
    if (file_exists('notizie.json')) {
        $json_content = file_get_contents('notizie.json');
        $notizie = json_decode($json_content, true) ?: [];
    }

    // Filtra per eliminare la notizia
    $notizie = array_filter($notizie, function($notizia) use ($id) {
        return $notizia['id'] != $id;
    });

    // Riassegna chiavi
    $notizie = array_values($notizie);

    // Salva il file
    file_put_contents('notizie.json', json_encode($notizie, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE));

    // Aggiorna immediatamente index.html
    updateIndexHTML();

    $messaggio = 'Notizia eliminata e pubblicata con successo!';
}

// Gestisci upload foto
$fotos_caricate = [];
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['action']) && $_POST['action'] === 'upload_foto') {
    $notizia_id = $_POST['notizia_id'];
    $target_dir = "news/" . $notizia_id . "/";

    // Crea la cartella se non esiste
    if (!file_exists($target_dir)) {
        mkdir($target_dir, 0777, true);
    }

    // Processa i file uploadati
    if (isset($_FILES['fotos']) && count($_FILES['fotos']['name']) > 0) {
        for ($i = 0; $i < count($_FILES['fotos']['name']); $i++) {
            $file_name = basename($_FILES['fotos']['name'][$i]);
            $target_file = $target_dir . $file_name;
            $file_tmp = $_FILES['fotos']['tmp_name'][$i];

            // Verifica che sia un'immagine
            $check = getimagesize($file_tmp);
            if ($check !== false) {
                if (move_uploaded_file($file_tmp, $target_file)) {
                    $fotos_caricate[] = $target_dir . $file_name;
                }
            }
        }
    }

    // Aggiungi le foto alla notizia
    if (count($fotos_caricate) > 0) {
        $notizie = [];
        if (file_exists('notizie.json')) {
            $json_content = file_get_contents('notizie.json');
            $notizie = json_decode($json_content, true) ?: [];
        }

        foreach ($notizie as &$notizia) {
            if ($notizia['id'] == $notizia_id) {
                // Recupera foto esistenti
                $foto_esistenti = $notizia['fotos'] ?? [];
                // Aggiungi nuove foto
                $notizia['fotos'] = array_merge($foto_esistenti, $fotos_caricate);
                break;
            }
        }

        // Salva il file
        file_put_contents('notizie.json', json_encode($notizie, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE));

        // Aggiorna immediatamente index.html
        updateIndexHTML();

        $messaggio = 'Foto caricate e pubblicate con successo!';
    }
}

// Carica le notizie per la lista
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
            transition: border-color 0.3s;
        }

        .form-group input:focus,
        .form-group textarea:focus {
            outline: none;
            border-color: var(--primary-color);
        }

        .form-group textarea {
            min-height: 150px;
            resize: vertical;
        }

        .btn {
            padding: 0.8rem 1.5rem;
            border: none;
            border-radius: 4px;
            font-size: 1rem;
            cursor: pointer;
            transition: all 0.3s;
            text-decoration: none;
            display: inline-block;
            margin-right: 1rem;
        }

        .btn-primary {
            background: var(--primary-color);
            color: white;
        }

        .btn-primary:hover {
            background: #b91c1c;
        }

        .btn-secondary {
            background: #6c757d;
            color: white;
        }

        .btn-secondary:hover {
            background: #5a6268;
        }

        .btn-danger {
            background: #dc3545;
            color: white;
        }

        .btn-danger:hover {
            background: #c82333;
        }

        .btn-success {
            background: #28a745;
            color: white;
        }

        .btn-success:hover {
            background: #218838;
        }

        .news-list {
            display: grid;
            gap: 1.5rem;
            margin-top: 2rem;
        }

        .news-item {
            background: white;
            padding: 1.5rem;
            border-radius: 8px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
            border-left: 4px solid var(--primary-color);
        }

        .news-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 1rem;
        }

        .news-date {
            font-weight: 600;
            color: #666;
        }

        .news-tag {
            background: var(--primary-color);
            color: white;
            padding: 0.3rem 0.8rem;
            border-radius: 20px;
            font-size: 0.9rem;
        }

        .news-title {
            font-size: 1.2rem;
            margin-bottom: 0.5rem;
            color: var(--primary-color);
        }

        .news-actions {
            margin-top: 1rem;
        }

        .alert {
            padding: 1rem;
            border-radius: 4px;
            margin-bottom: 1rem;
        }

        .alert-success {
            background: #d4edda;
            color: #155724;
            border: 1px solid #c3e6cb;
        }

        .alert-error {
            background: #f8d7da;
            color: #721c24;
            border: 1px solid #f5c6cb;
        }

        .back-link {
            display: inline-block;
            margin-bottom: 1rem;
            color: var(--primary-color);
            text-decoration: none;
        }

        .back-link:hover {
            text-decoration: underline;
        }

        /* Lightbox Styles */
        .lightbox {
            display: none;
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background-color: rgba(0, 0, 0, 0.9);
            z-index: 1000;
            cursor: pointer;
        }

        .lightbox-content {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            max-width: 90%;
            max-height: 90%;
        }

        .lightbox-content img {
            width: 100%;
            height: auto;
            object-fit: contain;
            border-radius: 8px;
        }

        .lightbox-close {
            position: absolute;
            top: 20px;
            right: 40px;
            color: white;
            font-size: 40px;
            font-weight: bold;
            cursor: pointer;
            transition: color 0.3s;
        }

        .lightbox-close:hover {
            color: #ff6b6b;
        }

        .lightbox-caption {
            position: absolute;
            bottom: 20px;
            left: 50%;
            transform: translateX(-50%);
            color: white;
            text-align: center;
            font-size: 18px;
            background: rgba(0, 0, 0, 0.5);
            padding: 10px 20px;
            border-radius: 4px;
        }

        /* Responsive adjustments */
        @media (max-width: 768px) {
            .lightbox-content {
                max-width: 95%;
                max-height: 95%;
            }

            .lightbox-close {
                top: 10px;
                right: 20px;
                font-size: 30px;
            }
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
            <h2><?php echo !empty($notizie_da_modificare) ? 'Modifica Notizia' : 'Aggiungi Nuova Notizia'; ?></h2>

            <form method="POST" action="">
                <input type="hidden" name="action" value="<?php echo !empty($notizie_da_modificare) ? 'edit' : 'add'; ?>">
                <?php if (!empty($notizie_da_modificare)): ?>
                    <input type="hidden" name="id" value="<?php echo $notizie_da_modificare['id']; ?>">
                <?php endif; ?>

                <div class="form-group">
                    <label for="titolo">Titolo *</label>
                    <input type="text" id="titolo" name="titolo" required
                           value="<?php echo htmlspecialchars($notizie_da_modificare['titolo'] ?? ''); ?>">
                </div>

                <div class="form-group">
                    <label for="sottotitolo">Sottotitolo</label>
                    <input type="text" id="sottotitolo" name="sottotitolo"
                           value="<?php echo htmlspecialchars($notizie_da_modificare['sottotitolo'] ?? ''); ?>">
                </div>

                <div class="form-group">
                    <label for="testo">Testo *</label>
                    <textarea id="testo" name="testo" required><?php echo htmlspecialchars($notizie_da_modificare['testo'] ?? ''); ?></textarea>
                </div>

                <div class="form-group">
                    <label for="data">Data *</label>
                    <input type="text" id="data" name="data" required
                           placeholder="Esempio: 11 Maggio 2026"
                           value="<?php echo htmlspecialchars($notizie_da_modificare['data'] ?? ''); ?>">
                </div>

                <div class="form-group">
                    <label for="tag">Tag *</label>
                    <input type="text" id="tag" name="tag" required
                           placeholder="Esempio: 🎖️ Evento"
                           value="<?php echo htmlspecialchars($notizie_da_modificare['tag'] ?? ''); ?>">
                </div>

                <div class="form-group">
                    <label for="link">Link articolo</label>
                    <input type="text" id="link" name="link"
                           value="<?php echo htmlspecialchars($notizie_da_modificare['link'] ?? ''); ?>">
                </div>

                <div>
                    <button type="submit" class="btn btn-success">
                        <?php echo !empty($notizie_da_modificare) ? 'Salva Modifiche' : 'Aggiungi Notizia'; ?>
                    </button>
                    <?php if (!empty($notizie_da_modificare)): ?>
                        <a href="admin_news_final.php" class="btn btn-secondary">Annulla</a>
                    <?php endif; ?>
                </div>
            </form>

            <?php if (!empty($notizie_da_modificare)): ?>
                <div style="margin-top: 2rem;">
                    <h3>Gestione Foto</h3>
                    <?php if (!empty($notizie_da_modificare['fotos']) || !empty($notizie_da_modificare['immagine'])): ?>
                        <div style="margin-bottom: 1rem;">
                            <h4>Fotos attuali:</h4>
                            <?php
                                $all_fotos = $notizie_da_modificare['fotos'] ?? [];
                                if (!empty($notizie_da_modificare['immagine'])) {
                                    array_unshift($all_fotos, $notizie_da_modificare['immagine']);
                                }
                            ?>
                            <?php foreach ($all_fotos as $foto): ?>
                                <div style="display: inline-block; margin: 0.5rem; text-align: center;">
                                    <img src="<?php echo htmlspecialchars($foto); ?>" alt="Foto" style="max-width: 100px; max-height: 75px; border-radius: 4px;">
                                    <br>
                                    <small style="color: #666;"><?php echo basename($foto); ?></small>
                                </div>
                            <?php endforeach; ?>
                        </div>
                    <?php endif; ?>

                    <form method="POST" enctype="multipart/form-data" style="margin-top: 1rem;">
                        <input type="hidden" name="action" value="upload_foto">
                        <input type="hidden" name="notizia_id" value="<?php echo $notizie_da_modificare['id']; ?>">
                        <input type="file" name="fotos[]" multiple accept="image/*" style="margin-bottom: 1rem;">
                        <button type="submit" class="btn btn-primary">📸 Carica Foto</button>
                    </form>
                </div>
            <?php endif; ?>
        </div>

        <!-- Lista delle notizie -->
        <div class="form-section">
            <h2>Notizie Esistenti</h2>

            <?php if (empty($notizie)): ?>
                <p>Nessuna notizia trovata.</p>
            <?php else: ?>
                <div class="news-list">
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
                                <a href="admin_news_final.php?edit=<?php echo $notizia['id']; ?>" class="btn btn-primary">Modifica</a>
                                <form method="POST" action="" style="display: inline; margin-left: 1rem;" onsubmit="return confirm('Sei sicuro di voler eliminare questa notizia?');">
                                    <input type="hidden" name="action" value="delete">
                                    <input type="hidden" name="id" value="<?php echo $notizia['id']; ?>">
                                    <button type="submit" class="btn btn-danger">Elimina</button>
                                </form>
                            </div>
                        </div>
                    <?php endforeach; ?>
                </div>
            <?php endif; ?>
        </div>
    </div>
    <!-- Lightbox -->
    <div id="lightbox" class="lightbox" onclick="closeLightbox()">
        <span class="lightbox-close">&times;</span>
        <div class="lightbox-content">
            <img id="lightbox-img" src="" alt="">
        </div>
        <div class="lightbox-caption" id="lightbox-caption"></div>
    </div>

    <script>
        // Lightbox functionality
        function openLightbox(src, alt) {
            const lightbox = document.getElementById('lightbox');
            const lightboxImg = document.getElementById('lightbox-img');
            const caption = document.getElementById('lightbox-caption');

            lightboxImg.src = src;
            lightboxImg.alt = alt;
            caption.textContent = alt;
            lightbox.style.display = 'block';

            // Prevent scrolling when lightbox is open
            document.body.style.overflow = 'hidden';
        }

        function closeLightbox() {
            const lightbox = document.getElementById('lightbox');
            lightbox.style.display = 'none';

            // Enable scrolling again
            document.body.style.overflow = 'auto';
        }

        // Close lightbox with Escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') {
                closeLightbox();
            }
        });

        // Close lightbox by clicking outside the image
        document.querySelector('.lightbox-content').addEventListener('click', function(e) {
            e.stopPropagation();
        });
    </script>
</body>
</html>