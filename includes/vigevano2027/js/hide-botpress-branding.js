/**
 * Script per nascondere il link "by Botpress" dal widget
 * Usa diverse strategie: CSS, JavaScript, e overlay
 */

(function() {
  'use strict';

  function hideLink() {
    // 1. Nascondi i link nel DOM principale
    document.querySelectorAll('a[href*="botpress.com"]').forEach(link => {
      link.style.setProperty('display', 'none', 'important');
      if (link.parentElement) {
        link.parentElement.style.setProperty('display', 'none', 'important');
      }
    });

    // 2. Prova a accedere agli iframe e nascondi il link
    document.querySelectorAll('iframe').forEach(iframe => {
      try {
        const doc = iframe.contentDocument || iframe.contentWindow.document;
        if (doc && doc.head) {
          if (!doc.getElementById('hide-botpress-inner')) {
            const style = doc.createElement('style');
            style.id = 'hide-botpress-inner';
            style.textContent = `
              a[href*="botpress.com"],
              p:last-child {
                display: none !important;
              }
            `;
            doc.head.appendChild(style);
          }
        }
      } catch (e) {}
    });

    // 3. Ridimensiona il widget stesso aggiungendo padding/margin che nasconde il footer
    document.querySelectorAll('[class*="botpress"], [class*="webchat"]').forEach(el => {
      // Aggiungi uno pseudo-elemento che copre il footer
      const pseudo = el.querySelector('::after');
      if (!pseudo && el.style) {
        el.style.marginBottom = '-25px';
        el.style.paddingBottom = '0';
      }
    });
  }

  // Aggiungi uno stile CSS globale
  if (!document.getElementById('botpress-hide-style')) {
    const style = document.createElement('style');
    style.id = 'botpress-hide-style';
    style.textContent = `
      /* Nascondi il link nel DOM */
      a[href*="botpress.com/?from=webchat"],
      a[href*="botpress.com"] {
        display: none !important;
        visibility: hidden !important;
        position: absolute !important;
        left: -9999px !important;
      }
      
      /* Nascondi il paragrafo contenente il link */
      p:has(a[href*="botpress.com"]) {
        display: none !important;
      }
      
      /* Riduci l'altezza del widget per nascondere il footer */
      [class*="webchat-container"],
      [class*="bpx"],
      div[style*="position: fixed"] {
        max-height: calc(100vh - 30px) !important;
        overflow: hidden !important;
      }
    `;
    document.head.appendChild(style);
  }

  // Esegui immediatamente
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', hideLink);
  } else {
    hideLink();
  }

  // Esegui al caricamento completo
  window.addEventListener('load', hideLink);

  // Monitora i cambiamenti
  const observer = new MutationObserver(() => {
    setTimeout(hideLink, 100);
  });

  observer.observe(document.documentElement, {
    childList: true,
    subtree: true
  });

  // Fallback ogni 500ms
  let count = 0;
  const interval = setInterval(() => {
    hideLink();
    count++;
    if (count > 60) {
      clearInterval(interval);
    }
  }, 500);

  window.hideBotpressLink = hideLink;
})();
