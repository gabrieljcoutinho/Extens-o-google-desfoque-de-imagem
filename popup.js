const statusText = document.getElementById('status-text');
const btnToggle = document.getElementById('btn-toggle');
const lockArea = document.getElementById('lock-area');
const statusArea = document.getElementById('status-area');
const passwordDisplay = document.getElementById('current-password');
const inputPassword = document.getElementById('input-password');
const btnUnlock = document.getElementById('btn-unlock');

let generatedPass = "";

// Carrega o estado atual
chrome.storage.local.get(['enabled'], (res) => {
    updateUI(res.enabled);
});

function updateUI(enabled) {
    if (enabled) {
        statusArea.style.display = "none";
        lockArea.style.display = "block";
        // Gera senha aleatória de 6 dígitos
        generatedPass = Math.floor(100000 + Math.random() * 900000).toString();
        passwordDisplay.innerText = generatedPass;
    } else {
        statusArea.style.display = "block";
        lockArea.style.display = "none";
        statusText.innerText = "OFF";
    }
}

btnToggle.addEventListener('click', () => {
    chrome.storage.local.set({ enabled: true }, () => {
        updateUI(true);
        refreshPage();
    });
});

btnUnlock.addEventListener('click', () => {
    if (inputPassword.value === generatedPass) {
        chrome.storage.local.set({ enabled: false }, () => {
            updateUI(false);
            inputPassword.value = "";
            refreshPage();
        });
    } else {
        alert("Senha incorreta! Tente de novo.");
    }
});

function refreshPage() {
    chrome.tabs.query({active: true, currentWindow: true}, (tabs) => {
        chrome.tabs.sendMessage(tabs[0].id, { action: "toggle" });
    });
}