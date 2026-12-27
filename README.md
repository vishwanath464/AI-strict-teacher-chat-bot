# AI Strict Teacher Chatbot

An AI-powered web chatbot that acts as a strict, disciplined teacher—keeping conversations focused, challenging weak answers, and pushing users to think clearly and stay on topic.

## Features

- **Strict Teacher Persona:** Responds in a direct, no-nonsense academic tone that discourages shortcuts and encourages genuine understanding.
- **Web Interface:** Clean browser-based chat UI built with HTML/CSS (`templates/` and `static/`).
- **Secure Configuration:** Uses environment variables (`.env`) to keep API keys out of version control.

## Project Structure

```text
AI-strict-teacher-chat-bot/
├── static/            # CSS, JavaScript, and static assets
├── templates/         # HTML templates for the chat interface
├── app.py             # Main Python backend application
├── requirements.txt   # Python dependencies
├── .gitignore         # Ignored files (.env, .venv, __pycache__)
└── README.md          # Project documentation
```

## Tech Stack

- **Backend:** Python, Flask
- **Frontend:** HTML, CSS, JavaScript
- **AI / LLM:** Gemini API

## Getting Started

### 1. Clone the repository

```bash
git clone [https://github.com/vishwanath464/AI-strict-teacher-chat-bot.git](https://github.com/vishwanath464/AI-strict-teacher-chat-bot.git)
cd AI-strict-teacher-chat-bot
```

### 2. Create and activate a virtual environment

**Windows (PowerShell):**
```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
```

**macOS / Linux:**
```bash
python3 -m venv .venv
source .venv/bin/activate
```

### 3. Install dependencies

```bash
pip install -r requirements.txt
```

### 4. Configure environment variables

Create a `.env` file in the root directory and add your API key:

```env
GEMINI_API_KEY=your_api_key_here
```

### 5. Run the application

```bash
python app.py
```

Open your browser and go to `http://127.0.0.1:5000` to start chatting.

##screenshots

<img width="1920" height="1080" alt="Screenshot (1543)" src="https://github.com/user-attachments/assets/ff3b8ad8-b0e2-4841-aced-9266d06436e9" />

<img width="1920" height="1080" alt="Screenshot (1543)" src="https://github.com/user-attachments/assets/7e9df260-ab98-486c-8eca-fc4f30ef1b2d" />





## Author

- **Vishwanath Pichake** — [@vishwanath464](https://github.com/vishwanath464)
