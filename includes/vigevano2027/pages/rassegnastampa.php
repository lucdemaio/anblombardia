<?php
$file = __DIR__ . '/notizie.json';
$uploadDir = __DIR__ . '/uploads/rassegnastampa';
$uploadWebPath = 'uploads/rassegnastampa';

function loadNotizie(string $filePath): array {
    if (!file_exists($filePath)) {
        return [];
    }

    $raw = file_get_contents($filePath);
    if ($raw === false) {
        return [];
    }

    // Handle UTF-8 BOM if present (common when files are saved from some editors/tools).
    if (strncmp($raw, "\xEF\xBB\xBF", 3) === 0) {
        $raw = substr($raw, 3);
    }

    $parsed = json_decode($raw, true);
    return is_array($parsed) ? $parsed : [];
}

function saveNotizie(string $filePath, array $notizie): bool {
    $json = json_encode($notizie, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE);
    if ($json === false) {
        return false;
    }

    return file_put_contents($filePath, $json, LOCK_EX) !== false;
}

function normalizeToEuropeanDate(string $value): ?string {
    $value = trim($value);
    if ($value === '') {
        return null;
    }

    $formats = ['d/m/Y', 'd-m-Y', 'Y-m-d'];
    foreach ($formats as $format) {
        $date = DateTime::createFromFormat($format, $value);
        $errors = DateTime::getLastErrors();
        $hasNoParsingErrors = !is_array($errors)
            || ($errors['warning_count'] === 0 && $errors['error_count'] === 0);
        if (
            $date instanceof DateTime
            && $hasNoParsingErrors
            && $date->format($format) === $value
        ) {
            return $date->format('d/m/Y');
        }
    }

    return null;
}

function formatDateForInput(string $value): string {
    $value = trim($value);
    if ($value === '') {
        return '';
    }

    $formats = ['Y-m-d', 'd/m/Y'];
    foreach ($formats as $format) {
        $date = DateTime::createFromFormat($format, $value);
        $errors = DateTime::getLastErrors();
        $hasNoParsingErrors = !is_array($errors)
            || ($errors['warning_count'] === 0 && $errors['error_count'] === 0);
        if (
            $date instanceof DateTime
            && $hasNoParsingErrors
            && $date->format($format) === $value
        ) {
            return $date->format('Y-m-d');
        }
    }

    return '';
}

function ensureUploadDir(string $directory): bool {
    if (is_dir($directory)) {
        return true;
    }

    return mkdir($directory, 0755, true);
}

function deleteStoredImages(array $images, string $baseDir): void {
    foreach ($images as $imagePath) {
        if (!is_string($imagePath) || $imagePath === '') {
            continue;
        }

        $normalized = str_replace('\\', '/', $imagePath);
        if (strpos($normalized, 'uploads/rassegnastampa/') !== 0) {
            continue;
        }

        $fileName = basename($normalized);
        $fullPath = rtrim($baseDir, '/\\') . DIRECTORY_SEPARATOR . $fileName;

        if (is_file($fullPath)) {
            @unlink($fullPath);
        }
    }
}

function uploadImages(array $imagesInput, string $directory, string $webPath): array {
    $result = [
        'paths' => [],
        'error' => null
    ];

    if (!isset($imagesInput['name']) || !is_array($imagesInput['name'])) {
        return $result;
    }

    $allowedExt = ['jpg', 'jpeg', 'png', 'gif', 'webp'];

    foreach ($imagesInput['name'] as $i => $name) {
        $errorCode = $imagesInput['error'][$i] ?? UPLOAD_ERR_NO_FILE;
        if ($errorCode === UPLOAD_ERR_NO_FILE) {
            continue;
        }

        if ($errorCode !== UPLOAD_ERR_OK) {
            $result['error'] = 'upload_failed';
            return $result;
        }

        $tmpName = $imagesInput['tmp_name'][$i] ?? '';
        if (!is_string($tmpName) || !is_uploaded_file($tmpName)) {
            $result['error'] = 'upload_failed';
            return $result;
        }

        $ext = strtolower(pathinfo((string) $name, PATHINFO_EXTENSION));
        if (!in_array($ext, $allowedExt, true)) {
            $result['error'] = 'invalid_image';
            return $result;
        }

        $newName = date('YmdHis') . '_' . bin2hex(random_bytes(5)) . '.' . $ext;
        $targetPath = rtrim($directory, '/\\') . DIRECTORY_SEPARATOR . $newName;

        if (!move_uploaded_file($tmpName, $targetPath)) {
            $result['error'] = 'upload_failed';
            return $result;
        }

        $result['paths'][] = rtrim($webPath, '/\\') . '/' . $newName;
    }

    return $result;
}

