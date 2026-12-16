<?php
// Script per estrarre le notizie da index.html e salvarle in notizie.json

$notizie = [];

// Estrai le notizie da index.html usando regex
$html_content = file_get_contents('index.html');

// Pattern per estrarre le notizie
$pattern = '/<article class="news-card fade-in">.*?<div class="news-content">(.*?)<\/article>/s';

preg_match_all($pattern, $html_content, $matches);

foreach ($matches[1] as $index => $match) {
    // Estrai i dati
    if (preg_match('/<h3>(.*?)<\/h3>/s', $match, $title_match)) {
        $titolo = $title_match[1];
    }

    if (preg_match('/<p class="news-subtitle">(.*?)<\/p>/s', $match, $subtitle_match)) {
        $sottotitolo = $subtitle_match[1];
    }

    if (preg_match('/<p class="news-text">(.*?)<\/p>/s', $match, $text_match)) {
        $testo = $text_match[1];
    }

    // Cerca il link
    if (preg_match('/<a href="(.*?)" class="news-link">Leggi →<\/a>/s', $match, $link_match)) {
        $link = $link_match[1];
    } else {
        $link = '';
    }

    // Cerca data e tag
    if (preg_match('/<div class="news-header">.*?<div class="news-date">(.*?)<\/div>.*?<div class="news-tag">(.*?)<\/div>/s', $match, $header_match)) {
        $data = $header_match[1];
        $tag = $header_match[2];
    }

    // Cerca immagine
    if (preg_match('/<img src="(.*?)" alt="(.*?)">/s', $match, $img_match)) {
        $immagine = $img_match[1];
    } else {
        $immagine = '';
    }

    // Crea l'array della notizia
    $notizia = [
        'id' => time() + $index,
        'titolo' => $titolo,
        'sottotitolo' => $sottotitolo,
        'testo' => $testo,
        'data' => $data,
        'tag' => $tag,
        'link' => $link,
        'immagine' => $immagine,
        'data_aggiunta' => date('Y-m-d H:i:s')
    ];

    // Aggiungi all'array
    $notizie[] = $notizia;
}

// Salva in notizie.json
file_put_contents('notizie.json', json_encode($notizie, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE));

echo "Notizie importate con successo! Sono state trovate " . count($notizie) . " notizie.";

// Aggiorna anche index.html
require_once('generate_news_html.php');

echo "<br><br><a href='index.html'>Vedi il sito</a>";
?>