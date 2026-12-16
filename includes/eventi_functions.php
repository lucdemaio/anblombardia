<?php
/**
 * Funzioni condivise per lettura/scrittura sicura di eventi.json
 */

require_once __DIR__ . '/eventi_config.php';

/** Nomi mesi italiani (slug => numero 1-12) */
const MESI_SLUG = [
    'gennaio' => 1, 'febbraio' => 2, 'marzo' => 3, 'aprile' => 4,
    'maggio' => 5, 'giugno' => 6, 'luglio' => 7, 'agosto' => 8,
    'settembre' => 9, 'ottobre' => 10, 'novembre' => 11, 'dicembre' => 12,
];

const MESI_NOMI = [
    1 => 'Gennaio', 2 => 'Febbraio', 3 => 'Marzo', 4 => 'Aprile',
    5 => 'Maggio', 6 => 'Giugno', 7 => 'Luglio', 8 => 'Agosto',
    9 => 'Settembre', 10 => 'Ottobre', 11 => 'Novembre', 12 => 'Dicembre',
];

/**
 * Legge tutti gli eventi dal file JSON.
 *
 * @return array<int, array<string, mixed>>
 */
function caricaEventi(): array
{
    $path = EVENTI_JSON_PATH;

    if (!file_exists($path)) {
        return [];
    }

    $raw = file_get_contents($path);
    if ($raw === false || trim($raw) === '') {
        return [];
    }

    $data = json_decode($raw, true);
    if (!is_array($data)) {
        return [];
    }

    return $data;
}

/**
 * Salva l'array eventi su file JSON con lock esclusivo.
 *
 * @param array<int, array<string, mixed>> $eventi
 * @return array{ok: bool, message: string}
 */
function salvaEventi(array $eventi): array
{
    $path = EVENTI_JSON_PATH;
    $dir = dirname($path);

    if (!is_dir($dir)) {
        if (!mkdir($dir, 0755, true)) {
            return ['ok' => false, 'message' => 'Impossibile creare la cartella dati.'];
        }
    }

    if (file_exists($path) && !is_writable($path)) {
        return ['ok' => false, 'message' => 'Il file eventi.json non è scrivibile. Verificare i permessi (chmod 664).'];
    }

    if (!file_exists($path) && !is_writable($dir)) {
        return ['ok' => false, 'message' => 'La cartella non è scrivibile. Verificare i permessi.'];
    }

    $json = json_encode(
        array_values($eventi),
        JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE
    );

    if ($json === false) {
        return ['ok' => false, 'message' => 'Errore encoding JSON: ' . json_last_error_msg()];
    }

    $tmp = $path . '.tmp';
    if (file_put_contents($tmp, $json . PHP_EOL, LOCK_EX) === false) {
        return ['ok' => false, 'message' => 'Errore durante la scrittura temporanea del file.'];
    }

    if (!rename($tmp, $path)) {
        @unlink($tmp);
        return ['ok' => false, 'message' => 'Errore durante il salvataggio definitivo del file.'];
    }

    return ['ok' => true, 'message' => 'Eventi salvati correttamente.'];
}

/**
 * Genera un nuovo ID univoco incrementale.
 *
 * @param array<int, array<string, mixed>> $eventi
 */
function generaNuovoId(array $eventi): int
{
    $max = 0;
    foreach ($eventi as $evento) {
        $id = (int) ($evento['id'] ?? 0);
        if ($id > $max) {
            $max = $id;
        }
    }
    return $max + 1;
}

/**
 * Sanitizza i dati in ingresso dal form admin.
 *
 * @param array<string, mixed> $input
 * @return array<string, mixed>
 */
function sanitizzaEventoInput(array $input): array
{
    $mese = (int) ($input['mese'] ?? 0);
    if ($mese < 1 || $mese > 12) {
        $mese = 1;
    }

    $tipo = trim((string) ($input['tipo'] ?? ''));
    if (!in_array($tipo, ['', 'estero', 'fuori-regione'], true)) {
        $tipo = '';
    }

    return [
        'data' => trim((string) ($input['data'] ?? '')),
        'descrizione' => trim((string) ($input['descrizione'] ?? '')),
        'luogo' => trim((string) ($input['luogo'] ?? '')),
        'fanfara' => trim((string) ($input['fanfara'] ?? '')),
        'mese' => $mese,
        'tipo' => $tipo,
        'allegato' => $input['allegato_esistente'] ?? '',
        'abilita_ingrandimento' => isset($input['abilita_ingrandimento']) ? 1 : 0
    ];
}

/**
 * Raggruppa eventi per mese (1-12), ordinati per data.
 *
 * @param array<int, array<string, mixed>> $eventi
 * @return array<int, array<int, array<string, mixed>>>
 */
function raggruppaEventiPerMese(array $eventi): array
{
    $gruppi = array_fill(1, 12, []);

    foreach ($eventi as $evento) {
        $mese = (int) ($evento['mese'] ?? 0);
        if ($mese >= 1 && $mese <= 12) {
            $gruppi[$mese][] = $evento;
        }
    }

    return $gruppi;
}

/**
 * Restituisce la classe CSS per la riga in base al tipo evento.
 */
