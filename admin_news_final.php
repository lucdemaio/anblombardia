<?php
// Pagina di amministrazione - Accesso libero

$notizie_file = __DIR__ . DIRECTORY_SEPARATOR . 'notizie.json';
$messaggio = '';
$errore = '';

function loadNotizie(string $file): array {
    if (!file_exists($file)) {
        return [];
    }

    $json_content = file_get_contents($file);
    $notizie = json_decode($json_content, true);

    return is_array($notizie) ? $notizie : [];
}

function saveNotizie(string $file, array $notizie): bool {
    return file_put_contents($file, json_encode($notizie, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE)) !== false;
}

function removeNewsDirectory(string $directory): bool {
    if (is_link($directory) || !is_dir($directory)) {
        return false;
    }

    foreach (new DirectoryIterator($directory) as $entry) {
        if ($entry->isDot()) {
            continue;
        }

        $path = $entry->getPathname();
        if ($entry->isLink() || !$entry->isDir()) {
            if (!unlink($path)) {
                return false;
            }
        } elseif (!removeNewsDirectory($path)) {
            return false;
        }
    }

    return rmdir($directory);
}

function deleteNewsFiles(string $id): bool {
    if ($id === '' || $id === '.' || $id === '..' || strpbrk($id, '/\\') !== false) {
        return false;
    }

    $news_root = realpath(__DIR__ . DIRECTORY_SEPARATOR . 'news');
    if ($news_root === false) {
        return true;
    }

    $directory = $news_root . DIRECTORY_SEPARATOR . $id;
    if (is_link($directory)) {
        return false;
    }

    $real_directory = realpath($directory);
    if ($real_directory === false) {
        return true;
    }

    if (dirname($real_directory) !== $news_root) {
        return false;
    }

    return removeNewsDirectory($real_directory);
}

function generateNewsHTML(array $notizie): string {
    $html = '';

    foreach ($notizie as $notizia) {
        $titolo = htmlspecialchars($notizia['titolo'] ?? '');
        $sottotitolo = htmlspecialchars($notizia['sottotitolo'] ?? '');
        $testo = htmlspecialchars($notizia['testo'] ?? '');
        $data = htmlspecialchars($notizia['data'] ?? '');
        $tag = htmlspecialchars($notizia['tag'] ?? '');
        $link = htmlspecialchars($notizia['link'] ?? '');
        $notizia_id = $notizia['id'] ?? '';
        $fotos = is_array($notizia['fotos'] ?? null) ? $notizia['fotos'] : [];
        $prima_foto = !empty($fotos) ? $fotos[0] : ($notizia['immagine'] ?? '');

        $html .= "\n<article class=\"news-card fade-in\">\n";
        $html .= "    <div class=\"news-header\">\n";
        $html .= "        <div class=\"news-date\">{$data}</div>\n";
        $html .= "        <div class=\"news-tag\">{$tag}</div>\n";
        $html .= "    </div>\n";

        if (!empty($prima_foto)) {
            $img_src = htmlspecialchars($prima_foto, ENT_QUOTES);
            $click_attr = !empty($notizia['abilita_ingrandimento'])
                ? " onclick=\"openLightbox(this.src, this.alt)\" style=\"cursor:pointer;\""
                : '';
            $html .= "    <div class=\"news-image\"><img src=\"{$img_src}\" alt=\"{$titolo}\"{$click_attr}></div>\n";

            if (count($fotos) > 1 && !empty($notizia_id)) {
                $gallery_url = 'news/' . rawurlencode((string) $notizia_id) . '/gallery.html';
                $html .= "    <div style=\"text-align:center;margin-top:.5rem;\">";
                $html .= "<a href=\"{$gallery_url}\" class=\"news-link\" style=\"font-size:.9rem;\">📸 Visualizza gallery (" . count($fotos) . " foto)</a>";
                $html .= "</div>\n";
            }
        }

        $html .= "    <div class=\"news-content\">\n";
        $html .= "        <h3>{$titolo}</h3>\n";

        if (!empty($sottotitolo)) {
            $html .= "        <p class=\"news-subtitle\">{$sottotitolo}</p>\n";
        }

        $html .= "        <p class=\"news-text\">{$testo}</p>\n";

        if (!empty($link)) {
            $html .= "        <a href=\"{$link}\" class=\"news-link\">Leggi →</a>\n";
        }

        if (!empty($notizia['mostra_allegato']) && !empty($notizia['allegato'])) {
            $allegato = htmlspecialchars($notizia['allegato'], ENT_QUOTES);
            $nome_allegato = htmlspecialchars(basename($notizia['allegato']));
            $html .= "        <a href=\"{$allegato}\" class=\"news-link\" target=\"_blank\" rel=\"noopener\">📎 {$nome_allegato}</a>\n";
        }

        $html .= "    </div>\n";
        $html .= "</article>\n";
    }

    return $html;
}

