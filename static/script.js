const imageInput = document.getElementById("imageInput");
const questionInput = document.getElementById("questionInput");
const sendBtn = document.getElementById("sendBtn");
const chatBox = document.getElementById("chatBox");
const previewContainer = document.getElementById("previewContainer");

function scrollToBottom() {
  chatBox.scrollTop = chatBox.scrollHeight;
}
questionInput.addEventListener("input", () => {
  questionInput.style.height = "auto";

  questionInput.style.height = questionInput.scrollHeight + "px";
});

imageInput.addEventListener("change", () => {

    const file = imageInput.files[0];

    if (!file) {
        previewContainer.innerHTML = "";
        return;
    }

    const reader = new FileReader();

    reader.onload = function (e) {

        previewContainer.innerHTML = `
            <div class="preview-card">

                <img src="${e.target.result}">

                <button
                    type="button"
                    id="removeImage"
                    class="remove-image"
                >
                    ✖
                </button>

            </div>
        `;

        document
            .getElementById("removeImage")
            .addEventListener("click", () => {

                previewContainer.innerHTML = "";

                imageInput.value = "";

            });

    };

    reader.readAsDataURL(file);

});

sendBtn.addEventListener("click", async () => {

    const file = imageInput.files[0];
    const question = questionInput.value.trim();

    if (question === "") {
        alert("Please enter a question.");
        return;
    }

    let imagePreview = "";

    if (file) {
        imagePreview = await new Promise((resolve) => {
            const reader = new FileReader();

            reader.onload = (e) => resolve(e.target.result);

            reader.readAsDataURL(file);
        });
    }

    const loadingId = "loading-" + Date.now();

    chatBox.insertAdjacentHTML(
        "beforeend",
        `
        <div class="user-message">

            ${
                imagePreview
                    ? `<img src="${imagePreview}" class="preview-image">`
                    : ""
            }

            <p><strong>You:</strong> ${question}</p>

        </div>

        <div class="bot-message" id="${loadingId}">
            <div class="typing">
                <span></span>
                <span></span>
                <span></span>
            </div>
        </div>
        `
    );

    scrollToBottom();

    const formData = new FormData();

    if (file) {
        formData.append("image", file);
    }

    formData.append("question", question);

    try {

        const response = await fetch("/chat", {
            method: "POST",
            body: formData,
        });

        const data = await response.json();

        document.getElementById(loadingId).innerHTML = `
            <div class="bot-header">

                <strong>🤖 Vision AI</strong>

                <button
                    class="copy-btn"
                    onclick="copyResponse(this)"
                >
                    📋 Copy
                </button>

            </div>

            <div class="markdown-body">
                ${marked.parse(data.response)}
            </div>
        `;

    } catch (error) {

        document.getElementById(loadingId).innerHTML = `
            <p style="color:#ef4444;">
                ❌ Something went wrong.
            </p>
        `;

        console.error(error);

    }

    scrollToBottom();

    previewContainer.innerHTML = "";
    imageInput.value = "";

    questionInput.value = "";
    questionInput.style.height = "48px";

});
questionInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();

    sendBtn.click();
  }
});
function copyResponse(button){

    const markdown =
        button.parentElement.nextElementSibling.innerText;

    navigator.clipboard.writeText(markdown);

    button.innerText = "✅ Copied";

    setTimeout(() => {

        button.innerText = "📋 Copy";

    },2000);

}