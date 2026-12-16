# Sistema di Gestione Notizie ANB Lombardia

## Descrizione
Questo sistema permette di gestire le notizie della sezione "ULTIMISSIME NOTIZIE" del sito ANB Lombardia, con supporto per multiple foto per ogni notizia.

## File del Sistema

### File principali:
- **`admin_news.php`** - Pagina di amministrazione per gestire notizie
- **`login.php`** - Login per l'area amministrativa
- **`notizie.json`** - Database JSON con tutte le notizie
- **`generate_news_html.php`** - Script che genera l'HTML per index.html

### File di utilità:
- **`import_existing_news.php`** - Importa le notizie già presenti nel sito
- **`update_news_structure.php`** - Aggiorna la struttura delle notizie esistenti
- **`create_gallery.php`** - Crea le gallery HTML per le notizie con multiple foto
- **`gallery.css`** - Stili CSS per le gallery

## Configurazione

### Accesso Amministrazione
- Username: `admin`
- Password: `admin123`

## Istruzioni per l'Uso

### 1. Importazione delle notizie esistenti
Esegui questo script per importare le notizie già presenti nel tuo sito:
```php
import_existing_news.php
```

### 2. Aggiornamento della struttura
Se hai già notizie nel sistema, esegui questo script per aggiungere il supporto alle foto multiple:
```php
update_news_structure.php
```

### 3. Generazione HTML
Dopo aver aggiunto o modificato le notizie, esegui questo script per aggiornare index.html:
```php
generate_news_html.php
```

### 4. Gestione delle notizie

#### Aggiungi una nuova notizia:
1. Accedi all'area admin: `login.php`
2. Vai su `admin_news.php`
3. Compila il form con:
   - Titolo (obbligatorio)
   - Sottotitolo
   - Testo (obbligatorio)
   - Data (obbligatorio)
   - Tag (obbligatorio, con emoji es: 🎖️ Evento)
   - Link articolo (opzionale)
4. Salva la notizia
5. Carica le foto cliccando su "Carica Fotos"
6. Esegui `generate_news_html.php` per aggiornare il sito

#### Modifica una notizia esistente:
1. Nella pagina admin, clicca su "Modifica" accanto alla notizia
2. Modifica i campi necessari
3. Salva le modifiche
4. Aggiungi o elimina foto se necessario
5. Esegui `generate_news_html.php`

#### Elimina una notizia:
1. Nella pagina admin, clicca su "Elimina" accanto alla notizia
2. Conferma l'eliminazione
3. Esegui `generate_news_html.php`

## Struttura Dati

Ogni notizia contiene:
```json
{
    "id": "ID univoco timestamp",
    "titolo": "Titolo della notizia",
    "sottotitolo": "Sottotitolo opzionale",
    "testo": "Testo completo della notizia",
    "data": "Data dell'evento",
    "tag": "Tag con emoji",
    "link": "URL all'articolo completo",
    "immagine": "URL immagine principale (deprecated, usare fotos)",
    "fotos": [
        "url/foto1.jpg",
        "url/foto2.jpg",
        "url/foto3.jpg"
    ],
    "gallery_url": "news/id/gallery.php",
    "data_aggiunta": "Data di creazione",
    "data_modifica": "Data ultima modifica"
}
```

## Gallery di Foto

- Quando una notizia ha più di una foto, verrà mostrata solo la prima foto nella lista principale
- Verrà aggiunto un link "📸 Visualizza gallery (X foto)" per vedere tutte le foto
- Ogni cartella `news/{id}/` conterrà una gallery.php che mostra tutte le foto
- Le gallery hanno un design responsive e moderno

## Note Importanti

1. Le foto vengono caricate nella cartella `news/{id}/` dove {id} è l'ID della notizia
2. Le foto devono avere estensioni consentite: jpg, jpeg, png, gif
3. Non c'è un limite al numero di notizie che possono essere visualizzate
4. Le notizie vengono ordinate dalla più recente alla più vecchia
5. Per visualizzare le modifiche sul sito, esegui sempre `generate_news_html.php` dopo aver modificato le notizie