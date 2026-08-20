from email.mime import image
from urllib import response

from flask import Flask,render_template,request,jsonify
from ollama import chat
import os
app=Flask(__name__)
conversation=[]
current_image=None
UPLOAD_FOLDER = 'uploads'
if not os.path.exists(UPLOAD_FOLDER):
    os.makedirs(UPLOAD_FOLDER)
@app.route('/')
def home():
    return render_template('index.html')

    
@app.route("/chat", methods=["POST"])
def chat_route():

    image = request.files.get("image")
    question = request.form.get("question")

    global current_image

    if not question:
        return jsonify({
        "response": "Please enter a question."
    }), 400

    
    image_path = None

    if image:

        print("Image Name :", image.filename)

        image_path = os.path.join(
            UPLOAD_FOLDER,
            image.filename
        )

        image.save(image_path)

        current_image = image_path

    elif current_image:

        image_path = current_image

    else:

        return jsonify({
        "response": "Please upload an image first."
        }), 400

    print("Question :", question)
    if image:

        conversation.append({
        "role": "user",
        "content": question,
        "images": [current_image]
        })

    else:

        conversation.append({
        "role": "user",
        "content": question
        })

    response = chat(
    model="gemma3:4b",
    messages=conversation
    )

    answer = response["message"]["content"]

    conversation.append(
    {
        "role":"assistant",
        "content":answer
    }
    )

    

    

    return jsonify({
        "response": answer
    })
    
    

if __name__=='__main__':
    app.run(debug=True)