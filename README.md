# 👁️ Vision AI Assistant

An AI-powered **Vision Assistant** that allows users to upload images
and interact with them using natural-language questions.

The application combines **Flask** with **Ollama** and the **Gemma 3
4B** model to analyze uploaded images and generate conversational
responses based on the image and user's questions.

------------------------------------------------------------------------

## ✨ Features

-   🖼️ Upload images for AI analysis
-   💬 Ask natural-language questions about images
-   🤖 AI-powered image understanding
-   🧠 Uses Gemma 3 4B through Ollama
-   🔄 Maintains conversation history
-   📷 Reuse the previously uploaded image during conversation
-   ⚡ Local AI inference using Ollama
-   🌐 Flask-based web application
-   🎨 Interactive HTML, CSS and JavaScript interface
-   📡 JSON-based communication between frontend and backend

------------------------------------------------------------------------

# 🏗️ Architecture

``` text
                 Image Upload
                      │
                      ▼
                Flask Backend
                      │
                      ▼
              Uploaded Image
                      │
                      ▼
             User's Question
                      │
                      ▼
             Conversation History
                      │
                      ▼
               Ollama Runtime
                      │
                      ▼
               Gemma 3 4B
                      │
                      ▼
              Vision Analysis
                      │
                      ▼
                 AI Response
                      │
                      ▼
               Flask JSON API
                      │
                      ▼
                Web Interface
```

------------------------------------------------------------------------

# 🧠 How It Works

## 1. Image Upload

The user uploads an image through the web interface.

The Flask application receives the image and saves it inside the
`uploads/` directory.

## 2. Question Input

The user enters a natural-language question related to the uploaded
image.

For example:

``` text
What objects are present in this image?
```

or:

``` text
Describe this image.
```

## 3. Conversation Management

The application maintains a conversation history so that multiple
questions can be asked during the same session.

When an image is uploaded, the image is included with the user's
message.

Subsequent questions can continue using the currently selected image.

## 4. Vision Model

The application sends the conversation to Ollama using:

``` text
gemma3:4b
```

The model processes the image and question and generates a response.

## 5. Response

The generated response is returned from Flask as JSON and displayed in
the frontend chat interface.

------------------------------------------------------------------------

# 🤖 AI Model

This project uses:

``` text
Gemma 3 4B
Model: gemma3:4b
Runtime: Ollama
```

The model is accessed through the Ollama Python library.

------------------------------------------------------------------------

# 🛠️ Tech Stack

  Category         Technology
  ---------------- -------------------------
  Backend          Python, Flask
  AI Model         Gemma 3 4B
  Model Runtime    Ollama
  Frontend         HTML5, CSS3, JavaScript
  Communication    JSON / HTTP
  Image Handling   Flask file uploads
  Image Storage    Local filesystem

------------------------------------------------------------------------

# 📂 Project Structure

``` text
vision-ai-assistant/
│
├── app.py
├── requirements.txt
├── README.md
├── .gitignore
│
├── static/
│   ├── style.css
│   └── script.js
│
├── templates/
│   └── index.html
│
└── uploads/
    └── .gitkeep
```

> Uploaded images are intentionally excluded from Git using
> `.gitignore`.

------------------------------------------------------------------------

# ⚙️ Installation

## 1. Clone the Repository

``` bash
git clone https://github.com/varchasva02/vision-ai-assistant.git
cd vision-ai-assistant
```

## 2. Create a Virtual Environment

### Windows

``` bash
python -m venv venv
.\venv\Scripts\activate
```

### Linux / macOS

``` bash
python3 -m venv venv
source venv/bin/activate
```

## 3. Install Dependencies

``` bash
pip install -r requirements.txt
```

## 4. Install Ollama

Install Ollama on your system and make sure the Ollama service is
running.

Download Ollama from:

https://ollama.com/download

## 5. Download the Gemma 3 Model

Run:

``` bash
ollama pull gemma3:4b
```

## 6. Run the Application

``` bash
python app.py
```

The Flask application will start locally.

Open:

``` text
http://127.0.0.1:5000
```

------------------------------------------------------------------------

# 💡 Example Questions

After uploading an image, you can ask:

-   What is in this image?
-   Describe this image.
-   What objects can you identify?
-   What is happening in this image?
-   Explain this image in detail.
-   What text can you see?
-   What are the main elements of this image?
-   Describe the scene.
-   What colors are present?
-   Can you explain what I'm looking at?

------------------------------------------------------------------------

# 🔄 Conversation Flow

``` text
Upload Image
     ↓
Enter Question
     ↓
Flask /chat Endpoint
     ↓
Add Image + Question
     ↓
Conversation History
     ↓
Ollama
     ↓
Gemma 3 4B
     ↓
Generate Response
     ↓
Return JSON Response
     ↓
Display Answer
```

------------------------------------------------------------------------

# 📡 API Endpoint

The application provides a chat endpoint:

``` text
POST /chat
```

The endpoint accepts:

``` text
image
question
```

The response is returned as JSON:

``` json
{
    "response": "AI generated answer"
}
```

------------------------------------------------------------------------

# 🔐 File Handling

Uploaded images are stored locally inside:

``` text
uploads/
```

The repository uses `.gitignore` to prevent uploaded images from being
committed to GitHub.

Only the `.gitkeep` file is included so the directory structure is
preserved.

------------------------------------------------------------------------

# 📦 Requirements

-   Python 3.11+
-   Flask
-   Ollama
-   Gemma 3 4B
-   Modern web browser

------------------------------------------------------------------------

# 🔥 Future Improvements

-   [ ] Image drag-and-drop support
-   [ ] Multiple image analysis
-   [ ] Image history
-   [ ] Conversation history persistence
-   [ ] Streaming AI responses
-   [ ] Image caption generation
-   [ ] OCR and text extraction
-   [ ] Object detection
-   [ ] Voice input
-   [ ] Voice responses
-   [ ] User authentication
-   [ ] Docker deployment
-   [ ] Cloud deployment
-   [ ] Better image management

------------------------------------------------------------------------

# 📈 Current AI Pipeline

``` text
Image
  ↓
Flask Upload
  ↓
Image + User Question
  ↓
Conversation History
  ↓
Ollama
  ↓
Gemma 3 4B
  ↓
AI Vision Analysis
  ↓
Generated Response
```

------------------------------------------------------------------------

# 👨‍💻 Author

**Kumar Varchasva**

AI/ML Student \| Python Developer \| AI Enthusiast

GitHub: https://github.com/varchasva02

------------------------------------------------------------------------

# ⭐ Support

If you found this project interesting, consider giving the repository a
⭐ on GitHub!
