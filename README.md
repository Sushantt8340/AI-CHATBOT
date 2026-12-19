
<div align="center">

# 🤖 AI Chatbot

### Your Intelligent AI Assistant — Chat, Calculate & Create

A modern AI-powered conversational assistant built with JavaScript, Node.js, Express.js and Groq AI. Designed to provide intelligent responses, perform real-time tool-based tasks, and assist with website generation through natural language.

<br/>

![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow?style=for-the-badge&logo=javascript&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-Runtime-green?style=for-the-badge&logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-Backend-black?style=for-the-badge&logo=express)
![Groq](https://img.shields.io/badge/Groq-AI_Inference-orange?style=for-the-badge)
![OpenAI SDK](https://img.shields.io/badge/OpenAI-SDK-412991?style=for-the-badge&logo=openai&logoColor=white)

<br/>

<a href="https://github.com/Sushantt8340/AI-CHATBOT">
<img src="https://img.shields.io/badge/GitHub-View_Repository-181717?style=for-the-badge&logo=github" />
</a>

</div>

---

## 🚀 Overview

**AI Chatbot** is an interactive AI-powered web application that allows users to communicate with an intelligent assistant through a clean, ChatGPT-inspired interface.

Unlike a basic rule-based chatbot, this application connects to the Groq AI inference API to generate contextual responses and execute tasks using AI function calling.

The application also includes an experimental AI-powered website generation workflow, where the assistant can work with website project files through dedicated file-system tools.

The primary goal of this project is to explore how Large Language Models (LLMs), API integration, tool calling, and full-stack JavaScript development can be combined to build practical AI applications.

---

## ✨ Key Features

### 💬 1. AI-Powered Conversations
- Intelligent responses powered by Groq AI.
- Natural language interaction.
- ChatGPT-inspired conversational interface.
- Markdown-based AI response rendering.
- Loading indicators while generating responses.

### 🧠 2. AI Tool Calling

The chatbot can invoke external functions based on the user's request.

| AI Tool | Functionality |
|---|---|
| 🧮 Calculator | Addition, subtraction, multiplication, division, modulo and power |
| 🌤️ Weather | Fetches current weather information for a city |
| 💱 Currency Exchange | Retrieves currency exchange rates |
| 📁 File Operations | Creates, reads, writes and lists website project files |

### 🌐 3. AI Website Generation (Experimental)
- Generate website projects using natural language instructions.
- Create project directories automatically.
- Generate HTML, CSS and JavaScript files.
- Read existing project files.
- List generated project files.
- Store generated websites inside a dedicated workspace.

### 📚 4. Chat History Management
- Create new chat sessions.
- Automatically generate chat titles from initial messages.
- Switch between previous conversations.
- Store chat sessions using browser LocalStorage.
- Restore previous sessions after page reload.

### 🎨 5. Modern User Interface
- Clean ChatGPT-inspired dark interface.
- Sidebar with recent conversations.
- Interactive message input.
- Responsive chat layout.
- Auto-resizing text input.
- Enter-to-send and Shift+Enter for new lines.
- Markdown formatting for AI responses.

### ⚡ 6. Backend & API Integration
- Node.js and Express.js backend.
- REST API-based communication.
- Groq API integration through OpenAI SDK.
- Environment-based API configuration.
- CORS configuration.
- Backend health-check endpoint.
- Separate endpoints for chat and website generation.

---

## 🛠️ Tech Stack

### Frontend

| Technology | Purpose |
|---|---|
| HTML5 | Web application structure |
| CSS3 | Styling and responsive interface |
| JavaScript (ES6+) | Client-side functionality |
| LocalStorage | Persistent browser chat sessions |
| Marked.js | Markdown response rendering |

### Backend

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | REST API server |
| OpenAI SDK | AI API communication |
| Groq API | LLM inference |
| dotenv | Environment variable management |
| CORS | Cross-origin request handling |
| Node.js File System | Website file operations |

### AI & Models

| Component | Technology |
|---|---|
| AI Provider | Groq |
| Default Model | `openai/gpt-oss-120b` |
| API Compatibility | OpenAI-compatible API |
| AI Capability | Function / Tool Calling |
| Prompt Engineering | System prompts and tool instructions |

---

## 🏗️ System Architecture

```text
             ┌──────────────────────┐
             │        USER          │
             │   Natural Language   │
             └──────────┬───────────┘
                        │
                        ▼
             ┌──────────────────────┐
             │   FRONTEND CLIENT    │
             │    HTML / CSS / JS   │
             │                      │
             │   Chat Interface     │
             │   LocalStorage       │
             └──────────┬───────────┘
                        │
                     REST API
                        │
                        ▼
             ┌──────────────────────┐
             │   EXPRESS SERVER     │
             │     NODE.JS          │
             └──────────┬───────────┘
                        │
                        ▼
             ┌──────────────────────┐
             │     GROQ AI API      │
             │   LLM Inference      │
             │   Tool Calling       │
             └──────────┬───────────┘
                        │
             ┌──────────┼───────────┐
             │          │           │
             ▼          ▼           ▼
         Calculator  Weather    Currency
             │          │           │
             └──────────┼───────────┘
                        │
                        ▼
             ┌──────────────────────┐
             │   AI GENERATED       │
             │      RESPONSE        │
             └──────────┬───────────┘
                        │
                        ▼
                FRONTEND DISPLAY
```

---

## 📂 Project Structure

```text
AI-CHATBOT/
│
├── .github/
│   └── workflows/             # GitHub Actions workflows
│
├── frontend/
│   ├── index.html             # Chatbot interface
│   └── config.js              # Backend API configuration
│
├── src/
│   ├── server.js              # Express server and API routes
│   └── app.js                 # AI logic, tools and integrations
│
├── generated-sites/           # Generated website workspace
│
├── .env.example               # Environment configuration template
├── .gitignore
├── package.json
├── package-lock.json
├── render.yaml                # Render deployment configuration
└── README.md
```

---

## ⚙️ Installation & Setup

### Prerequisites

Make sure you have the following installed:

- [Node.js 18+](https://nodejs.org/)
- npm (Node Package Manager)
- Groq API Key
- Code Editor (VS Code recommended)

### 1. Clone the Repository

```bash
git clone https://github.com/Sushantt8340/AI-CHATBOT.git
```

### 2. Navigate to the Project

```bash
cd AI-CHATBOT
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory.

```env
GROQ_API_KEY=your_groq_api_key

GROQ_MODEL=openai/gpt-oss-120b

CORS_ORIGIN=http://localhost:5500

# Required for weather tool
WEATHER_API_KEY=your_weather_api_key
```

Get your Groq API key:

https://console.groq.com/keys

### 5. Start the Backend Server

Development mode:

```bash
npm run dev
```

Production mode:

```bash
npm start
```

The backend server starts at:

```text
http://localhost:3000
```

### 6. Run the Frontend

Open `frontend/index.html` using VS Code Live Server.

Make sure the backend URL in `frontend/config.js` points to your local backend:

```javascript
window.CHAT_API_URL = "http://localhost:3000";
```

Now open the frontend in your browser and start chatting!

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Check backend server status |
| POST | `/chat` | Send messages to the AI assistant |
| POST | `/generate-website` | Request AI-powered website generation |

### Example: Chat API

**Request**

```http
POST /chat
Content-Type: application/json
```

```json
{
  "message": "What is 25 multiplied by 10?"
}
```

**Response**

```json
{
  "response": "25 multiplied by 10 is 250."
}
```

### Example: Health Check

```http
GET /health
```

**Response**

```json
{
  "status": "ok"
}
```

---

## 🔄 How It Works

1. The user enters a message in the chatbot interface.
2. JavaScript sends the message to the Express backend.
3. The backend forwards the conversation to the Groq AI API.
4. The AI model determines whether a tool is required.
5. The backend executes the selected tool when requested.
6. Tool results are sent back to the AI model.
7. The AI generates a final response.
8. The response is displayed in the chat interface.
9. Conversation sessions are stored in browser LocalStorage.

---

## 🚀 Deployment

The application supports a separate frontend and backend deployment architecture.

### Backend — Render

The project includes a `render.yaml` configuration for deploying the Node.js backend on Render.

Deployment configuration:

- Runtime: Node.js
- Build Command: `npm install`
- Start Command: `npm start`
- Health Check: `/health`

Configure the following environment variables in Render:

```env
GROQ_API_KEY=your_groq_api_key
GROQ_MODEL=openai/gpt-oss-120b
CORS_ORIGIN=https://your-github-pages-origin
```

### Frontend — GitHub Pages

1. Push the project to GitHub.
2. Enable GitHub Pages for the frontend directory.
3. Update `frontend/config.js` with the deployed backend URL.
4. Configure the exact frontend origin in Render's `CORS_ORIGIN`.

---

## 🔐 Security Considerations

- Keep API keys inside environment variables.
- Never commit `.env` files to GitHub.
- Configure CORS for trusted frontend origins.
- Keep backend API credentials away from client-side JavaScript.
- Validate incoming API requests.
- Restrict generated file operations to the designated workspace.

---

## 🎯 Learning Outcomes

This project demonstrates practical implementation of:

- Full-stack JavaScript development.
- REST API development using Express.js.
- Large Language Model (LLM) integration.
- Groq API and OpenAI-compatible SDK usage.
- AI Function Calling and Tool Execution.
- System Prompt Design.
- File System Operations using Node.js.
- Frontend and backend communication.
- Environment variable management.
- Application deployment using Render and GitHub Pages.

---

## 🔮 Future Enhancements

- [ ] Persistent server-side conversation storage.
- [ ] User authentication and personalized chat history.
- [ ] Streaming AI responses.
- [ ] Multiple AI model support.
- [ ] Voice input and speech output.
- [ ] Improved AI website generation workflow.
- [ ] Code syntax highlighting.
- [ ] Better error handling and API rate limiting.
- [ ] File uploads and document-based conversations.

---

## 👨‍💻 Developer

**Sushant Kumar**

B.Tech Computer Science & Engineering | Full Stack Developer | AI Enthusiast

| Platform | Profile |
|---|---|
| GitHub | [Sushantt8340](https://github.com/Sushantt8340) |
| LinkedIn | [Connect with me](https://linkedin.com/in/sushant777) |
| LeetCode | [Sushant_Kushwaha](https://leetcode.com/u/Sushant_Kushwaha/) |

---

<div align="center">

### 🤖 Building Smarter Experiences with AI

*Combining Full-Stack Development with Generative AI.*

**Built with ❤️ by Sushant Kumar**

⭐ If you find this project interesting, consider giving it a star!

</div>
