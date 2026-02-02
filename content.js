function applyStyles() {
    chrome.storage.local.get(['enabled'], (result) => {
      if (result.enabled) {
        document.body.classList.add('stealth-active');
      } else {
        document.body.classList.remove('stealth-active');
      }
    });
  }

  // Escuta o clique no ícone
  chrome.runtime.onMessage.addListener((request) => {
    if (request.action === "toggle") {
      applyStyles();
    }
  });

  // Atalho de Pânico Alt+P
  document.addEventListener('keydown', (e) => {
    if (e.altKey && e.key.toLowerCase() === 'p') {
      window.location.href = "https://www.google.com";
    }
  });

  // Aplica assim que a página carrega
  applyStyles();