<?php
session_start();
// Controllo di accesso
if (!isset($_SESSION['admin']) || $_SESSION['admin'] !== true) {
    header('Location: login.php');
    exit;
}

$messaggio = '';
$errore = '';

// Azioni del form - versione semplificata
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
?>

<!DOCTYPE html>
<html lang="it">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Test Admin News</title>
    <link rel="stylesheet" href="styles.css">
    <style>
        .admin-container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 2rem;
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

        .back-link {
            display: inline-block;
            margin-bottom: 1rem;
            color: var(--primary-color);
            text-decoration: none;
        }
    </style>
</head>
<body>
    <div class="admin-container">
        <h1>📰 Test Gestione Notizie</h1>

        <?php if ($messaggio): ?>
            <div class="alert alert-success"><?php echo $messaggio; ?></div>
        <?php endif; ?>

        <a href="index.html" class="back-link">← Torna al sito</a>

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