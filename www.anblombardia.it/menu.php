<?php
// Pagina di amministrazione - Accesso libero
// Rimuovi questo commento se vuoi aggiungere password in futuro
?>
<!DOCTYPE html>
<html lang="it">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Menù Amministrazione - ANB Lombardia</title>
    <link rel="stylesheet" href="styles.css">
    <style>
        .menu-container {
            max-width: 800px;
            margin: 50px auto;
            padding: 2rem;
        }

        .menu-header {
            background: var(--primary-color);
            color: white;
            padding: 2rem;
            border-radius: 8px;
            margin-bottom: 2rem;
            text-align: center;
        }

        .menu-buttons {
            display: flex;
            flex-wrap: wrap;
            gap: 1.5rem;
            justify-content: center;
        }

        .menu-btn {
            flex: 1 1 300px;
            padding: 2rem;
            background: white;
            border-radius: 8px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
            text-decoration: none;
            color: var(--primary-color);
            text-align: center;
            transition: all 0.3s;
            border: 2px solid transparent;
        }

        .menu-btn:hover {
            transform: translateY(-5px);
            box-shadow: 0 5px 20px rgba(0,0,0,0.15);
            border-color: var(--primary-color);
        }

        .menu-btn-icon {
            font-size: 3rem;
            margin-bottom: 1rem;
        }

        .menu-btn-title {
            font-size: 1.3rem;
            font-weight: 600;
            margin-bottom: 0.5rem;
        }

        .menu-btn-desc {
            color: #666;
            font-size: 0.9rem;
        }
    </style>
</head>
<body>
    <div class="menu-container">
        <div class="menu-header">
            <h1>⚙️ Menù Amministrazione</h1>
            <p>Gestisci le notizie e gli eventi del sito</p>
        </div>

        <div class="menu-buttons">
            <a href="admin_news_final.php" class="menu-btn">
                <div class="menu-btn-icon">📰</div>
                <div class="menu-btn-title">Gestione Notizie</div>
                <div class="menu-btn-desc">Aggiungi, modifica o elimina le notizie della homepage</div>
            </a>

            <a href="admin_eventi.php" class="menu-btn">
                <div class="menu-btn-icon">🎵</div>
                <div class="menu-btn-title">Fanfare e Eventi</div>
                <div class="menu-btn-desc">Gestisci gli eventi e le fanfare</div>
            </a>
        </div>

        <div style="text-align: center; margin-top: 2rem;">
            <a href="index.html" class="btn btn-secondary">Torna al sito</a>
        </div>
    </div>
</body>
</html>