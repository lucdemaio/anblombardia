<?php
/**
 * Pagina Fanfare dinamica: legge gli eventi da eventi.json e li inserisce nel template HTML.
 */
require_once __DIR__ . '/includes/eventi_functions.php';

try {
    echo generaHtmlPaginaFanfare();
} catch (Throwable $e) {
    http_response_code(500);
    echo $e->getMessage();
}
