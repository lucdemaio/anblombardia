<?php
// Test scrittura file
$test_file = 'test_file.txt';

if (file_put_contents($test_file, 'Test di scrittura')) {
    echo "✅ Scrittura OK - File creato: $test_file";

    if (unlink($test_file)) {
        echo "<br>🗑️ File eliminato con successo";
    }
} else {
    echo "❌ Errore scrittura - controlla permessi cartella";
}

// Test scrittura in cartella news
$news_test = 'news/test.txt';
if (!is_dir('news')) {
    mkdir('news', 0777);
}

if (file_put_contents($news_test, 'Test cartella news')) {
    echo "<br>✅ Scrittura cartella news OK";
    unlink($news_test);
} else {
    echo "<br>❌ Errore scrittura cartella news";
}

// Test JSON
$test_json = ['test' => 'ok'];
if (file_put_contents('notizie.json', json_encode($test_json))) {
    echo "<br>✅ Scrittura JSON OK";
    unlink('notizie.json');
} else {
    echo "<br>❌ Errore scrittura JSON";
}
?>