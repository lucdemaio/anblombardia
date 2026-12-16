<?php
// Notizie esistenti da importare

$notizie = [
    [
        'id' => time() + 1,
        'titolo' => '🎺 La Manara a MILITALIA 2026',
        'sottotitolo' => 'Sezione ANB Milano • 9-10 Maggio 2026',
        'testo' => 'La Sezione ANB di Milano ha preso parte a MILITALIA 2026, storica manifestazione giunta alla sua 77ª edizione. Particolarmente significativa è stata la presenza della storica Fanfara Luciano Manara, che ha accompagnato l\'alzabandandieriera inaugurale e ha animato gli spazi della fiera con la propria esibizione.',
        'data' => '11 Maggio 2026',
        'tag' => '🎖️ Evento',
        'link' => 'news/militalia/militalia_2026.html',
        'immagine' => 'news/militalia/IMG-20260509-WA0002.jpg',
        'data_aggiunta' => date('Y-m-d H:i:s')
    ],
    [
        'id' => time() + 2,
        'titolo' => '🏆 73° Raduno Nazionale - Foto del passaggio della Stecca a Vigevano 2027',
        'sottotitolo' => 'Lignano Sabbiadoro • 27-31 Maggio 2026 • 📸 Con Galleria Fotografica',
        'testo' => 'Dal 27 al 31 maggio, Lignano Sabbiadoro diventerà il cuore pulsante dell\'Italia bersaglieresca. Il 73° Raduno Nazionale celebra il 50° anniversario del terremoto del Friuli 1976, ricordando l\'impegno dei Bersaglieri. Cinque giorni di cerimonie, concerti, sfilate e momenti commemorativi con le foto del passaggio della stecca al Raduno di Vigevano 2027.',
        'data' => '27-31 Maggio 2026',
        'tag' => '🎖️ Raduno',
        'link' => 'news/lignano/raduno_2026.html',
        'immagine' => 'news/logo_lignano.jpg',
        'data_aggiunta' => date('Y-m-d H:i:s')
    ]
];

// Salva in notizie.json
file_put_contents('notizie.json', json_encode($notizie, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE));

echo "Notizie esistenti importate con successo!";

// Aggiorna anche index.html
require_once('generate_news_html.php');

echo "<br><br><a href='index.html'>Vedi il sito</a> | <a href='admin_news.php'>Vai all'admin</a>";
?>