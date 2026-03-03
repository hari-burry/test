document.addEventListener("copy", async (event) => {
    chrome.storage.local.get(["myKey"], function (result) {
        let myVar = result.myKey;

        if (myVar === "not_listening") return;

        let copiedText = document.getSelection().toString().trim();
        
        if (copiedText !== "") {
            chrome.runtime.sendMessage({ type: "copy_detected", text: copiedText }, (response) => {
                console.log("Good");
            });
        }
    });
});