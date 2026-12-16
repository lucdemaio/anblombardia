<?php
session_start();
if (!isset($_SESSION['admin']) || $_SESSION['admin'] !== true) {
    header('Location: login.php');
    exit;
}

$messaggio = '';
$errore = '';

// Gestisci il form
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (isset($_POST['action'])) {
        if ($_POST['action'] === 'add') {
            $messaggio = 'Azione: Aggiungi notizia';
        } elseif ($_POST['action'] === 'edit') {
            $messaggio = 'Azione: Modifica notizia ID: ' . $_POST['id'];
        } elseif ($_POST['action'] === 'delete') {
            $messaggio = 'Azione: Elimina notizia ID: ' . $_POST['id'];
        }
    }
}
?>

<!DOCTYPE html>
<html lang="it">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Debug Admin</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 2rem; }
        .form-group { margin-bottom: 1rem; }
        .btn { padding: 0.5rem 1rem; border: none; border-radius: 4px; cursor: pointer; }
        .btn-primary { background: #007bff; color: white; }
        .alert { padding: 1rem; margin: 1rem 0; border-radius: 4px; }
        .alert-success { background: #d4edda; color: #155724; }
    </style>
</head>
<body>
    <h1>Debug Admin News</h1>

    <?php if ($messaggio): ?>
        <div class="alert alert-success"><?php echo $messaggio; ?></div>
    <?php endif; ?>

    <form method="POST">
        <input type="hidden" name="action" value="add">
        <div class="form-group">
            <input type="text" name="titolo" placeholder="Titolo" required>
        </div>
        <button type="submit" class="btn btn-primary">Test Salva</button>
    </form>
</body>
</html>