<?php
/**
 * Script di migrazione una tantum: importa gli eventi da fanfare.html in eventi.json.
 * Eseguire da terminale: php scripts/migrate_eventi.php
 * Oppure aprire nel browser (solo in locale): /scripts/migrate_eventi.php
 */

require_once dirname(__DIR__) . '/includes/eventi_functions.php';

$htmlPath = dirname(__DIR__) . '/fanfare.html';

if (!file_exists($htmlPath)) {
    fwrite(STDERR, "File fanfare.html non trovato.\n");
    exit(1);
}

$html = file_get_contents($htmlPath);
$dom = new DOMDocument();
libxml_use_internal_errors(true);
$dom->loadHTML('<?xml encoding="UTF-8">' . $html);
libxml_clear_errors();

$xpath = new DOMXPath($dom);
$monthMap = array_flip(MESI_SLUG);
$eventi = [];
$id = 1;

foreach ($monthMap as $slug => $mese) {
    $sections = $xpath->query("//div[contains(@class,'month-content') and @data-month='$slug']");
    if ($sections->length === 0) {
        continue;
    }

    $rows = $xpath->query('.//tbody/tr', $sections->item(0));
    foreach ($rows as $row) {
        $cells = $xpath->query('./td', $row);
        if ($cells->length < 4) {
            continue;
        }

        $class = $row->getAttribute('class');
        $tipo = '';
        if (strpos($class, 'estero') !== false) {
            $tipo = 'estero';
        } elseif (strpos($class, 'fuori-regione') !== false) {
            $tipo = 'fuori-regione';
        }

        $eventi[] = [
            'id' => $id++,
            'data' => trim($cells->item(0)->textContent),
            'descrizione' => trim($cells->item(1)->textContent),
            'luogo' => trim($cells->item(2)->textContent),
            'fanfara' => trim($cells->item(3)->textContent),
            'mese' => $mese,
            'tipo' => $tipo,
        ];
    }
}

$result = salvaEventi($eventi);

if (php_sapi_name() === 'cli') {
    if ($result['ok']) {
        echo "Migrati " . count($eventi) . " eventi in eventi.json\n";
        exit(0);
    }
    fwrite(STDERR, $result['message'] . "\n");
    exit(1);
}

header('Content-Type: text/plain; charset=utf-8');
echo $result['ok']
    ? 'Migrati ' . count($eventi) . ' eventi in eventi.json'
    : 'Errore: ' . $result['message'];
