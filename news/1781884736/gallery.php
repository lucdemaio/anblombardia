<!DOCTYPE html>
<html lang="it">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Galleria - Raduno Provinciale Bersaglieri Monza</title>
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
            <h1>Raduno Provinciale Bersaglieri Monza</h1>
            <div class="photo-counter">Foto 1 di " . count(Array) . "</div>
            <p>Galleria fotografica completa dell'evento</p>
        </div>

        <div class="gallery-grid">            <div class="gallery-item">
                <img src="../news/1781884736/IMG-20260618-WA0029.jpg" alt="">
                <div class="gallery-item-info">
                    <div class="gallery-item-title">Foto " . (0 + 1)</div>
                    <p>Foto 1 - Raduno Provinciale Bersaglieri Monza</p>
                </div>
            </div>        </div>
    </div>
</body>
</html>