$notizie = loadNotizie($file);

// Sort news by date descending (most recent first)
usort($notizie, function ($a, $b) {
    $dateA = $a['data'] ?? '';
    $dateB = $b['data'] ?? '';
    
    // Convert European format (d/m/Y) to comparable format (Y-m-d)
    $dateAObj = DateTime::createFromFormat('d/m/Y', $dateA);
    $dateBObj = DateTime::createFromFormat('d/m/Y', $dateB);
    
    if (!($dateAObj instanceof DateTime)) {
        $dateAObj = DateTime::createFromFormat('Y-m-d', $dateA);
    }
    if (!($dateBObj instanceof DateTime)) {
        $dateBObj = DateTime::createFromFormat('Y-m-d', $dateB);
    }
    
    if (!($dateAObj instanceof DateTime) || !($dateBObj instanceof DateTime)) {
        return 0;
    }
    
    // Descending order (most recent first)
    return $dateBObj <=> $dateAObj;
});

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $action = $_POST['action'] ?? 'create';

    if ($action === 'delete_image') {
        $indexRaw = $_POST['index'] ?? '';
        $imageIndexRaw = $_POST['image_index'] ?? '';

        if (!ctype_digit((string) $indexRaw) || !ctype_digit((string) $imageIndexRaw)) {
            header('Location: rassegnastampa.php?error=invalid_image_index');
            exit;
        }

        $index = (int) $indexRaw;
        $imageIndex = (int) $imageIndexRaw;

        if (!array_key_exists($index, $notizie)) {
            header('Location: rassegnastampa.php?error=invalid_index');
            exit;
        }

        $existingImages = $notizie[$index]['immagini'] ?? [];
        if (!is_array($existingImages) || !array_key_exists($imageIndex, $existingImages)) {
            header('Location: rassegnastampa.php?error=invalid_image_index');
            exit;
        }

        deleteStoredImages([$existingImages[$imageIndex]], $uploadDir);
        unset($existingImages[$imageIndex]);
        $existingImages = array_values($existingImages);

        if (count($existingImages) > 0) {
            $notizie[$index]['immagini'] = $existingImages;
        } else {
            unset($notizie[$index]['immagini']);
        }

        if (!saveNotizie($file, $notizie)) {
            header('Location: rassegnastampa.php?error=write_failed');
            exit;
        }

        header('Location: rassegnastampa.php?saved=image_deleted&t=' . time());
        exit;
    }

    if ($action === 'delete') {
        $indexRaw = $_POST['index'] ?? '';
        if (!ctype_digit((string) $indexRaw)) {
            header('Location: rassegnastampa.php?error=invalid_index');
            exit;
        }

        $index = (int) $indexRaw;
        if (!array_key_exists($index, $notizie)) {
            header('Location: rassegnastampa.php?error=invalid_index');
            exit;
        }

        $existingImages = $notizie[$index]['immagini'] ?? [];
        if (is_array($existingImages)) {
            deleteStoredImages($existingImages, $uploadDir);
        }

        array_splice($notizie, $index, 1);

        if (!saveNotizie($file, $notizie)) {
            header('Location: rassegnastampa.php?error=write_failed');
            exit;
        }

        header('Location: rassegnastampa.php?saved=deleted&t=' . time());
        exit;
    }

    $titolo = trim($_POST['titolo'] ?? '');
    $data = trim($_POST['data'] ?? '');
    $contenuto = trim($_POST['contenuto'] ?? '');
    $link = trim($_POST['link'] ?? '');

    if ($titolo === '' || $data === '' || $contenuto === '') {
        header('Location: rassegnastampa.php?error=missing_fields');
        exit;
    }

    $dataEuropea = normalizeToEuropeanDate($data);
    if ($dataEuropea === null) {
        header('Location: rassegnastampa.php?error=invalid_date');
        exit;
    }

    if (!ensureUploadDir($uploadDir)) {
        header('Location: rassegnastampa.php?error=upload_dir_failed');
        exit;
    }

    $uploadResult = uploadImages($_FILES['immagini'] ?? [], $uploadDir, $uploadWebPath);
    if ($uploadResult['error'] !== null) {
        header('Location: rassegnastampa.php?error=' . $uploadResult['error']);
        exit;
    }

    $newImages = $uploadResult['paths'];

    $notizia = [
        'titolo' => $titolo,
        'data' => $dataEuropea,
        'contenuto' => $contenuto,
        'link' => $link
    ];

    if ($action === 'update') {
        $indexRaw = $_POST['index'] ?? '';
        if (!ctype_digit((string) $indexRaw)) {
            header('Location: rassegnastampa.php?error=invalid_index');
            exit;
        }

        $index = (int) $indexRaw;
        if (!array_key_exists($index, $notizie)) {
            header('Location: rassegnastampa.php?error=invalid_index');
            exit;
        }

        $existingImages = $notizie[$index]['immagini'] ?? [];
        if (!is_array($existingImages)) {
            $existingImages = [];
        }

        $replaceImages = isset($_POST['replace_images']) && $_POST['replace_images'] === '1';
        if ($replaceImages) {
            deleteStoredImages($existingImages, $uploadDir);
            $existingImages = [];
        }

        $allImages = array_values(array_unique(array_merge($existingImages, $newImages)));
        if (count($allImages) > 0) {
            $notizia['immagini'] = $allImages;
        }

        $notizie[$index] = $notizia;

        if (!saveNotizie($file, $notizie)) {
            header('Location: rassegnastampa.php?error=write_failed');
            exit;
        }

        header('Location: rassegnastampa.php?saved=updated&t=' . time());
        exit;
    }

    if (count($newImages) > 0) {
        $notizia['immagini'] = $newImages;
    }

    $notizie[] = $notizia;

    if (!saveNotizie($file, $notizie)) {
        header('Location: rassegnastampa.php?error=write_failed');
        exit;
    }

    header('Location: rassegnastampa.html?saved=1&t=' . time());
    exit;
}
?>
<!doctype html>
<html lang="it">
<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Gestione Rassegna Stampa - Raduno Nazionale Bersaglieri 2027</title>
    <link rel="stylesheet" href="../css/styles.css" />
    <style>
        .admin-wrap {
            padding: 8rem 0 4rem;
        }

        .admin-card {
            background: white;
            padding: 2rem;
            border-radius: 15px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
            margin-bottom: 2rem;
        }

        .notice {
            padding: 0.8rem 1rem;
            border-radius: 8px;
            margin-bottom: 1rem;
            display: none;
        }

        .notice.error {
            display: block;
            background: #ffe9e9;
            color: #9f2020;
            border: 1px solid #f2bcbc;
        }

        .notice.success {
            display: block;
            background: #e8f8ec;
            color: #19653a;
            border: 1px solid #b8e6c5;
        }

        form {
            background: rgba(0, 0, 0, 0.02);
            padding: 1.25rem;
            border-radius: 10px;
        }

        .edit-list {
            margin-top: 1rem;
        }

        .edit-item {
            background: rgba(0, 0, 0, 0.03);
            padding: 1.25rem;
            border-radius: 8px;
            margin-bottom: 1rem;
        }

        .edit-item h3 {
            margin-top: 0;
            margin-bottom: 1rem;
        }

        .thumbs {
            display: flex;
            flex-wrap: wrap;
            gap: 0.5rem;
            margin-bottom: 0.75rem;
        }

        .thumb-item {
            display: flex;
            flex-direction: column;
            gap: 0.4rem;
            align-items: flex-start;
        }

        .thumbs img {
            width: 120px;
            height: 90px;
            object-fit: cover;
            border-radius: 6px;
            border: 1px solid #ddd;
        }

        .thumb-delete-form {
            background: transparent;
            padding: 0;
            margin: 0;
            border-radius: 0;
        }

        .thumb-delete-btn {
            width: auto;
            margin: 0;
            padding: 0.4rem 0.6rem;
            font-size: 0.8rem;
            background: #b82323;
            color: #fff;
            border: none;
            border-radius: 6px;
        }

        .delete-btn {
            background: #b82323;
            color: #fff;
            border: none;
        }

        .replace-row {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            margin: 0.5rem 0 1rem;
        }

        .replace-row input {
            width: auto;
            margin: 0;
        }

        .replace-row label {
            margin: 0;
            font-weight: 400;
        }

        .section-label {
            color: var(--primary-color);
            font-size: 1.1rem;
            margin-bottom: 0.75rem;
        }

        label {
            display: block;
            margin-top: 0.5rem;
            font-weight: 600;
            color: var(--dark-bg);
        }

        input,
        textarea,
        button {
            width: 100%;
            margin-bottom: 1rem;
            padding: 0.65rem;
            font-size: 1rem;
            box-sizing: border-box;
        }

        input,
        textarea {
            border: 2px solid rgba(0, 0, 0, 0.1);
            border-radius: 8px;
            font-family: inherit;
        }

        textarea {
            white-space: pre-wrap;
            word-wrap: break-word;
            overflow-wrap: break-word;
        }

        input:focus,
        textarea:focus {
            outline: none;
            border-color: var(--primary-color);
            box-shadow: 0 0 15px rgba(196, 91, 62, 0.2);
        }

        button {
            cursor: pointer;
            border: none;
            border-radius: 8px;
            background: linear-gradient(135deg, var(--primary-color), #ff6b6b);
            color: white;
            font-weight: 600;
        }

        button:hover {
            transform: translateY(-1px);
        }

        .form-actions {
            margin-top: 1rem;
        }

        @media (max-width: 768px) {
            .admin-wrap {
                padding: 7rem 0 3rem;
            }

            .admin-card {
                padding: 1.25rem;
            }
        }
    </style>
</head>
<body>
    <nav class="navbar">
        <div class="nav-container">
            <a href="../index.html" class="nav-logo" style="text-decoration: none">
                <img src="../logo/Logo Orizzontale_page-0001.jpg" alt="Bersaglieri 2027" style="height: 80px" />
            </a>
            <button class="mobile-menu-toggle" id="mobileMenuBtn" aria-label="Toggle menu" aria-expanded="false">☰</button>
            <ul class="nav-menu" id="navMenu">
                <li><a href="../index.html">Home</a></li>
                <li><a href="about.html">Chi Siamo</a></li>
                <li><a href="program.html">Programma</a></li>
                <li><a href="raduni-storici.html">Raduni Storici</a></li>
                <li><a href="fanfare.html">Fanfare</a></li>
                <li><a href="gallery.html">Galleria</a></li>
                <li><a href="itinerari.html">Itinerari e punti di interesse</a></li>
                <li><a href="rassegnastampa.html">Rassegna Stampa</a></li>
                <li><a href="contact.html">Contatti</a></li>
            </ul>
        </div>
    </nav>

    <section class="about admin-wrap">
        <div class="container">
            <div class="section-header">
                <h2>Gestione Rassegna Stampa</h2>
                <div class="divider"></div>
                <p>Inserisci, aggiorna o elimina le notizie pubblicate.</p>
            </div>

            <div id="status" class="notice"></div>

            <div class="admin-card">
                <h3 class="section-label">Inserisci Nuova Notizia</h3>
                <form action="rassegnastampa.php" method="POST" enctype="multipart/form-data">
                    <input type="hidden" name="action" value="create" />
                    <input type="hidden" name="MAX_FILE_SIZE" value="8388608" />

                    <label for="titolo">Titolo:</label>
                    <input id="titolo" type="text" name="titolo" required />

                    <label for="data">Data:</label>
                    <input id="data" type="date" name="data" required />

                    <label for="contenuto">Contenuto:</label>
                    <textarea id="contenuto" name="contenuto" rows="6" required></textarea>

                    <label for="link">Link (opzionale):</label>
                    <input id="link" type="url" name="link" />

                    <label for="immagini">Immagini (una o piu):</label>
                    <input id="immagini" type="file" name="immagini[]" accept="image/*" multiple />

                    <div class="form-actions">
                        <button type="submit">Salva Notizia</button>
                    </div>
                </form>
            </div>

            <div class="admin-card edit-list">
                <h3 class="section-label">Modifica Notizie Esistenti</h3>

                <?php if (count($notizie) === 0): ?>
                    <p>Nessuna notizia disponibile da modificare.</p>
                <?php else: ?>
                    <?php foreach ($notizie as $index => $notizia): ?>
                        <div class="edit-item">
                            <h3>Notizia #<?php echo $index + 1; ?></h3>

                            <?php $images = $notizia['immagini'] ?? []; ?>
                            <?php if (is_array($images) && count($images) > 0): ?>
                                <div class="thumbs">
                                    <?php foreach ($images as $imageIndex => $image): ?>
                                        <div class="thumb-item">
                                            <img src="<?php echo htmlspecialchars($image, ENT_QUOTES, 'UTF-8'); ?>" alt="Immagine notizia" />
                                            <form
                                                action="rassegnastampa.php"
                                                method="POST"
                                                class="thumb-delete-form"
                                                onsubmit="return confirm('Eliminare questa foto/file?');"
                                            >
                                                <input type="hidden" name="action" value="delete_image" />
                                                <input type="hidden" name="index" value="<?php echo $index; ?>" />
                                                <input type="hidden" name="image_index" value="<?php echo $imageIndex; ?>" />
                                                <button type="submit" class="thumb-delete-btn">Elimina foto/file</button>
                                            </form>
                                        </div>
                                    <?php endforeach; ?>
                                </div>
                            <?php endif; ?>

                            <form action="rassegnastampa.php" method="POST" enctype="multipart/form-data">
                                <input type="hidden" name="action" value="update" />
                                <input type="hidden" name="index" value="<?php echo $index; ?>" />
                                <input type="hidden" name="MAX_FILE_SIZE" value="8388608" />

                                <label for="titolo-<?php echo $index; ?>">Titolo:</label>
                                <input
                                    id="titolo-<?php echo $index; ?>"
                                    type="text"
                                    name="titolo"
                                    value="<?php echo htmlspecialchars($notizia['titolo'] ?? '', ENT_QUOTES, 'UTF-8'); ?>"
                                    required
                                />

                                <label for="data-<?php echo $index; ?>">Data:</label>
                                <input
                                    id="data-<?php echo $index; ?>"
                                    type="date"
                                    name="data"
                                    value="<?php echo htmlspecialchars(formatDateForInput((string) ($notizia['data'] ?? '')), ENT_QUOTES, 'UTF-8'); ?>"
                                    required
                                />

                                <label for="contenuto-<?php echo $index; ?>">Contenuto:</label>
                                <textarea
                                    id="contenuto-<?php echo $index; ?>"
                                    name="contenuto"
                                    rows="6"
                                    required
                                ><?php echo htmlspecialchars($notizia['contenuto'] ?? '', ENT_QUOTES, 'UTF-8'); ?></textarea>

                                <label for="link-<?php echo $index; ?>">Link (opzionale):</label>
                                <input
                                    id="link-<?php echo $index; ?>"
                                    type="url"
                                    name="link"
                                    value="<?php echo htmlspecialchars($notizia['link'] ?? '', ENT_QUOTES, 'UTF-8'); ?>"
                                />

                                <label for="immagini-<?php echo $index; ?>">Aggiungi immagini:</label>
                                <input
                                    id="immagini-<?php echo $index; ?>"
                                    type="file"
                                    name="immagini[]"
                                    accept="image/*"
                                    multiple
                                />

                                <div class="replace-row">
                                    <input id="replace-<?php echo $index; ?>" type="checkbox" name="replace_images" value="1" />
                                    <label for="replace-<?php echo $index; ?>">Sostituisci immagini esistenti</label>
                                </div>

                                <div class="form-actions">
                                    <button type="submit">Aggiorna Notizia</button>
                                </div>
                            </form>

                            <form action="rassegnastampa.php" method="POST" onsubmit="return confirm('Eliminare questa notizia?');" style="margin-top: 0.75rem;">
                                <input type="hidden" name="action" value="delete" />
                                <input type="hidden" name="index" value="<?php echo $index; ?>" />
                                <button type="submit" class="delete-btn">Elimina Notizia</button>
                            </form>
                        </div>
                    <?php endforeach; ?>
                <?php endif; ?>
            </div>
        </div>
    </section>

    <footer class="footer">
        <div class="footer-content">
            <div class="footer-section">
                <h4>Raduno Nazionale Bersaglieri 2027</h4>
                <p>Vigevano - Maggio 2027</p>
            </div>
            <div class="footer-section">
                <h4>Link Utili</h4>
                <ul>
                    <li><a href="about.html">Chi Siamo</a></li>
                    <li><a href="program.html">Programma</a></li>
                    <li><a href="fanfare.html">Fanfare</a></li>
                    <li><a href="gallery.html">Galleria</a></li>
                    <li><a href="contact.html">Contatti</a></li>
                    <li>
                        <a 
                            href="https://www.facebook.com/profile.php?id=61591016851486" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            class="facebook-link"
                            aria-label="Seguici su Facebook"
                        >
                            <svg class="facebook-icon" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                            </svg>
                        </a>
                    </li>
                </ul>
            </div>
            <div class="footer-section">
                <h4>Contatti</h4>
                <p>
                    Email:
                    <a href="mailto:info@radunobersaglieri2027.com" style="color: var(--primary-color); text-decoration: none;">
                        info@radunobersaglieri2027.com
                    </a>
                </p>
            </div>
        </div>
        <div class="footer-bottom">
            <p>&copy; 2026 Raduno Nazionale Bersaglieri 2027. Tutti i diritti riservati.</p>
        </div>
    </footer>

    <script>
        const statusNode = document.getElementById('status');
        const params = new URLSearchParams(window.location.search);
        const error = params.get('error');
        const saved = params.get('saved');

        if (saved === 'updated') {
            statusNode.className = 'notice success';
            statusNode.textContent = 'Notizia aggiornata correttamente.';
        } else if (saved === 'image_deleted') {
            statusNode.className = 'notice success';
            statusNode.textContent = 'Foto/file eliminato correttamente.';
        } else if (saved === 'deleted') {
            statusNode.className = 'notice success';
            statusNode.textContent = 'Notizia eliminata correttamente.';
        } else if (error === 'missing_fields') {
            statusNode.className = 'notice error';
            statusNode.textContent = 'Compila tutti i campi obbligatori.';
        } else if (error === 'write_failed') {
            statusNode.className = 'notice error';
            statusNode.textContent = 'Errore nel salvataggio del file notizie.json.';
        } else if (error === 'invalid_index') {
            statusNode.className = 'notice error';
            statusNode.textContent = 'Indice notizia non valido.';
        } else if (error === 'invalid_image_index') {
            statusNode.className = 'notice error';
            statusNode.textContent = 'Indice immagine/file non valido.';
        } else if (error === 'invalid_image') {
            statusNode.className = 'notice error';
            statusNode.textContent = 'Formato immagine non valido. Usa JPG, JPEG, PNG, GIF o WEBP.';
        } else if (error === 'upload_failed') {
            statusNode.className = 'notice error';
            statusNode.textContent = 'Upload immagini non riuscito.';
        } else if (error === 'upload_dir_failed') {
            statusNode.className = 'notice error';
            statusNode.textContent = 'Impossibile creare la cartella upload immagini.';
        } else if (error === 'invalid_date') {
            statusNode.className = 'notice error';
            statusNode.textContent = 'Formato data non valido. Usa una data valida.';
        }
    </script>
    <script src="../js/script.js"></script>
</body>
</html>
