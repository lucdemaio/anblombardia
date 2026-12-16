<?php
/**
 * Configurazione pannello admin eventi fanfare.
 *
 * IMPORTANTE – Impostare la password:
 * 1. Aprire un terminale nella cartella del sito.
 * 2. Eseguire: php -r "echo password_hash('TuaPasswordSicura', PASSWORD_DEFAULT);"
 * 3. Copiare l'hash generato e incollarlo in ADMIN_PASSWORD_HASH qui sotto.
 */

// Credenziali amministratore
define('ADMIN_USERNAME', 'bersaglieri');

/**
 * Hash bcrypt della password admin.
 *
 * Credenziali predefinite (CAMBIARE SUBITO):
 *   Username: admin_anb
 *   Password: password
 *
 * Per generare un nuovo hash:
 *   php scripts/genera_password.php "TuaNuovaPassword"
 * Poi incollare l'hash qui sotto.
 */
define('ADMIN_PASSWORD_HASH', '$2y$10$haHxTfvzmQ2woWp/RyrC1Oq7Y.nmKiQMb.TZ5WJ/91gWvpJ29P2Ja'); // Hash per fanfare12

// Percorso file JSON (relativo alla root del sito)
define('EVENTI_JSON_PATH', dirname(__DIR__) . DIRECTORY_SEPARATOR . 'eventi.json');

// Durata sessione admin (secondi) – 2 ore
define('ADMIN_SESSION_LIFETIME', 7200);