function updateIndexHTML(array $notizie): bool {
    $index_file = __DIR__ . DIRECTORY_SEPARATOR . 'index.html';
    if (!file_exists($index_file)) {
        return false;
    }

    $index_content = file_get_contents($index_file);
    $start_marker = '<!-- NOTIZIE GRID 3 COLONNE -->';
    $end_marker = '<!-- FOTO LIGNANO 2026 CARD - LARGER -->';

    $start_pos = strpos($index_content, $start_marker);
    if ($start_pos === false) {
        return false;
    }

    $end_pos = strpos($index_content, $end_marker, $start_pos);
    if ($end_pos === false) {
        return false;
    }

    $before = substr($index_content, 0, $start_pos);
    $after = substr($index_content, $end_pos);
    $news_html = generateNewsHTML($notizie);
    $new_content = $before . $start_marker . "\n" . $news_html . "\n" . $after;

    return file_put_contents($index_file, $new_content) !== false;
}

function createGallery($notizia_id, array $fotos, string $titolo): void {
    if (empty($notizia_id) || empty($fotos)) {
        return;
    }

    $gallery_dir = __DIR__ . DIRECTORY_SEPARATOR . 'news' . DIRECTORY_SEPARATOR . $notizia_id;
    if (!is_dir($gallery_dir)) {
        mkdir($gallery_dir, 0777, true);
    }

    $gallery_file = $gallery_dir . DIRECTORY_SEPARATOR . 'gallery.html';
    $safe_titolo = htmlspecialchars($titolo, ENT_QUOTES);
    $photo_count = count($fotos);

    $html = "<!DOCTYPE html>\n";
    $html .= "<html lang=\"it\">\n";
    $html .= "<head>\n";
    $html .= "    <meta charset=\"UTF-8\">\n";
    $html .= "    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n";
    $html .= "    <title>Galleria - {$safe_titolo}</title>\n";
    $html .= "    <link rel=\"stylesheet\" href=\"../../styles.css\">\n";
    $html .= "    <link rel=\"stylesheet\" href=\"../../gallery.css\">\n";
    $html .= "    <style>.gallery-header{text-align:center;margin-bottom:3rem;padding:2rem;background:white;border-radius:8px;box-shadow:0 2px 10px rgba(0,0,0,.1)}.gallery-header h1{color:var(--primary-color);font-size:2.5rem;margin-bottom:1rem}.back-link{display:inline-block;margin-bottom:2rem;color:var(--primary-color);text-decoration:none;font-weight:600}.photo-counter{background:var(--primary-color);color:white;padding:.5rem 1rem;border-radius:20px;display:inline-block;margin-bottom:1rem}</style>\n";
    $html .= "</head>\n";
    $html .= "<body>\n";
    $html .= "    <div class=\"gallery-container\">\n";
    $html .= "        <a href=\"../../index.html\" class=\"back-link\">← Torna al sito</a>\n";
    $html .= "        <div class=\"gallery-header\">\n";
    $html .= "            <h1>{$safe_titolo}</h1>\n";
    $html .= "            <div class=\"photo-counter\">Foto {$photo_count}</div>\n";
    $html .= "            <p>Galleria fotografica completa dell'evento</p>\n";
    $html .= "        </div>\n";
    $html .= "        <div class=\"gallery-grid\">\n";

    foreach ($fotos as $index => $foto) {
        $num = $index + 1;
        $alt_text = "Foto {$num} - {$titolo}";
        $img_src = htmlspecialchars((string) $foto, ENT_QUOTES);
        $safe_alt = htmlspecialchars($alt_text, ENT_QUOTES);

        $html .= "            <div class=\"gallery-item\">\n";
        $html .= "                <img src=\"{$img_src}\" alt=\"{$safe_alt}\">\n";
        $html .= "                <div class=\"gallery-item-info\">\n";
        $html .= "                    <div class=\"gallery-item-title\">Foto {$num}</div>\n";
        $html .= "                    <p>{$safe_alt}</p>\n";
        $html .= "                </div>\n";
        $html .= "            </div>\n";
    }

    $html .= "        </div>\n";
    $html .= "    </div>\n";
    $html .= "</body>\n";
    $html .= "</html>\n";

    file_put_contents($gallery_file, $html);
}

