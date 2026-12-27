#http://127.0.0.1:5000
from flask import Flask, jsonify, render_template, request
from dotenv import load_dotenv
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_core.messages import AIMessage, HumanMessage, SystemMessage

load_dotenv()

app = Flask(__name__)
model = ChatGoogleGenerativeAI(model="gemini-3.5-flash-lite")


@app.get("/")
def index():
    return render_template("index.html")


@app.post("/chat")
def chat():
    data = request.get_json(silent=True) or {}
    prompt = data.get("message", "").strip()
    history = data.get("history", [])

    if not prompt:
        return jsonify(error="Please enter a message."), 400

    messages = [SystemMessage(content="you are strict teacher")]
    for item in history:
        content = item.get("content", "")
        if not isinstance(content, str) or not content.strip():
            continue
        if item.get("role") == "user":
            messages.append(HumanMessage(content=content))
        elif item.get("role") == "assistant":
            messages.append(AIMessage(content=content))

    messages.append(HumanMessage(content=prompt))
    try:
        response = model.invoke(messages)
        return jsonify(reply=response.text or "")
    except Exception:
        app.logger.exception("Gemini request failed")
        return jsonify(error="Could not get a reply. Check your API key and try again."), 502


if __name__ == "__main__":
    app.run(debug=True)
