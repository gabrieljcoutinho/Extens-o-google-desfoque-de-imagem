chrome.action.onClicked.addListener(async (tab) => {
    try {
      const result = await chrome.storage.local.get(['enabled']);
      const newState = !result.enabled;
      await chrome.storage.local.set({ enabled: newState });

      // Tenta avisar a aba, mas ignora se ela não estiver pronta
      chrome.tabs.sendMessage(tab.id, { action: "toggle" }).catch(() => {
        console.log("Aba ainda não recarregada. Dê F5 na página.");
      });
    } catch (e) {
      console.error(e);
    }
  });