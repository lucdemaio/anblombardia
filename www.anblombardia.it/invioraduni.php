<?php
// HEADER - JSON RESPONSE
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');

// CONFIGURATION
$email_destinatari = array(
    'parifiche@anblombardia.it',
    'raduni@anblombardia.it',
    'fanfare@anblombardia.it',
    'presidenza@anblombardia.it',
    'social@anblombardia.it'
); // Email dove inviare il form compilato
$cartella_upload = 'allegati_raduni/'; // Cartella dove salvare i file
$max_file_size = 5 * 1024 * 1024; // 5MB max

// Crea cartella se non esiste
if (!is_dir($cartella_upload)) {
    mkdir($cartella_upload, 0755, true);
}

// RISPOSTA DEFAULT
$response = array(
    'success' => false,
    'message' => 'Errore sconosciuto',
    'error' => null
);

// FUNZIONI HELPER

// Helper function to send multipart emails with attachments
function send_multipart_mail($to, $subject, $html_body, $from_email, $reply_to_email, $attachment_path = null, $attachment_name = null) {
    $boundary = md5(uniqid(time()));

    // Headers (usa \r\n per standard MIME)
    $headers = "From: $from_email\r\n";
    $headers .= "Reply-To: $reply_to_email\r\n";
    $headers .= "MIME-Version: 1.0\r\n";
    $headers .= "Content-Type: multipart/mixed; boundary=\"$boundary\"\r\n";

    // Parte HTML
    $message = "--" . $boundary . "\r\n";
    $message .= "Content-Type: text/html; charset=UTF-8\r\n";
    $message .= "Content-Transfer-Encoding: 8bit\r\n\r\n";
    $message .= $html_body . "\r\n\r\n";

    if ($attachment_path && !empty($attachment_path) && file_exists($attachment_path)) {
        error_log("send_multipart_mail: Aggiunta allegato. Path: $attachment_path");
        
        if (function_exists('mime_content_type')) {
            $file_type = mime_content_type($attachment_path);
        } else {
            $ext = strtolower(pathinfo($attachment_path, PATHINFO_EXTENSION));
            switch($ext) {
                case 'pdf': $file_type = 'application/pdf'; break;
                case 'jpg': case 'jpeg': $file_type = 'image/jpeg'; break;
                case 'png': $file_type = 'image/png'; break;
                case 'gif': $file_type = 'image/gif'; break;
                default: $file_type = 'application/octet-stream';
            }
        }
        
        $file_content = file_get_contents($attachment_path);
        $file_content = chunk_split(base64_encode($file_content));
        $file_name = $attachment_name ? $attachment_name : basename($attachment_path);

        // Parte Allegato
        $message .= "--" . $boundary . "\r\n";
        $message .= "Content-Type: $file_type; name=\"$file_name\"\r\n";
        $message .= "Content-Transfer-Encoding: base64\r\n";
        $message .= "Content-Disposition: attachment; filename=\"$file_name\"\r\n\r\n";
        $message .= $file_content . "\r\n";
    } else {
        error_log("send_multipart_mail: Nessun allegato incluso.");
    }

    $message .= "--" . $boundary . "--\r\n";

    $mail_sent = mail($to, $subject, $message, $headers);
    error_log("send_multipart_mail: mail() function result for $subject: " . ($mail_sent ? 'SUCCESS' : 'FAILURE'));
    return $mail_sent;
}

