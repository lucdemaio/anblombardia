<?php
// Script per creare le gallery HTML per le notizie che hanno più foto

// Funzione per creare una gallery HTML
function createGalleryHTML($notizia_id, $fotos, $titolo) {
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
    <style>
        .gallery-container {
            max-width: 1200px;
            margin: 2rem auto;
            padding: 0 1rem;
        }

        .gallery-header {
            text-align: center;
            margin-bottom: 3rem;
        }

        .gallery-header h1 {
            color: var(--primary-color);
            font-size: 2.5rem;
            margin-bottom: 1rem;
        }

        .gallery-header p {
            color: #666;
            font-size: 1.2rem;
        }

        .gallery-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
            gap: 2rem;
            margin-bottom: 3rem;
        }

        .gallery-item {
            position: relative;
            overflow: hidden;
            border-radius: 8px;
            box-shadow: 0 4px 15px rgba(0,0,0,0.1);
            transition: transform 0.3s;
        }

        .gallery-item:hover {
            transform: translateY(-5px);
        }

        .gallery-item img {
            width: 100%;
            height: 250px;
            object-fit: cover;
            display: block;
        }

        .gallery-item-info {
            padding: 1rem;
            background: white;
        }

        .gallery-item-title {
            font-weight: 600;
            color: var(--primary-color);
            margin-bottom: 0.5rem;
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
                <img src="$foto_path" alt="$alt_title">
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

// Leggi le notizie
if (file_exists('notizie.json')) {
    $json_content = file_get_contents('notizie.json');
    $notizie = json_decode($json_content, true) ?: [];

    foreach ($notizie as $notizia) {
        $fotos = $notizia['fotos'] ?? [];
        if (count($fotos) > 1) {
            createGalleryHTML($notizia['id'], $fotos, $notizia['titolo']);
            echo "Gallery creata per: " . $notizia['titolo'] . "<br>";
        }
    }
}

echo "Processo completato!";
?>