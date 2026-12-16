<?php
/**
 * Pannello amministrativo CRUD per gli eventi fanfare.
 * Protetto da autenticazione sessione + password_hash.
 */

session_start();

require_once __DIR__ . '/includes/eventi_functions.php';

// Timeout sessione
if (isset($_SESSION['admin_login_time'])) {
    if (time() - $_SESSION['admin_login_time'] > ADMIN_SESSION_LIFETIME) {
        session_unset();
        session_destroy();
        session_start();
    }
}

/**
 * Verifica se l'admin è autenticato.
 */
function adminAutenticato(): bool
{
    return !empty($_SESSION['admin_authenticated']) && $_SESSION['admin_authenticated'] === true;
}

/**
 * Genera/legge token CSRF.
 */
function csrfToken(): string
{
    if (empty($_SESSION['csrf_token'])) {
        $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
    }
    return $_SESSION['csrf_token'];
}

/**
 * Valida token CSRF dal form.
 */
function validaCsrf(?string $token): bool
{
    return isset($_SESSION['csrf_token']) && hash_equals($_SESSION['csrf_token'], (string) $token);
}

$flash = $_SESSION['flash'] ?? null;
unset($_SESSION['flash']);

// --- LOGOUT ---
if (isset($_GET['logout'])) {
    session_unset();
    session_destroy();
    header('Location: admin.php');
    exit;
}

// --- LOGIN ---
if ($_SERVER['REQUEST_METHOD'] === 'POST' && ($_POST['action'] ?? '') === 'login') {
    $username = trim($_POST['username'] ?? '');
    $password = $_POST['password'] ?? '';

    if ($username === ADMIN_USERNAME && password_verify($password, ADMIN_PASSWORD_HASH)) {
        session_regenerate_id(true);
        $_SESSION['admin_authenticated'] = true;
        $_SESSION['admin_login_time'] = time();
        $_SESSION['flash'] = ['type' => 'success', 'message' => 'Accesso effettuato.'];
        header('Location: admin.php');
        exit;
    }

    $flash = ['type' => 'danger', 'message' => 'Credenziali non valide.'];
}

// --- AZIONI CRUD (solo se autenticato) ---
if (adminAutenticato() && $_SERVER['REQUEST_METHOD'] === 'POST' && ($_POST['action'] ?? '') !== 'login') {
    if (!validaCsrf($_POST['csrf_token'] ?? '')) {
        $_SESSION['flash'] = ['type' => 'danger', 'message' => 'Token di sicurezza non valido. Riprova.'];
        header('Location: admin.php');
        exit;
    }

    $eventi = caricaEventi();
    $action = $_POST['action'] ?? '';

    if ($action === 'create') {
        $dati = sanitizzaEventoInput($_POST);
        $dati['id'] = generaNuovoId($eventi);
        $eventi[] = $dati;
        $result = salvaEventi($eventi);
        $_SESSION['flash'] = $result['ok']
            ? ['type' => 'success', 'message' => 'Evento aggiunto.']
            : ['type' => 'danger', 'message' => $result['message']];
    }

    if ($action === 'update') {
        $id = (int) ($_POST['id'] ?? 0);
        $dati = sanitizzaEventoInput($_POST);
        $trovato = false;

        foreach ($eventi as &$evento) {
            if ((int) $evento['id'] === $id) {
                $evento = array_merge($evento, $dati);
                $evento['id'] = $id;
                $trovato = true;
                break;
            }
        }
        unset($evento);

        if (!$trovato) {
            $_SESSION['flash'] = ['type' => 'danger', 'message' => 'Evento non trovato.'];
        } else {
            $result = salvaEventi($eventi);
            $_SESSION['flash'] = $result['ok']
                ? ['type' => 'success', 'message' => 'Evento aggiornato.']
                : ['type' => 'danger', 'message' => $result['message']];
        }
    }

    if ($action === 'delete') {
        $id = (int) ($_POST['id'] ?? 0);
        $eventi = array_values(array_filter($eventi, fn($e) => (int) $e['id'] !== $id));
        $result = salvaEventi($eventi);
        $_SESSION['flash'] = $result['ok']
            ? ['type' => 'success', 'message' => 'Evento eliminato.']
            : ['type' => 'danger', 'message' => $result['message']];
    }

    header('Location: admin.php');
    exit;
}

