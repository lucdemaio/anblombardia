<?php
// Configurazione database Aruba
$db_host = 'localhost'; // o l'host del tuo database
$db_name = 'nome_database';
$db_user = 'username_db';
$db_pass = 'password_db';

$conn = new mysqli($db_host, $db_user, $db_pass, $db_name);

if ($conn->connect_error) {
    die("Connessione fallita: " . $conn->connect_error);
}

// Crea tabella se non esiste
$sql = "CREATE TABLE IF NOT EXISTS notizie (
    id INT AUTO_INCREMENT PRIMARY KEY,
    titolo TEXT NOT NULL,
    sottotitolo TEXT,
    testo TEXT NOT NULL,
    data VARCHAR(50) NOT NULL,
    tag VARCHAR(100) NOT NULL,
    link TEXT,
    data_aggiunta DATETIME DEFAULT CURRENT_TIMESTAMP,
    data_modifica DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
)";

$conn->query($sql);
?>