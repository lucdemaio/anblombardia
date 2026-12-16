<?php
// Test di upload foto

echo "<h1>Test Upload Foto</h1>";

// Se è stato inviato un form
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_FILES['fotos'])) {
    echo "<h2>Risultato upload:</h2>";
    echo "<pre>";
    print_r($_FILES);
    echo "</pre>";

    $notizia_id = $_POST['notizia_id'] ?? 'test';
    $target_dir = "news/" . $notizia_id . "/";

    echo "<h3>Directory target: $target_dir</h3>";

    if (!file_exists($target_dir)) {
        mkdir($target_dir, 0777, true);
        echo "Cartella creata: $target_dir<br>";
    }

    echo "<h3>File uploadati:</h3>";
    foreach ($_FILES['fotos']['name'] as $i => $name) {
        $file_tmp = $_FILES['fotos']['tmp_name'][$i];
        $target_file = $target_dir . basename($name);

        echo "File: $name<br>";
        echo "Temp: $file_tmp<br>";
        echo "Target: $target_file<br>";

        if (move_uploaded_file($file_tmp, $target_file)) {
            echo "✅ Upload OK<br>";
        } else {
            echo "❌ Upload FALLITO<br>";
        }
        echo "<hr>";
    }
}

// Mostra la form di test
?>
<h2>Test Form Upload</h2>
<form method="POST" enctype="multipart/form-data">
    <input type="hidden" name="notizia_id" value="test123">
    <input type="file" name="fotos[]" multiple accept="image/*">
    <button type="submit">Upload Test</button>
</form>

<?php
// Verifica che la cartella news esista
if (!is_dir('news')) {
    echo "<p style='color: red;'>La cartella 'news' non esiste. Crea manualmente o con chmod 755</p>";
} else {
    echo "<p style='color: green;'>✅ Cartella 'news' esiste</p>";

    // Lista file nella cartella
    $files = glob('news/*');
    echo "<h3>File in cartella news:</h3>";
    echo "<ul>";
    foreach ($files as $file) {
        echo "<li>" . basename($file) . "</li>";
    }
    echo "</ul>";
}
?>