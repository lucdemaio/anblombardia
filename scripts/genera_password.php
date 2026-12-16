<?php
/**
 * Genera l'hash bcrypt per la password admin.
 * Uso: php scripts/genera_password.php "TuaPasswordSicura"
 */
if (php_sapi_name() !== 'cli') {
    http_response_code(403);
    exit('Eseguire solo da riga di comando.');
}

$password = $argv[1] ?? null;
if (!$password) {
    fwrite(STDERR, "Uso: php scripts/genera_password.php \"TuaPasswordSicura\"\n");
    exit(1);
}

echo password_hash($password, PASSWORD_DEFAULT) . PHP_EOL;