function saveUploadedCover(array $file, $id): ?string {
    if (($file['error'] ?? UPLOAD_ERR_NO_FILE) !== UPLOAD_ERR_OK) {
        return null;
    }

    $tmp = $file['tmp_name'] ?? '';
    if (!is_uploaded_file($tmp)) {
        return null;
    }

    $allowed = ['jpg', 'jpeg', 'png', 'gif', 'webp'];
    $original = basename($file['name'] ?? '');
    $ext = strtolower(pathinfo($original, PATHINFO_EXTENSION));
    if (!in_array($ext, $allowed, true)) {
        return null;
    }

    $dir = __DIR__ . DIRECTORY_SEPARATOR . 'news' . DIRECTORY_SEPARATOR . $id;
    if (!is_dir($dir)) {
        mkdir($dir, 0777, true);
    }

    $filename = 'cover_' . time() . '_' . bin2hex(random_bytes(3)) . '.' . $ext;
    $target = $dir . DIRECTORY_SEPARATOR . $filename;

    if (!move_uploaded_file($tmp, $target)) {
        return null;
    }

    return 'news/' . $id . '/' . $filename;
}

function uploadAllegato(array $file, $id): ?string {
    if (($file['error'] ?? UPLOAD_ERR_NO_FILE) !== UPLOAD_ERR_OK) {
        return null;
    }

    $tmp = $file['tmp_name'] ?? '';
    if (!is_uploaded_file($tmp)) {
        return null;
    }

    $allowed = ['jpg', 'jpeg', 'png', 'gif', 'pdf'];
    $original = basename($file['name'] ?? '');
    $ext = strtolower(pathinfo($original, PATHINFO_EXTENSION));
    if (!in_array($ext, $allowed, true)) {
        return null;
    }

    $dir = __DIR__ . DIRECTORY_SEPARATOR . 'news' . DIRECTORY_SEPARATOR . $id . DIRECTORY_SEPARATOR . 'allegati';
    if (!is_dir($dir)) {
        mkdir($dir, 0777, true);
    }

    $filename = time() . '_' . preg_replace('/[^A-Za-z0-9._-]/', '_', $original);
    $target = $dir . DIRECTORY_SEPARATOR . $filename;

    if (!move_uploaded_file($tmp, $target)) {
        return null;
    }

    return 'news/' . $id . '/allegati/' . $filename;
}

