function startVoice() {
    const recognition = new webkitSpeechRecognition();
    recognition.lang = "en-US";

    recognition.onresult = (event) => {
        const text = event.results[0][0].transcript.toLowerCase();
        handleCommand(text);
    };

    recognition.start();
}

function handleCommand(cmd) {
    if (cmd.includes("button")) addElement("button");
    if (cmd.includes("text")) addElement("p");
    if (cmd.includes("input")) addElement("input");
}