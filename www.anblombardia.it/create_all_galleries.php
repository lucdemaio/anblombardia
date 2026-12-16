<?php
// Funzione per creare gallery
function createGallery($notizia_id, $fotos, $titolo) {
    $gallery_dir = "news/$notizia_id/";
    $gallery_file = $gallery_dir . "gallery.php";

    // Crea la directory se non esiste
    if (!file_exists($gallery_dir)) {
        mkdir($gallery_dir, 0777, true);
    }

    $html = <<<HTML
<!DOCTYPE html>
<html lang="it">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Galleria - $titolo</title>
    <link rel="stylesheet" href="../styles.css">
    <link rel="stylesheet" href="../gallery.css">
    <style>
        .gallery-header {
            text-align: center;
            margin-bottom: 3rem;
            padding: 2rem;
            background: white;
            border-radius: 8px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }

        .gallery-header h1 {
            color: var(--primary-color);
            font-size: 2.5rem;
            margin-bottom: 1rem;
        }

        .back-link {
            display: inline-block;
            margin-bottom: 2rem;
            color: var(--primary-color);
            text-decoration: none;
            font-weight: 600;
        }

        .back-link:hover {
            text-decoration: underline;
        }

        .photo-counter {
            background: var(--primary-color);
            color: white;
            padding: 0.5rem 1rem;
            border-radius: 20px;
            display: inline-block;
            margin-bottom: 1rem;
        }
    </style>
</head>
<body>
    <div class="gallery-container">
        <a href="../index.html" class="back-link">← Torna al sito</a>

        <div class="gallery-header">
            <h1>$titolo</h1>
            <div class="photo-counter">Foto 1 di " . count($fotos) . "</div>
            <p>Galleria fotografica completa dell'evento</p>
        </div>

        <div class="gallery-grid">
HTML;

    foreach ($fotos as $index => $foto) {
        $foto_path = "../$foto";
        $alt_text = "Foto " . ($index + 1) . " - $titolo";

        $html .= <<<HTML
            <div class="gallery-item">
                <img src="$foto_path" alt="$alt_text">
                <div class="gallery-item-info">
                    <div class="gallery-item-title">Foto " . ($index + 1)</div>
                    <p>$alt_text</p>
                </div>
            </div>
HTML;
    }

    $html .= <<<HTML
        </div>
    </div>
</body>
</html>
HTML;

    // Salva il file della gallery
    file_put_contents($gallery_file, $html);
}

// Carica le notizie
if (file_exists('notizie.json')) {
    $json_content = file_get_contents('notizie.json');
    $notizie = json_decode($json_content, true) ?: [];

    // Crea le gallery per tutte le notizie che hanno foto
    foreach ($notizie as $notizia) {
        if (!empty($notizia['fotos'])) {
            createGallery($notizia['id'], $notizia['fotos'], $notizia['titolo']);
            echo "Creata gallery per: " . $notizia['titolo'] . "<br>";
        }
    }
}

echo "Processo completato!";
?>