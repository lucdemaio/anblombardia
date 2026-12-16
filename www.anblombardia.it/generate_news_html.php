<?php
// Funzione per generare l'HTML delle notizie
function generateNewsHTML() {
    $html = '';

    // Leggi le notizie dal file JSON
    if (file_exists('notizie.json')) {
        $json_content = file_get_contents('notizie.json');
        $notizie = json_decode($json_content, true) ?: [];

        foreach ($notizie as $notizia) {
            $titolo = htmlspecialchars($notizia['titolo']);
            $sottotitolo = htmlspecialchars($notizia['sottotitolo']);
            $testo = htmlspecialchars($notizia['testo']);
            $data = htmlspecialchars($notizia['data']);
            $tag = htmlspecialchars($notizia['tag']);
            $link = htmlspecialchars($notizia['link']);
            $notizia_id = $notizia['id'];

            $html .= <<<HTML
                    <article class="news-card fade-in">
                        <div class="news-header">
                            <div class="news-date">{$data}</div>
                            <div class="news-tag">{$tag}</div>
                        </div>
HTML;

            // Gestione delle foto
            $fotos = $notizia['fotos'] ?? [];
            $prima_foto = !empty($fotos) ? $fotos[0] : ($notizia['immagine'] ?? '');

            if (!empty($prima_foto)) {
                $html .= <<<HTML
                        <div class="news-image">
                            <img src="{$prima_foto}" alt="{$titolo}">
                        </div>
HTML;

                // Se ci sono più foto, aggiungi un link alla gallery
                if (count($fotos) > 1) {
                    $gallery_url = "news/{$notizia_id}/gallery.php";
                    if (!empty($notizia['gallery_url'])) {
                        $gallery_url = $notizia['gallery_url'];
                    }

                    $html .= <<<HTML
                        <div style="text-align: center; margin-top: 0.5rem;">
                            <a href="{$gallery_url}" class="news-link" style="font-size: 0.9rem;">
                                📸 Visualizza gallery ({count($fotos)} foto)
                            </a>
                        </div>
HTML;
                }
            }

            $html .= <<<HTML
                        <div class="news-content">
                            <h3>{$titolo}</h3>
HTML;

            if (!empty($sottotitolo)) {
                $html .= <<<HTML
                            <p class="news-subtitle">{$sottotitolo}</p>
HTML;
            }

            $html .= <<<HTML
                            <p class="news-text">
                                {$testo}
                            </p>
HTML;

            if (!empty($link)) {
                $html .= <<<HTML
                            <a href="{$link}" class="news-link">Leggi →</a>
HTML;
            }

            $html .= <<<HTML
                        </div>
                    </article>
HTML;
        }
    }

    return $html;
}

// Genera l'HTML completo
$news_html = generateNewsHTML();

// Leggi l'index.html originale
$index_content = file_get_contents('index.html');

// Sostituisci la sezione delle notizie
$pattern = '/<!-- NOTIZIE GRID 3 COLONNE -->(.*?)<!-- FOTO LIGNANO 2026 CARD - LARGER -->/s';
$replacement = "<!-- NOTIZIE GRID 3 COLONNE -->\n" . $news_html . "\n<!-- FOTO LIGNANO 2026 CARD - LARGER -->";
$updated_content = preg_replace($pattern, $replacement, $index_content);

// Salva il file aggiornato
file_put_contents('index.html', $updated_content);

echo "HTML delle notizie generato con successo!\n";
?>