$notizie = loadNotizie($notizie_file);

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $action = $_POST['action'] ?? '';

    if ($action === 'add' || $action === 'edit') {
        $id = $action === 'edit' ? ($_POST['id'] ?? '') : time();
        $titolo = trim($_POST['titolo'] ?? '');
        $sottotitolo = trim($_POST['sottotitolo'] ?? '');
        $testo = trim($_POST['testo'] ?? '');
        $data = trim($_POST['data'] ?? '');
        $tag = trim($_POST['tag'] ?? '');
        $link = trim($_POST['link'] ?? '');
        $immagine = trim($_POST['immagine'] ?? '');
        $abilita_ingrandimento = isset($_POST['abilita_ingrandimento']);
        $mostra_allegato = isset($_POST['mostra_allegato']);

        if (empty($titolo) || empty($data) || empty($tag) || empty($testo)) {
            $errore = 'Titolo, testo, data e tag sono obbligatori';
        } else {
            if ($action === 'edit') {
                foreach ($notizie as $old) {
                    if (($old['id'] ?? '') == $id) {
                        if (empty($immagine) && !empty($old['immagine'])) {
                            $immagine = $old['immagine'];
                        }
                        break;
                    }
                }
            }

            $new_cover = saveUploadedCover($_FILES['immagine_file'] ?? [], $id);
            if ($new_cover !== null) {
                $immagine = $new_cover;
            }

            $allegato_path = null;
            $uploaded_allegato = uploadAllegato($_FILES['allegato'] ?? [], $id);
            if ($uploaded_allegato !== null) {
                $allegato_path = $uploaded_allegato;
            }

            if ($action === 'add') {
                $notizia = [
                    'id' => $id,
                    'titolo' => $titolo,
                    'sottotitolo' => $sottotitolo,
                    'testo' => $testo,
                    'data' => $data,
                    'tag' => $tag,
                    'link' => $link,
                    'immagine' => $immagine,
                    'fotos' => [],
                    'abilita_ingrandimento' => $abilita_ingrandimento,
                    'mostra_allegato' => $mostra_allegato,
                    'allegato' => $allegato_path ?? '',
                    'data_aggiunta' => date('Y-m-d H:i:s')
                ];
                array_unshift($notizie, $notizia);
                $messaggio = 'Notizia aggiunta con successo!';
            } else {
                foreach ($notizie as &$notizia) {
                    if (($notizia['id'] ?? '') == $id) {
                        $notizia['titolo'] = $titolo;
                        $notizia['sottotitolo'] = $sottotitolo;
                        $notizia['testo'] = $testo;
                        $notizia['data'] = $data;
                        $notizia['tag'] = $tag;
                        $notizia['link'] = $link;
                        $notizia['immagine'] = $immagine;
                        $notizia['abilita_ingrandimento'] = $abilita_ingrandimento;
                        $notizia['mostra_allegato'] = $mostra_allegato;
                        if ($allegato_path !== null) {
                            $notizia['allegato'] = $allegato_path;
                        }
                        $notizia['data_modifica'] = date('Y-m-d H:i:s');
                        break;
                    }
                }
                unset($notizia);
                $messaggio = 'Notizia modificata con successo!';
            }

            if (!saveNotizie($notizie_file, $notizie)) {
                $errore = 'Errore nel salvataggio di notizie.json';
                $messaggio = '';
            } elseif (!updateIndexHTML($notizie)) {
                $errore = 'Notizia salvata, ma non è stato possibile aggiornare la homepage';
                $messaggio = '';
            } else {
                $messaggio = $action === 'add'
                    ? 'Notizia aggiunta con successo!'
                    : 'Notizia modificata con successo!';
            }
        }
    }

    if ($action === 'delete') {
        $id = trim((string) ($_POST['id'] ?? ''));
        $notizie_precedenti = $notizie;
        $notizia_eliminata = null;
        foreach ($notizie as $notizia) {
            if ((string) ($notizia['id'] ?? '') === $id) {
                $notizia_eliminata = $notizia;
                break;
            }
        }

        if ($id === '' || $notizia_eliminata === null) {
            $errore = 'La notizia da eliminare non è stata trovata';
        } else {
            $notizie = array_values(array_filter($notizie, static function ($notizia) use ($id) {
                return (string) ($notizia['id'] ?? '') !== $id;
            }));

            if (!saveNotizie($notizie_file, $notizie)) {
                $notizie = $notizie_precedenti;
                $errore = 'Errore durante l\'eliminazione della notizia';
            } elseif (!updateIndexHTML($notizie)) {
                if (saveNotizie($notizie_file, $notizie_precedenti)) {
                    $notizie = $notizie_precedenti;
                    $errore = 'Eliminazione annullata: non è stato possibile aggiornare la homepage';
                } else {
                    $errore = 'Notizia rimossa dai dati, ma non è stato possibile aggiornare la homepage o ripristinare i dati';
                }
            } elseif (!deleteNewsFiles((string) ($notizia_eliminata['id'] ?? ''))) {
                $errore = 'Notizia eliminata dal sito, ma non è stato possibile rimuovere tutti i file associati';
            } else {
                $messaggio = 'Notizia e file associati eliminati con successo!';
            }
        }
    }

    if ($action === 'upload_foto') {
        $notizia_id = $_POST['notizia_id'] ?? '';
        $fotos_caricate = [];
        $dir = __DIR__ . DIRECTORY_SEPARATOR . 'news' . DIRECTORY_SEPARATOR . $notizia_id;

        if (!is_dir($dir)) {
            mkdir($dir, 0777, true);
        }

        if (isset($_FILES['fotos']) && is_array($_FILES['fotos']['name'])) {
            $count = count($_FILES['fotos']['name']);
            for ($i = 0; $i < $count; $i++) {
                if (($_FILES['fotos']['error'][$i] ?? UPLOAD_ERR_NO_FILE) !== UPLOAD_ERR_OK) {
                    continue;
                }

                $tmp = $_FILES['fotos']['tmp_name'][$i] ?? '';
                if (!is_uploaded_file($tmp) || getimagesize($tmp) === false) {
                    continue;
                }

                $original = basename($_FILES['fotos']['name'][$i] ?? '');
                $ext = strtolower(pathinfo($original, PATHINFO_EXTENSION));
                if (!in_array($ext, ['jpg', 'jpeg', 'png', 'gif', 'webp'], true)) {
                    continue;
                }

                $filename = time() . '_' . $i . '_' . preg_replace('/[^A-Za-z0-9._-]/', '_', $original);
                $target = $dir . DIRECTORY_SEPARATOR . $filename;

                if (move_uploaded_file($tmp, $target)) {
                    $fotos_caricate[] = 'news/' . $notizia_id . '/' . $filename;
                }
            }
        }

        if (!empty($fotos_caricate)) {
            foreach ($notizie as &$notizia) {
                if (($notizia['id'] ?? '') == $notizia_id) {
                    $foto_esistenti = is_array($notizia['fotos'] ?? null) ? $notizia['fotos'] : [];
                    $notizia['fotos'] = array_values(array_unique(array_merge($foto_esistenti, $fotos_caricate)));
                    if (isset($_POST['abilita_ingrandimento'])) {
                        $notizia['abilita_ingrandimento'] = true;
                    }
                    createGallery($notizia_id, $notizia['fotos'], (string) ($notizia['titolo'] ?? 'Galleria'));
                    break;
                }
            }
            unset($notizia);

            if (saveNotizie($notizie_file, $notizie)) {
                if (updateIndexHTML($notizie)) {
                    $messaggio = 'Foto caricate con successo!';
                } else {
                    $errore = 'Foto salvate, ma non è stato possibile aggiornare la homepage';
                }
            } else {
                $errore = 'Errore nel salvataggio delle foto';
            }
        } else {
            $errore = 'Nessuna foto valida caricata';
        }
    }

    if ($action === 'delete_foto') {
        $notizia_id = $_POST['notizia_id'] ?? '';
        $foto_da_cancellare = $_POST['foto_da_cancellare'] ?? '';

        if (!empty($foto_da_cancellare)) {
            $foto_abs = __DIR__ . DIRECTORY_SEPARATOR . str_replace(['/', '\\'], DIRECTORY_SEPARATOR, $foto_da_cancellare);
            if (file_exists($foto_abs)) {
                @unlink($foto_abs);
            }
        }

        foreach ($notizie as &$notizia) {
            if (($notizia['id'] ?? '') == $notizia_id) {
                if (($notizia['immagine'] ?? '') === $foto_da_cancellare) {
                    $notizia['immagine'] = '';
                }
                $fotos = is_array($notizia['fotos'] ?? null) ? $notizia['fotos'] : [];
                $notizia['fotos'] = array_values(array_filter($fotos, static function ($foto) use ($foto_da_cancellare) {
                    return $foto !== $foto_da_cancellare;
                }));
                createGallery($notizia_id, $notizia['fotos'], (string) ($notizia['titolo'] ?? 'Galleria'));
                break;
            }
        }
        unset($notizia);

        if (saveNotizie($notizie_file, $notizie)) {
            if (updateIndexHTML($notizie)) {
                $messaggio = 'Foto eliminata con successo!';
            } else {
                $errore = 'Foto rimossa dai dati, ma non è stato possibile aggiornare la homepage';
            }
        } else {
            $errore = 'Errore durante la cancellazione della foto';
        }
    }
}