try {
    // VALIDA METODO REQUEST
    if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
        throw new Exception('Metodo non consentito');
    }

    // ESTRAI DATI DAL FORM
    $nome = isset($_POST['nome']) ? sanitize_input($_POST['nome']) : '';
    $cognome = isset($_POST['cognome']) ? sanitize_input($_POST['cognome']) : '';
    $email = isset($_POST['email']) ? filter_var($_POST['email'], FILTER_VALIDATE_EMAIL) : false;
    $ruolo = isset($_POST['ruolo']) ? sanitize_input($_POST['ruolo']) : '';
    $sezione = isset($_POST['sezione']) ? sanitize_input($_POST['sezione']) : '';
    $dataEvento = isset($_POST['dataEvento']) ? sanitize_input($_POST['dataEvento']) : '';
    $tipoManifestazione = isset($_POST['tipoManifestazione']) ? sanitize_input($_POST['tipoManifestazione']) : '';
    $descrizione = isset($_POST['descrizione']) ? sanitize_input($_POST['descrizione']) : '';

    // VALIDAZIONE DATI OBBLIGATORI
    $errori = array();
    
    if (empty($nome)) $errori[] = 'Nome è obbligatorio';
    if (empty($cognome)) $errori[] = 'Cognome è obbligatorio';
    if (!$email) $errori[] = 'Email non valida';
    if (empty($ruolo)) $errori[] = 'Ruolo è obbligatorio';
    if (empty($sezione)) $errori[] = 'Sezione è obbligatorio';
    if (empty($dataEvento)) $errori[] = 'Data evento è obbligatorio';
    if (empty($tipoManifestazione)) $errori[] = 'Tipo di manifestazione è obbligatorio';
    if (empty($descrizione)) $errori[] = 'Descrizione è obbligatorio';

    if (!empty($errori)) {
        throw new Exception(implode(', ', $errori));
    }

    // GESTIONE UPLOAD FILE
    $nome_file_allegato = '';
    $percorso_allegato = '';

    if (isset($_FILES['allegato']) && $_FILES['allegato']['size'] > 0) {
        $file = $_FILES['allegato'];
        
        // Validazione file
        if ($file['error'] !== UPLOAD_ERR_OK) {
            throw new Exception('Errore upload file: ' . get_upload_error_message($file['error']));
        }

        if ($file['size'] > $max_file_size) {
            throw new Exception('File troppo grande. Massimo 5MB.');
        }

        // Estensioni consentite
        $estensioni_consentite = array('jpg', 'jpeg', 'png', 'gif', 'pdf', 'doc', 'docx');
        $file_info = pathinfo($file['name']);
        $estensione = strtolower($file_info['extension']);

        if (!in_array($estensione, $estensioni_consentite)) {
            throw new Exception('Tipo di file non consentito. Usa JPG, PNG, PDF, DOC, DOCX.');
        }

        // Genera nome file unico
        $nome_file_allegato = time() . '_' . sanitize_filename($file['name']);
        $percorso_allegato = $cartella_upload . $nome_file_allegato;

        // Sposta file
        if (!move_uploaded_file($file['tmp_name'], $percorso_allegato)) {
            throw new Exception('Errore nel salvataggio del file');
        }
    }

    // PREPARA EMAIL PER L'UTENTE (RICEVUTA)
    $data_invio = date('d/m/Y H:i');
    $numero_ricevuta = date('YmdHis') . mt_rand(1000, 9999);

    $email_utente_html = "
    <html>
    <head>
        <meta charset='UTF-8'>
        <style>
            body { font-family: Arial, sans-serif; color: #333; line-height: 1.6; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: #DC143C; color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0; }
            .content { background: #f9f9f9; padding: 20px; border: 1px solid #ddd; border-radius: 0 0 8px 8px; }
            .dati { background: white; padding: 15px; margin: 15px 0; border-left: 4px solid #DC143C; }
            .dati strong { color: #DC143C; }
            .footer { text-align: center; color: #888; font-size: 12px; margin-top: 20px; }
            .numero { background: #DC143C; color: white; padding: 10px; text-align: center; border-radius: 5px; margin: 15px 0; font-weight: bold; }
        </style>
    </head>
    <body>
        <div class='container'>
            <div class='header'>
                <h2>📋 Ricevuta Invio Raduni</h2>
            </div>
            <div class='content'>
                <p>Caro/a <strong>$nome $cognome</strong>,</p>
                
                <p>Grazie per aver inviato le informazioni del raduno/manifestazione. Abbiamo ricevuto con successo il tuo modulo.</p>
                
                <div class='numero'>Numero Ricevuta: $numero_ricevuta</div>
                
                <h3>Dati inviati:</h3>
                <div class='dati'>
                    <p><strong>Nome:</strong> $nome</p>
                    <p><strong>Cognome:</strong> $cognome</p>
                    <p><strong>Email:</strong> $email</p>
                    <p><strong>Ruolo:</strong> $ruolo</p>
                    <p><strong>Sezione:</strong> $sezione</p>
                    <p><strong>Data Evento:</strong> $dataEvento</p>
                    <p><strong>Tipo di Manifestazione:</strong> $tipoManifestazione</p>
                    <p><strong>File Allegato:</strong> " . (!empty($nome_file_allegato) ? '✓ Presente' : '✗ Nessun file') . "</p>
                </div>
                
                <h3>Descrizione:</h3>
                <div class='dati'>
                    <p>" . nl2br($descrizione) . "</p>
                </div>
                
                <p>I tuoi dati sono stati inviati al nostro team di gestione raduni per la revisione e la conferma.</p>
                
                <p>Se hai domande, contattaci a:</p>
                <p>
                    <strong>Fanfare:</strong> fanfare@anblombardia.it<br>
                    <strong>Raduni:</strong> raduni@anblombardia.it
                </p>
                
                <p>Grazie per la tua partecipazione!<br>
                <strong>A.N.B. Regione Lombardia</strong></p>
                
                <div class='footer'>
                    <p>Inviato il: $data_invio</p>
                    <p>© 2026 Associazione Nazionale Bersaglieri Lombardia</p>
                </div>
            </div>
        </div>
    </body>
    </html>
    ";

    // PREPARA EMAIL PER PARIFICHE@ANBLOMBARDIA.IT
    $email_admin_html = "
    <html>
    <head>
        <meta charset='UTF-8'>
        <style>
            body { font-family: Arial, sans-serif; color: #333; line-height: 1.6; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: #DC143C; color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0; }
            .content { background: #f9f9f9; padding: 20px; border: 1px solid #ddd; border-radius: 0 0 8px 8px; }
            .dati { background: white; padding: 15px; margin: 10px 0; border-left: 4px solid #DC143C; }
            .dati strong { color: #DC143C; }
            .footer { text-align: center; color: #888; font-size: 12px; margin-top: 20px; }
            .numero { background: #DC143C; color: white; padding: 10px; text-align: center; border-radius: 5px; margin: 10px 0; font-weight: bold; }
            table { width: 100%; border-collapse: collapse; margin: 10px 0; }
            table td { padding: 8px; border-bottom: 1px solid #ddd; }
            table strong { color: #DC143C; }
        </style>
    </head>
    <body>
        <div class='container'>
            <div class='header'>
                <h2>📋 Nuovo Invio Raduni/Manifestazione</h2>
            </div>
            <div class='content'>
                <div class='numero'>Ricevuta: $numero_ricevuta | Data: $data_invio</div>
                
                <h3>Dati Mittente:</h3>
                <table>
                    <tr><td><strong>Nome:</strong></td><td>$nome</td></tr>
                    <tr><td><strong>Cognome:</strong></td><td>$cognome</td></tr>
                    <tr><td><strong>Email:</strong></td><td>$email</td></tr>
                    <tr><td><strong>Ruolo:</strong></td><td>$ruolo</td></tr>
                    <tr><td><strong>Sezione:</strong></td><td>$sezione</td></tr>
                </table>
                
                <h3>Dettagli Evento:</h3>
                <table>
                    <tr><td><strong>Data Evento:</strong></td><td>$dataEvento</td></tr>
                    <tr><td><strong>Tipo Manifestazione:</strong></td><td>$tipoManifestazione</td></tr>
                    <tr><td><strong>File Allegato:</strong></td><td>" . (!empty($nome_file_allegato) ? '✓ ' . $nome_file_allegato : '✗ Nessuno') . "</td></tr>
                </table>
                
                <h3>Descrizione Evento:</h3>
                <div class='dati'>
                    " . nl2br($descrizione) . "
                </div>
                
                <p style='margin-top: 20px; padding-top: 20px; border-top: 1px solid #ddd;'>
                    <strong>⚠️ Azione richiesta:</strong> Revisionare i dati e contattare il mittente per confermazione se necessario.
                </p>
                
                <div class='footer'>
                    <p>Email automatica - Non rispondere a questa email</p>
                </div>
            </div>
        </div>
    </body>
    </html>
    ";

    // INVIA EMAIL ALL'UTENTE
    $subject_utente = "Ricevuta Invio Raduni - Ricevuta #" . $numero_ricevuta;
    if (!send_multipart_mail($email, $subject_utente, $email_utente_html, 'noreply@anblombardia.it', $email)) {
        error_log("Errore invio email a: $email");
    }

    // INVIA EMAIL A TUTTI I DESTINATARI (parifiche, raduni, fanfare, presidenza)
    $subject_admin = "Nuovo Invio Raduni - " . $nome . " " . $cognome . " - " . $dataEvento; // Subject for admin email
    foreach ($email_destinatari as $email_destinatario) {
        if (!send_multipart_mail($email_destinatario, $subject_admin, $email_admin_html, 'noreply@anblombardia.it', $email, $percorso_allegato, $nome_file_allegato)) {
            error_log("Errore invio email a: $email_destinatario");
        }
    }

    // SUCCESSO
    $response['success'] = true;
    $response['message'] = 'Modulo inviato con successo! Riceverai una ricevuta per email.';
    $response['numero_ricevuta'] = $numero_ricevuta;

} catch (Exception $e) {
    $response['success'] = false;
    $response['message'] = 'Errore: ' . $e->getMessage();
    $response['error'] = $e->getMessage();
    error_log("Errore form raduni: " . $e->getMessage());
}

// INVIA RISPOSTA JSON
echo json_encode($response, JSON_UNESCAPED_UNICODE);
exit;

function sanitize_input($input) {
    $input = trim($input);
    $input = stripslashes($input);
    $input = htmlspecialchars($input);
    return $input;
}

function sanitize_filename($filename) {
    $filename = preg_replace('/[^a-zA-Z0-9._-]/', '_', $filename);
    return $filename;
}

function get_upload_error_message($error_code) {
    $errors = array(
        UPLOAD_ERR_OK => 'OK',
        UPLOAD_ERR_INI_SIZE => 'File troppo grande (limite server)',
        UPLOAD_ERR_FORM_SIZE => 'File troppo grande (limite form)',
        UPLOAD_ERR_PARTIAL => 'File non caricato completamente',
        UPLOAD_ERR_NO_FILE => 'Nessun file caricato',
        UPLOAD_ERR_NO_TMP_DIR => 'Cartella temporanea non trovata',
        UPLOAD_ERR_CANT_WRITE => 'Errore scrittura file',
        UPLOAD_ERR_EXTENSION => 'Estensione file non consentita dal server'
    );
    
    return isset($errors[$error_code]) ? $errors[$error_code] : 'Errore sconosciuto';
}
?>
