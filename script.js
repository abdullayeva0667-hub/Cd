
const chats = document.querySelectorAll(".chat");
const messages = document.getElementById("messages");
const input = document.getElementById("messageInput");
const sendBtn = document.getElementById("sendBtn");

const headerName = document.getElementById("headerName");
const headerAvatar = document.getElementById("headerAvatar");

// Switch conversations
chats.forEach(chat => {
    chat.addEventListener("click", () => {

        chats.forEach(c => c.classList.remove("active"));
        chat.classList.add("active");

        const name = chat.dataset.name;

        headerName.textContent = name;
        headerAvatar.src = chat.querySelector("img").src;

        messages.innerHTML = `
            <div class="date">December 18</div>
            <div class="message received">
                ${chat.dataset.message}
                <span>17:30</span>
            </div>
        `;
    });
});

// Send message
function sendMessage() {
    const text = input.value.trim();

    if (text === "") return;

    const message = document.createElement("div");
    message.classList.add("message", "sent");

    const content = document.createTextNode(text);
    const time = document.createElement("span");

    time.textContent = new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit"
    }) + " ✓✓";

    message.append(content, time);

    messages.appendChild(message);

    messages.scrollTop = messages.scrollHeight;

    input.value = "";
}

sendBtn.addEventListener("click", sendMessage);

input.addEventListener("keydown", e => {
    if (e.key === "Enter") {
        sendMessage();
    }
});

// Search chats
document.getElementById("search").addEventListener("input", e => {
    const value = e.target.value.toLowerCase();

    chats.forEach(chat => {
        const name = chat.dataset.name.toLowerCase();

        chat.style.display = name.includes(value)
            ? "flex"
            : "none";
    });
});
