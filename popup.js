let button = document.getElementsByClassName('btn')[0];
let turner = document.getElementById('turner');

const openClipboardManager = () => {
    chrome.tabs.create({ url: chrome.runtime.getURL("index.html") }); // Opens the clip page
};

const handleTurner = () => {
    // Get stored className
    chrome.storage.local.get(["myClass", "myKey"], function (result) {
        let myClass = result.myClass || "btn3"; // Default to "btn3" if not set

        // Toggle between classes
        if (myClass === "btn3") {
            turner.className = "btn2";
            turner.textContent = "NOT LISTENING";
            chrome.storage.local.set({ myClass: "btn2", myKey: "not_listening" });
            chrome.action.setIcon({ path: "icons/officon-16.png" });

        } else {
            turner.className = "btn3";
            turner.textContent = "LISTENING";
            chrome.storage.local.set({ myClass: "btn3", myKey: "listening" });
            chrome.action.setIcon({ path: "icons/icon-16.png" });
        }
    });
};

// Apply stored class on load
chrome.storage.local.get(["myClass"], function (result) {
    let storedClass = result.myClass || "btn3"; // Default to "btn3" if not set
    turner.className = storedClass;
    turner.textContent = (storedClass === "btn2") ? "NOT LISTENING" : "LISTENING";
});

turner.addEventListener("click", handleTurner);
button.addEventListener("click", openClipboardManager);