function classeRigaEvento(array $evento): string
{
    $tipo = $evento['tipo'] ?? '';
    if ($tipo === 'estero') {
        return 'estero';
    }
    if ($tipo === 'fuori-regione') {
        return 'fuori-regione';
    }
    return '';
}

/**
 * Escape HTML sicuro.
 */
function e(string $value): string
{
    return htmlspecialchars($value, ENT_QUOTES, 'UTF-8');
}

/**
 * Genera l'HTML completo della pagina fanfare usando il template HTML.
 */
function generaHtmlPaginaFanfare(array $eventi = []): string
{
    $templatePath = dirname(__DIR__) . DIRECTORY_SEPARATOR . 'fanfare.html';
    if (!file_exists($templatePath)) {
        throw new RuntimeException('Template fanfare.html non trovato.');
    }

    $html = file_get_contents($templatePath);
    if ($html === false) {
        throw new RuntimeException('Impossibile leggere il template fanfare.html.');
    }

    ob_start();
    ?>
                <!-- EVENTI IN PROGRAMMA -->
                <section id="events" class="fanfare-section">
                    <?php renderSezioneEventi($eventi); ?>
                </section>

                <!-- TABELLA FANFARE -->
    <?php
    $sezioneEventi = ob_get_clean();

    $html = preg_replace(
        '/<!-- EVENTI IN PROGRAMMA -->.*?<!-- TABELLA FANFARE -->/s',
        $sezioneEventi,
        $html,
        1,
        $count
    );

    if ($count === 0) {
        throw new RuntimeException('Impossibile trovare la sezione eventi nel template.');
    }

    return str_replace('fanfare.html', 'fanfare.php', $html);
}

/**
 * Aggiorna il file HTML pubblico con i dati più recenti degli eventi.
 */
function aggiornaPaginaFanfareHtml(array $eventi = []): array
{
    $path = dirname(__DIR__) . DIRECTORY_SEPARATOR . 'fanfare.html';

    try {
        $html = generaHtmlPaginaFanfare($eventi);
    } catch (Throwable $e) {
        return ['ok' => false, 'message' => $e->getMessage()];
    }

    if (file_put_contents($path, $html, LOCK_EX) === false) {
        return ['ok' => false, 'message' => 'Impossibile aggiornare fanfare.html.'];
    }

    return ['ok' => true, 'message' => 'Pagina fanfare aggiornata.'];
}

/**
 * Renderizza la sezione "Eventi in Programma" per fanfare.php.
 */
function renderSezioneEventi(array $eventi = []): void
{
    $eventi = $eventi ?: caricaEventi();
    $eventiPerMese = raggruppaEventiPerMese($eventi);
    $slugMesi = array_flip(MESI_SLUG);

    $primoMeseAttivo = 1;
    foreach (range(1, 12) as $mese) {
        if (!empty($eventiPerMese[$mese])) {
            $primoMeseAttivo = $mese;
            break;
        }
    }
    ?>
    <div class="month-tabs">
        <?php foreach (MESI_NOMI as $num => $nome): ?>
            <button class="month-tab<?= $num === $primoMeseAttivo ? ' active' : '' ?>"
                    data-month="<?= e($slugMesi[$num]) ?>">
                <?= e($nome) ?>
            </button>
        <?php endforeach; ?>
    </div>

    <div class="legend">
        <div class="legend-item">
            <span class="legend-color legend-estero"></span>
            <span>Fanfare che suonano all'estero</span>
        </div>
        <div class="legend-item">
            <span class="legend-color legend-fuori-regione"></span>
            <span>Fanfare che suonano fuori regione</span>
        </div>
    </div>

    <?php foreach (MESI_NOMI as $num => $nome):
        $lista = $eventiPerMese[$num];
        $slug = $slugMesi[$num];
        ?>
        <div class="month-content<?= $num === $primoMeseAttivo ? ' active' : '' ?>"
             data-month="<?= e($slug) ?>">
            <table class="events-table">
                <thead>
                    <tr>
                        <th>Data</th>
                        <th>Evento</th>
                        <th>Luogo</th>
                        <th>Fanfara</th>
                    </tr>
                </thead>
                <tbody>
                <?php if (empty($lista)): ?>
                    <tr>
                        <td colspan="4" style="text-align:center;color:#888;padding:2rem;">
                            Nessun evento in programma per questo mese.
                        </td>
                    </tr>
                <?php else: ?>
                    <?php foreach ($lista as $evento): ?>
                        <tr class="<?= e(classeRigaEvento($evento)) ?>">
                            <td><?= e($evento['data']) ?></td>
                            <td>
                                <?= e($evento['descrizione']) ?>
                                <?php if (!empty($evento['allegato']) && !empty($evento['abilita_ingrandimento'])): ?>
                                    <br><a href="<?= e($evento['allegato']) ?>" target="_blank" style="color: blue; font-size: 0.8rem; text-decoration: underline;">Visualizza Allegato</a>
                                <?php endif; ?>
                            </td>
                            <td><?= e($evento['luogo']) ?></td>
                            <td><?= e($evento['fanfara']) ?></td>
                        </tr>
                    <?php endforeach; ?>
                <?php endif; ?>
                </tbody>
            </table>
        </div>
    <?php endforeach;
}