$notizie = loadNotizie($notizie_file);

foreach ($notizie as $notizia) {
    $fotos = is_array($notizia['fotos'] ?? null) ? $notizia['fotos'] : [];
    if (count($fotos) > 1) {
        $gallery_file = __DIR__ . DIRECTORY_SEPARATOR . 'news' . DIRECTORY_SEPARATOR . $notizia['id'] . DIRECTORY_SEPARATOR . 'gallery.html';
        if (!file_exists($gallery_file)) {
            createGallery($notizia['id'], $fotos, (string) ($notizia['titolo'] ?? 'Galleria'));
        }
    }
}

$notizie_da_modificare = [];
if (isset($_GET['edit'])) {
    $id = $_GET['edit'];
    foreach ($notizie as $notizia) {
        if (($notizia['id'] ?? '') == $id) {
            $notizie_da_modificare = $notizia;
            break;
        }
    }
}
?>
<!DOCTYPE html>
<html lang="it">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Gestione Notizie - ANB Lombardia</title>
    <link rel="stylesheet" href="styles.css">
    <style>
        .admin-container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 2rem;
        }

        .admin-header {
            background: var(--primary-color);
            color: white;
            padding: 2rem;
            border-radius: 8px;
            margin-bottom: 2rem;
            text-align: center;
        }

        .form-section {
            background: white;
            padding: 2rem;
            border-radius: 8px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
            margin-bottom: 2rem;
        }

        .form-group {
            margin-bottom: 1.5rem;
        }

        .form-group label {
            display: block;
            margin-bottom: 0.5rem;
            font-weight: 600;
            color: var(--primary-color);
        }

        .form-group input,
        .form-group textarea {
            width: 100%;
            padding: 0.8rem;
            border: 2px solid #ddd;
            border-radius: 4px;
            font-size: 1rem;
            transition: border-color 0.3s;
        }

        .form-group input:focus,
        .form-group textarea:focus {
            outline: none;
            border-color: var(--primary-color);
        }

        .form-group textarea {
            min-height: 150px;
            resize: vertical;
        }

        .btn {
            padding: 0.8rem 1.5rem;
            border: none;
            border-radius: 4px;
            font-size: 1rem;
            cursor: pointer;
            transition: all 0.3s;
            text-decoration: none;
            display: inline-block;
            margin-right: 1rem;
        }

        .btn-primary {
            background: var(--primary-color);
            color: white;
        }

        .btn-primary:hover {
            background: #b91c1c;
        }

        .btn-secondary {
            background: #6c757d;
            color: white;
        }

        .btn-secondary:hover {
            background: #5a6268;
        }

        .btn-danger {
            background: #dc3545;
            color: white;
        }

        .btn-danger:hover {
            background: #c82333;
        }

        .btn-success {
            background: #28a745;
            color: white;
        }

        .btn-success:hover {
            background: #218838;
        }

        .news-list {
            display: grid;
            gap: 1.5rem;
            margin-top: 2rem;
        }

        .news-item {
            background: white;
            padding: 1.5rem;
            border-radius: 8px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
            border-left: 4px solid var(--primary-color);
        }

        .news-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 1rem;
        }

        .news-date {
            font-weight: 600;
            color: #666;
        }

        .news-tag {
            background: var(--primary-color);
            color: white;
            padding: 0.3rem 0.8rem;
            border-radius: 20px;
            font-size: 0.9rem;
        }

        .news-title {
            font-size: 1.2rem;
            margin-bottom: 0.5rem;
            color: var(--primary-color);
        }

        .news-actions {
            margin-top: 1rem;
        }

        .alert {
            padding: 1rem;
            border-radius: 4px;
            margin-bottom: 1rem;
        }

        .alert-success {
            background: #d4edda;
            color: #155724;
            border: 1px solid #c3e6cb;
        }

        .alert-error {
            background: #f8d7da;
            color: #721c24;
            border: 1px solid #f5c6cb;
        }

        .back-link {
            display: inline-block;
            margin-bottom: 1rem;
            color: var(--primary-color);
            text-decoration: none;
        }

        .back-link:hover {
            text-decoration: underline;
        }

        .lightbox {
            display: none;
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background-color: rgba(0, 0, 0, 0.9);
            z-index: 1000;
            cursor: pointer;
        }

        .lightbox-content {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            max-width: 90%;
            max-height: 90%;
        }

        .lightbox-content img {
            width: 100%;
            height: auto;
            object-fit: contain;
            border-radius: 8px;
        }

        .lightbox-close {
            position: absolute;
            top: 20px;
            right: 40px;
            color: white;
            font-size: 40px;
            font-weight: bold;
            cursor: pointer;
            transition: color 0.3s;
        }

        .lightbox-close:hover {
            color: #ff6b6b;
        }

        .lightbox-caption {
            position: absolute;
            bottom: 20px;
            left: 50%;
            transform: translateX(-50%);
            color: white;
            text-align: center;
            font-size: 18px;
            background: rgba(0, 0, 0, 0.5);
            padding: 10px 20px;
            border-radius: 4px;
        }

        @media (max-width: 768px) {
            .lightbox-content {
                max-width: 95%;
                max-height: 95%;
            }

            .lightbox-close {
                top: 10px;
                right: 20px;
                font-size: 30px;
            }
        }
    </style>