$eventi = adminAutenticato() ? caricaEventi() : [];
$editId = adminAutenticato() ? (int) ($_GET['edit'] ?? 0) : 0;
$eventoInModifica = null;

if ($editId > 0) {
    foreach ($eventi as $evento) {
        if ((int) $evento['id'] === $editId) {
            $eventoInModifica = $evento;
            break;
        }
    }
}

// Ordina per mese e data
usort($eventi, function ($a, $b) {
    $cmp = ($a['mese'] ?? 0) <=> ($b['mese'] ?? 0);
    return $cmp !== 0 ? $cmp : strcmp($a['data'] ?? '', $b['data'] ?? '');
});
?>
<!DOCTYPE html>
<html lang="it">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Admin Eventi Fanfare - ANB Lombardia</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
    <style>
        body { background: #f4f6f9; }
        .navbar-brand { font-weight: 700; }
        .card { border: none; box-shadow: 0 2px 12px rgba(0,0,0,.08); }
        .badge-estero { background: #FFFF99; color: #333; }
        .badge-fuori { background: #90EE90; color: #333; }
        .table td, .table th { vertical-align: middle; }
    </style>
</head>
<body>

<nav class="navbar navbar-dark mb-4" style="background:#1a1a2e;">
    <div class="container">
        <span class="navbar-brand">🎺 Admin Eventi Fanfare</span>
        <?php if (adminAutenticato()): ?>
            <div class="d-flex gap-2">
                <a href="fanfare.php" class="btn btn-outline-light btn-sm" target="_blank">Vedi pagina pubblica</a>
                <a href="admin.php?logout=1" class="btn btn-danger btn-sm">Esci</a>
            </div>
        <?php endif; ?>
    </div>
</nav>

<div class="container pb-5">

<?php if ($flash): ?>
    <div class="alert alert-<?= e($flash['type']) ?> alert-dismissible fade show" role="alert">
        <?= e($flash['message']) ?>
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    </div>
<?php endif; ?>

<?php if (!adminAutenticato()): ?>
    <!-- FORM LOGIN -->
    <div class="row justify-content-center">
        <div class="col-md-5">
            <div class="card p-4">
                <h4 class="mb-3 text-center">Accesso amministratore</h4>
                <form method="post" autocomplete="off">
                    <input type="hidden" name="action" value="login">
                    <div class="mb-3">
                        <label class="form-label">Username</label>
                        <input type="text" name="username" class="form-control" required autofocus>
                    </div>
                    <div class="mb-3">
                        <label class="form-label">Password</label>
                        <input type="password" name="password" class="form-control" required>
                    </div>
                    <button type="submit" class="btn btn-primary w-100">Accedi</button>
                </form>
                <p class="text-muted small mt-3 mb-0">
                    Configura le credenziali in <code>includes/eventi_config.php</code>
                </p>
            </div>
        </div>
    </div>

<?php else: ?>
    <!-- FORM CREA / MODIFICA -->
    <div class="card mb-4">
        <div class="card-body">
            <h5 class="card-title mb-3">
                <?= $eventoInModifica ? '✏️ Modifica evento #' . (int) $eventoInModifica['id'] : '➕ Aggiungi nuovo evento' ?>
            </h5>
            <form method="post" class="row g-3">
                <input type="hidden" name="csrf_token" value="<?= e(csrfToken()) ?>">
                <input type="hidden" name="action" value="<?= $eventoInModifica ? 'update' : 'create' ?>">
                <?php if ($eventoInModifica): ?>
                    <input type="hidden" name="id" value="<?= (int) $eventoInModifica['id'] ?>">
                <?php endif; ?>

                <div class="col-md-2">
                    <label class="form-label">Data *</label>
                    <input type="text" name="data" class="form-control" required
                           placeholder="es. 15 o 16-17"
                           value="<?= e($eventoInModifica['data'] ?? '') ?>">
                </div>
                <div class="col-md-2">
                    <label class="form-label">Mese *</label>
                    <select name="mese" class="form-select" required>
                        <?php foreach (MESI_NOMI as $num => $nome): ?>
                            <option value="<?= $num ?>"
                                <?= ((int) ($eventoInModifica['mese'] ?? 0)) === $num ? 'selected' : '' ?>>
                                <?= e($nome) ?>
                            </option>
                        <?php endforeach; ?>
                    </select>
                </div>
                <div class="col-md-3">
                    <label class="form-label">Descrizione evento *</label>
                    <input type="text" name="descrizione" class="form-control" required
                           value="<?= e($eventoInModifica['descrizione'] ?? '') ?>">
                </div>
                <div class="col-md-3">
                    <label class="form-label">Luogo *</label>
                    <input type="text" name="luogo" class="form-control" required
                           value="<?= e($eventoInModifica['luogo'] ?? '') ?>">
                </div>
                <div class="col-md-2">
                    <label class="form-label">Fanfara *</label>
                    <input type="text" name="fanfara" class="form-control" required
                           value="<?= e($eventoInModifica['fanfara'] ?? '') ?>">
                </div>
                <div class="col-md-3">
                    <label class="form-label">Tipo evidenziazione</label>
                    <select name="tipo" class="form-select">
                        <option value="" <?= ($eventoInModifica['tipo'] ?? '') === '' ? 'selected' : '' ?>>Normale</option>
                        <option value="estero" <?= ($eventoInModifica['tipo'] ?? '') === 'estero' ? 'selected' : '' ?>>All'estero (giallo)</option>
                        <option value="fuori-regione" <?= ($eventoInModifica['tipo'] ?? '') === 'fuori-regione' ? 'selected' : '' ?>>Fuori regione (verde)</option>
                    </select>
                </div>
                <div class="col-12">
                    <button type="submit" class="btn btn-primary">
                        <?= $eventoInModifica ? 'Salva modifiche' : 'Aggiungi evento' ?>
                    </button>
                    <?php if ($eventoInModifica): ?>
                        <a href="admin.php" class="btn btn-secondary">Annulla</a>
                    <?php endif; ?>
                </div>
            </form>
        </div>
    </div>

    <!-- TABELLA EVENTI -->
    <div class="card">
        <div class="card-body">
            <h5 class="card-title mb-3">📋 Elenco eventi (<?= count($eventi) ?>)</h5>
            <?php if (empty($eventi)): ?>
                <p class="text-muted">Nessun evento presente. Aggiungine uno oppure esegui la migrazione da fanfare.html.</p>
            <?php else: ?>
                <div class="table-responsive">
                    <table class="table table-hover table-sm">
                        <thead class="table-dark">
                            <tr>
                                <th>ID</th>
                                <th>Mese</th>
                                <th>Data</th>
                                <th>Evento</th>
                                <th>Luogo</th>
                                <th>Fanfara</th>
                                <th>Tipo</th>
                                <th>Azioni</th>
                            </tr>
                        </thead>
                        <tbody>
                        <?php foreach ($eventi as $evento): ?>
                            <tr>
                                <td><?= (int) $evento['id'] ?></td>
                                <td><?= e(MESI_NOMI[(int) $evento['mese']] ?? '-') ?></td>
                                <td><?= e($evento['data']) ?></td>
                                <td><?= e($evento['descrizione']) ?></td>
                                <td><?= e($evento['luogo']) ?></td>
                                <td><?= e($evento['fanfara']) ?></td>
                                <td>
                                    <?php if (($evento['tipo'] ?? '') === 'estero'): ?>
                                        <span class="badge badge-estero">Estero</span>
                                    <?php elseif (($evento['tipo'] ?? '') === 'fuori-regione'): ?>
                                        <span class="badge badge-fuori">Fuori regione</span>
                                    <?php else: ?>
                                        <span class="text-muted">—</span>
                                    <?php endif; ?>
                                </td>
                                <td class="text-nowrap">
                                    <a href="admin.php?edit=<?= (int) $evento['id'] ?>" class="btn btn-sm btn-outline-primary">Modifica</a>
                                    <form method="post" class="d-inline" onsubmit="return confirm('Eliminare questo evento?');">
                                        <input type="hidden" name="csrf_token" value="<?= e(csrfToken()) ?>">
                                        <input type="hidden" name="action" value="delete">
                                        <input type="hidden" name="id" value="<?= (int) $evento['id'] ?>">
                                        <button type="submit" class="btn btn-sm btn-outline-danger">Elimina</button>
                                    </form>
                                </td>
                            </tr>
                        <?php endforeach; ?>
                        </tbody>
                    </table>
                </div>
            <?php endif; ?>
        </div>
    </div>
<?php endif; ?>

</div>

<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
</body>
</html>
