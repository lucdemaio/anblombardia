<?php
// Script per aggiornare la struttura delle notizie esistenti

// Leggi le notizie attuali
if (file_exists('notizie.json')) {
    $json_content = file_get_contents('notizie.json');
    $notizie = json_decode($json_content, true) ?: [];

    // Aggiorna ogni notizia con la nuova struttura
    foreach ($notizie as &$notizia) {
        // Se non ha il campo 'fotos', crea l'array con l'immagine principale
        if (!isset($notizia['fotos']) && !empty($notizia['immagine'])) {
            $notizia['fotos'] = [$notizia['immagine']];
        }

        // Aggiungi il campo gallery_url se non esiste
        if (!isset($notizia['gallery_url'])) {
            $notizia['gallery_url'] = "news/{$notizia['id']}/gallery.php";
        }
    }

    // Salva il file aggiornato
    file_put_contents('notizie.json', json_encode($notizie, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE));

    // Crea le gallery per le notizie che hanno più foto
    require_once('create_gallery.php');

    echo "Struttura notizie aggiornata con successo!";
    echo "<br><br><a href='index.html'>Visualizza il sito</a> | <a href='admin_news.php'>Vai all'admin</a>";
} else {
    echo "File notizie.json non trovato. Esegui prima import_existing_news.php";
}
?>