</head>
<body>
    <div class="admin-container">
        <div class="admin-header">
            <h1>📰 Gestione Notizie</h1>
            <p>Aggiungi, modifica o elimina le notizie della sezione "Ultimissime News"</p>
        </div>

        <?php if ($messaggio): ?>
            <div class="alert alert-success"><?php echo $messaggio; ?></div>
        <?php endif; ?>

        <?php if ($errore): ?>
            <div class="alert alert-error"><?php echo $errore; ?></div>
        <?php endif; ?>

        <a href="index.html" class="back-link">← Torna al sito</a>

        <div class="form-section">
            <h2><?php echo !empty($notizie_da_modificare) ? 'Modifica Notizia' : 'Aggiungi Nuova Notizia'; ?></h2>

            <form method="POST" action="admin_news_final.php" enctype="multipart/form-data">
                <input type="hidden" name="action" value="<?php echo !empty($notizie_da_modificare) ? 'edit' : 'add'; ?>">
                <?php if (!empty($notizie_da_modificare)): ?>
                    <input type="hidden" name="id" value="<?php echo htmlspecialchars((string) $notizie_da_modificare['id']); ?>">
                <?php endif; ?>

                <div class="form-group">
                    <label for="titolo">Titolo *</label>
                    <input type="text" id="titolo" name="titolo" required value="<?php echo htmlspecialchars($notizie_da_modificare['titolo'] ?? ''); ?>">
                </div>

                <div class="form-group">
                    <label for="sottotitolo">Sottotitolo</label>
                    <input type="text" id="sottotitolo" name="sottotitolo" value="<?php echo htmlspecialchars($notizie_da_modificare['sottotitolo'] ?? ''); ?>">
                </div>

                <div class="form-group">
                    <label for="testo">Testo *</label>
                    <textarea id="testo" name="testo" required><?php echo htmlspecialchars($notizie_da_modificare['testo'] ?? ''); ?></textarea>
                </div>

                <div class="form-group">
                    <label for="data">Data *</label>
                    <input type="text" id="data" name="data" required placeholder="Esempio: 11 Maggio 2026" value="<?php echo htmlspecialchars($notizie_da_modificare['data'] ?? ''); ?>">
                </div>

                <div class="form-group">
                    <label for="tag">Tag *</label>
                    <input type="text" id="tag" name="tag" required placeholder="Esempio: 🎖️ Evento" value="<?php echo htmlspecialchars($notizie_da_modificare['tag'] ?? ''); ?>">
                </div>

                <div class="form-group">
                    <label for="link">Link articolo</label>
                    <input type="text" id="link" name="link" value="<?php echo htmlspecialchars($notizie_da_modificare['link'] ?? ''); ?>">
                </div>

                <div class="form-group">
                    <label for="immagine">Carica Immagine Copertina</label>
                    <?php if (!empty($notizie_da_modificare['immagine'])): ?>
                        <div style="margin-bottom: 5px;">
                            <img src="<?php echo htmlspecialchars($notizie_da_modificare['immagine'], ENT_QUOTES); ?>" alt="Immagine di copertina" style="max-width: 100px; cursor: pointer;" onclick="openLightbox(this.src, this.alt)">
                        </div>
                    <?php endif; ?>
                    <input type="file" id="immagine_file" name="immagine_file" accept="image/*">
                    <input type="hidden" name="immagine" value="<?php echo htmlspecialchars($notizie_da_modificare['immagine'] ?? ''); ?>">
                </div>

                <div class="form-group">
                    <label>Allegato (immagine o PDF)</label>
                    <?php if (!empty($notizie_da_modificare['allegato'])): ?>
                        <div style="margin-bottom: 0.5rem;">
                            <a href="<?php echo htmlspecialchars($notizie_da_modificare['allegato']); ?>" target="_blank">
                                📎 <small><?php echo basename($notizie_da_modificare['allegato']); ?></small>
                            </a>
                        </div>
                    <?php endif; ?>
                    <input type="file" name="allegato" accept=".jpg,.jpeg,.png,.gif,.pdf">
                    <small style="color: #666;">Carica un'immagine o PDF da allegare alla notizia</small>
                </div>

                <div class="form-group">
                    <label>
                        <input type="checkbox" name="abilita_ingrandimento" value="1" <?php echo empty($notizie_da_modificare) || !empty($notizie_da_modificare['abilita_ingrandimento']) ? 'checked' : ''; ?>>
                        Abilita ingrandimento foto
                    </label>
                </div>

                <div class="form-group">
                    <label>
                        <input type="checkbox" name="mostra_allegato" value="1" <?php echo !empty($notizie_da_modificare['mostra_allegato']) ? 'checked' : ''; ?>>
                        Mostra link all'allegato nella notizia
                    </label>
                </div>

                <div>
                    <button type="submit" class="btn btn-success"><?php echo !empty($notizie_da_modificare) ? 'Salva Modifiche' : 'Aggiungi Notizia'; ?></button>
                    <?php if (!empty($notizie_da_modificare)): ?>
                        <a href="admin_news_final.php" class="btn btn-secondary">Annulla</a>
                    <?php endif; ?>
                </div>
            </form>

            <?php if (!empty($notizie_da_modificare)): ?>
                <div style="margin-top: 2rem;">
                    <h3>Gestione Foto</h3>
                    <?php
                        $all_fotos = is_array($notizie_da_modificare['fotos'] ?? null) ? $notizie_da_modificare['fotos'] : [];
                        if (!empty($notizie_da_modificare['immagine'])) {
                            array_unshift($all_fotos, $notizie_da_modificare['immagine']);
                            $all_fotos = array_values(array_unique($all_fotos));
                        }
                    ?>

                    <?php if (!empty($all_fotos)): ?>
                        <div style="margin-bottom: 1rem;">
                            <h4>Foto attuali:</h4>
                            <div style="display: flex; flex-wrap: wrap; gap: 1rem; margin-bottom: 1rem;">
                                <?php foreach ($all_fotos as $foto): ?>
                                    <div style="position: relative; display: inline-block;">
                                        <img src="<?php echo htmlspecialchars($foto); ?>" alt="Foto" style="max-width: 100px; max-height: 75px; border-radius: 4px; cursor: pointer;" onclick="openLightbox(this.src, this.alt)">
                                        <br>
                                        <small style="color: #666;"><?php echo basename($foto); ?></small>
                                        <br>
                                        <form method="POST" action="admin_news_final.php" style="display: inline; margin-top: 0.5rem;" onsubmit="return confirm('Sei sicuro di voler cancellare questa foto?');">
                                            <input type="hidden" name="action" value="delete_foto">
                                            <input type="hidden" name="notizia_id" value="<?php echo htmlspecialchars((string) $notizie_da_modificare['id']); ?>">
                                            <input type="hidden" name="foto_da_cancellare" value="<?php echo htmlspecialchars($foto); ?>">
                                            <button type="submit" class="btn btn-danger" style="font-size: 0.8rem; padding: 0.3rem 0.6rem;">🗑️ Cancella</button>
                                        </form>
                                    </div>
                                <?php endforeach; ?>
                            </div>

                            <?php if (count($all_fotos) > 1): ?>
                                <div style="margin-top: 1rem;">
                                    <a href="news/<?php echo rawurlencode((string) $notizie_da_modificare['id']); ?>/gallery.html" class="btn btn-primary" target="_blank">📸 Visualizza Gallery Completa</a>
                                </div>
                            <?php endif; ?>
                        </div>
                    <?php else: ?>
                        <p style="color: #666; margin-bottom: 1rem;">Nessuna foto caricata</p>
                    <?php endif; ?>

                    <form method="POST" action="admin_news_final.php" enctype="multipart/form-data" style="margin-top: 1rem;">
                        <input type="hidden" name="action" value="upload_foto">
                        <input type="hidden" name="notizia_id" value="<?php echo htmlspecialchars((string) $notizie_da_modificare['id']); ?>">
                        <div style="margin-bottom: 1rem;">
                            <input type="file" name="fotos[]" multiple accept="image/*">
                        </div>
                        <div style="margin-bottom: 1rem;">
                            <label>
                                <input type="checkbox" name="abilita_ingrandimento" value="1" <?php echo !empty($notizie_da_modificare['abilita_ingrandimento']) ? 'checked' : ''; ?>>
                                Abilita ingrandimento foto nelle card
                            </label>
                        </div>
                        <button type="submit" class="btn btn-success">📸 Carica Foto</button>
                    </form>
                </div>
            <?php endif; ?>
        </div>

        <div class="form-section">
            <h2>Notizie Esistenti</h2>

            <?php if (empty($notizie)): ?>
                <p>Nessuna notizia trovata.</p>
            <?php else: ?>
                <div class="news-list">
                    <?php foreach ($notizie as $notizia): ?>
                        <div class="news-item">
                            <div class="news-header">
                                <div>
                                    <div class="news-date"><?php echo htmlspecialchars($notizia['data'] ?? ''); ?></div>
                                    <div class="news-tag"><?php echo htmlspecialchars($notizia['tag'] ?? ''); ?></div>
                                </div>
                            </div>
                            <div class="news-title"><?php echo htmlspecialchars($notizia['titolo'] ?? ''); ?></div>
                            <?php if (!empty($notizia['sottotitolo'])): ?>
                                <p style="color: #666; margin-bottom: 0.5rem;"><?php echo htmlspecialchars($notizia['sottotitolo']); ?></p>
                            <?php endif; ?>
                            <p style="margin-bottom: 1rem;"><?php echo nl2br(htmlspecialchars(substr((string) ($notizia['testo'] ?? ''), 0, 200))); ?>...</p>
                            <div class="news-actions">
                                <a href="admin_news_final.php?edit=<?php echo urlencode((string) ($notizia['id'] ?? '')); ?>" class="btn btn-primary">Modifica</a>
                                <form method="POST" action="admin_news_final.php" style="display: inline; margin-left: 1rem;" onsubmit="return confirm('Sei sicuro di voler eliminare questa notizia?');">
                                    <input type="hidden" name="action" value="delete">
                                    <input type="hidden" name="id" value="<?php echo htmlspecialchars((string) ($notizia['id'] ?? '')); ?>">
                                    <button type="submit" class="btn btn-danger">Elimina</button>
                                </form>
                            </div>
                        </div>
                    <?php endforeach; ?>
                </div>
            <?php endif; ?>
        </div>
    </div>

    <div id="lightbox" class="lightbox" onclick="closeLightbox()">
        <span class="lightbox-close">&times;</span>
        <div class="lightbox-content">
            <img id="lightbox-img" src="" alt="">
        </div>
        <div class="lightbox-caption" id="lightbox-caption"></div>
    </div>

    <script>
        function openLightbox(src, alt) {
            const lightbox = document.getElementById('lightbox');
            const lightboxImg = document.getElementById('lightbox-img');
            const caption = document.getElementById('lightbox-caption');

            lightboxImg.src = src;
            lightboxImg.alt = alt || 'Immagine';
            caption.textContent = alt || 'Immagine';
            lightbox.style.display = 'block';
            document.body.style.overflow = 'hidden';
        }

        function closeLightbox() {
            const lightbox = document.getElementById('lightbox');
            lightbox.style.display = 'none';
            document.body.style.overflow = 'auto';
        }

        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') {
                closeLightbox();
            }
        });

        document.querySelector('.lightbox-content').addEventListener('click', function(e) {
            e.stopPropagation();
        });
    </script>
</body>
</html>
