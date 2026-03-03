
chrome.runtime.onStartup.addListener(() => {
    console.log("Chrome started, extension initialized!");

    chrome.storage.local.get(["myClass"], function (result) {
        let storedClass = result.myClass || "btn3";
        if(storedClass==='btn3')chrome.action.setIcon({ path: "icons/icon-16.png" });
        else chrome.action.setIcon({ path: "icons/officon-16.png" });
    });

    setTimeout(() => {
        console.log("Keeping service worker active for 5 seconds.");
    }, 5000);
  });


chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    const storageType = message.scope === "sync" ? chrome.storage.sync : chrome.storage.local;

    if (message.type === "push") {
        const targetStorage = message.scope === "sync" ? chrome.storage.local : chrome.storage.sync;
        const newClip = { content: message.data }; // Only push this specific text

        targetStorage.get({ textClips: [] }, (targetData) => {
            let newData = [newClip, ...targetData.textClips]; // Add new clip at the beginning

            targetStorage.set({ textClips: newData }, () => {
                console.log(`Pushed "${message.text}" to ${message.scope === "sync" ? "local" : "sync"}`);
                sendResponse({ success: true });
            });
        });

        return true; // Keep async sendResponse alive
    }

    // Default storage operations
    storageType.get({ textClips: [] }, (data) => {
        let newData = data.textClips;

        if (message.type === "copy_detected") {
            newData.unshift({ content: message.text });
        } else if (message.type === "CLEAR_ALL") {
            newData = [];
        } else if (message.type === "del_clip") {
            newData.splice(message.data, 1);
            console.log(`Deleted index ${message.data}`);
        }

        storageType.set({ textClips: newData }, () => {
            console.log("Saved:", newData);
            sendResponse({ success: true });
        });
    });

    return true;
});
