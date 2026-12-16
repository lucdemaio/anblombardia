<?php
// Debug per trovare l'errore

// Abilita la visualizzazione degli errori
error_reporting(E_ALL);
ini_set('display_errors', 1);

echo "<h1>Debug Admin News</h1>";

// Mostra i POST ricevuti
echo "<h2>Dati POST ricevuti:</h2>";
echo "<pre>";
print_r($_POST);
echo "</pre>";

// Verifica se esiste notizie.json
echo "<h2>File notizie.json:</h2>";
if (file_exists('notizie.json')) {
    echo "✅ Il file esiste<br>";
    $content = file_get_contents('notizie.json');
    echo "Dimensione: " . strlen($content) . " bytes<br>";
} else {
    echo "❌ Il file non esiste<br>";
}

// Verifica le cartelle
echo "<h2>Cartelle:</h2>";
if (!is_dir('news')) {
    echo "❌ Cartella 'news' non esiste<br>";
} else {
    echo "✅ Cartella 'news' esiste<br>";
}

// Verifica i permessi
echo "<h2>Permessi:</h2>";
echo "Permessi cartella news: " . decoct(fileperms('news') & 0777) . "<br>";
echo "Permessi root: " . decoct(fileperms('.') & 0777) . "<br>";

// Prova a scrivere un test file
$test_file = 'debug_test.txt';
if (file_put_contents($test_file, 'Test')) {
    echo "✅ Scrittura OK<br>";
    unlink($test_file);
} else {
    echo "❌ Scrittura FALLITA<br>";
}
?>