
<div align="center">

# 🤖 AI Chatbot — Intelligent AI Assistant

### Chat • Calculate • Explore • Generate Websites

An AI-powered conversational assistant built using JavaScript, Node.js, Express.js and Groq AI.

Interact with an intelligent assistant, perform calculations, get live weather information, convert currencies and experiment with AI-powered website generation — all through a simple ChatGPT-inspired interface.

<br/>

![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow?style=for-the-badge&logo=javascript)
![Node.js](https://img.shields.io/badge/Node.js-18+-green?style=for-the-badge&logo=node.js)
![Express](https://img.shields.io/badge/Express.js-Backend-black?style=for-the-badge&logo=express)
![Groq AI](https://img.shields.io/badge/Groq-AI-orange?style=for-the-badge)
![OpenAI SDK](https://img.shields.io/badge/OpenAI-SDK-purple?style=for-the-badge&logo=openai)

<br/>

[GitHub Repository](https://github.com/Sushantt8340/AI-CHATBOT) •
[LinkedIn](https://linkedin.com/in/sushant777)

</div> 

<div align="center">

## 🚀 Live Demo

[🌐 Open AI Chatbot](https://ai-chatbot-xris.onrender.com)

**Experience the AI-powered chatbot live!**

</div>


---

## 📌 Overview

AI Chatbot is a full-stack AI-powered web application that provides an interactive conversational experience using Large Language Models (LLMs).

Unlike traditional rule-based chatbots, this application uses Groq's AI inference API with function calling capabilities to understand user requests and execute relevant tools.

The application goes beyond simple conversations by supporting mathematical calculations, current weather information, currency exchange rates and experimental AI-powered website generation.

### 🎯 Project Goals

- Build a practical AI-powered application using LLMs.
- Understand OpenAI-compatible APIs and Groq integration.
- Implement AI Function Calling and tool execution.
- Develop REST APIs using Node.js and Express.
- Explore AI-assisted website generation using file-system operations.

---

## ✨ Features

### 💬 1. AI-Powered Conversations

- Intelligent responses using Groq AI.
- Natural language conversations.
- ChatGPT-inspired user interface.
- Markdown rendering for AI responses.
- Loading indicators during AI response generation.

### 🧠 2. AI Function Calling

The assistant can identify user requests and invoke appropriate tools automatically.

| Tool | Description |
|---|---|
| 🧮 Calculator | Addition, subtraction, multiplication, division, modulo and power |
| 🌤️ Weather | Fetches current weather information for a city |
| 💱 Currency Exchange | Retrieves currency exchange rates |
| 📁 File Operations | Creates, reads, writes and lists website project files |

### 🌐 3. AI Website Generation

An experimental AI-powered website generation workflow.

- Generate website projects using natural language instructions.
- Create project directories.
- Generate HTML, CSS and JavaScript files.
- Read existing project files.
- List generated website files.
- Store generated websites in a dedicated workspace.

### 📚 4. Chat History

- Create new conversations.
- Automatically generate chat titles.
- Switch between previous conversations.
- Save chat sessions using browser LocalStorage.
- Restore previous conversations after refreshing the page.

### 🎨 5. Modern User Interface

- Clean ChatGPT-inspired dark theme.
- Responsive chat layout.
- Sidebar with recent conversations.
- Auto-resizing message input.
- Enter to send messages.
- Shift + Enter for new lines.
- Markdown-based AI responses.

### ⚡ 6. Backend & API Integration

- Node.js and Express.js backend.
- REST API architecture.
- Groq AI integration through OpenAI SDK.
- Environment variable configuration.
- CORS support.
- Backend health-check endpoint.
- Separate chat and website-generation endpoints.

---

## 🛠️ Tech Stack

### Frontend

| Technology | Purpose |
|---|---|
| HTML5 | Application structure |
| CSS3 | Styling and responsive UI |
| JavaScript (ES6+) | Frontend functionality |
| LocalStorage | Browser-based chat history |
| Marked.js | Markdown rendering |

### Backend

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | Backend server and REST APIs |
| OpenAI SDK | AI API communication |
| dotenv | Environment configuration |
| CORS | Cross-origin request handling |
| Node.js File System | Website file operations |

### AI & External APIs

| Service | Purpose |
|---|---|
| Groq API | AI inference |
| GPT-OSS 120B | Default AI model |
| WeatherAPI | Current weather information |
| Frankfurter API | Currency exchange rates |

---

## 🏗️ System Architecture

```text
             USER
               |
               v
       FRONTEND APPLICATION
          HTML / CSS / JS
               |
               v
          REST API
               |
               v
        NODE.JS + EXPRESS
               |
               v
          GROQ AI API
               |
               v
       AI FUNCTION CALLING
               |
       +-------+--------+
       |       |        |
       v       v        v
   Calculator Weather Currency
       |       |        |
       +-------+--------+
               |
               v
        AI RESPONSE
               |
               v
       FRONTEND DISPLAY
```

---

## 📂 Project Structure

```text
AI-CHATBOT/
│
├── .github/
│   └── workflows/
│
├── frontend/
│   ├── index.html
│   └── config.js
│
├── src/
│   ├── server.js
│   └── app.js
│
├── generated-sites/
│
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── render.yaml
└── README.md
```

---

## ⚙️ Installation & Setup

### Prerequisites

Make sure you have:

- Node.js 18 or above
- npm
- Git
- VS Code
- Groq API Key
- WeatherAPI Key (for weather functionality)

### Step 1: Clone Repository

```bash
git clone https://github.com/Sushantt8340/AI-CHATBOT.git
```

### Step 2: Navigate to Project

```bash
cd AI-CHATBOT
```

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Configure Environment Variables

Create a `.env` file in the root directory.

```env
GROQ_API_KEY=your_groq_api_key
GROQ_MODEL=openai/gpt-oss-120b

CORS_ORIGIN=http://localhost:5500

WEATHER_API_KEY=your_weatherapi_key
```

Get your API keys:

- Groq: https://console.groq.com/keys
- WeatherAPI: https://www.weatherapi.com/

### Step 5: Configure Frontend

Open:

```text
frontend/config.js
```

Set your local backend URL:

```javascript
window.CHAT_API_URL = "http://localhost:3000";
```

### Step 6: Start Backend

Development mode:

```bash
npm run dev
```

Production mode:

```bash
npm start
```

Backend will run at:

```text
http://localhost:3000
```

### Step 7: Start Frontend

Open `frontend/index.html` using VS Code Live Server.

Your chatbot is now ready!

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Backend health check |
| POST | `/chat` | Send messages to AI |
| POST | `/generate-website` | Request website generation |

### Chat API Example

**Request**

```http
POST /chat
Content-Type: application/json
```

```json
{
  "message": "Calculate 25 multiplied by 10"
}
```

**Response**

```json
{
  "response": "25 multiplied by 10 is 250."
}
```

### Health Check

```http
GET /health
```

Response:

```json
{
  "status": "ok"
}
```

---

## 🔄 How It Works

1. The user enters a message in the chatbot interface.
2. JavaScript sends the message to the Express backend.
3. The backend processes the request and communicates with Groq AI.
4. The AI model determines whether an external tool is required.
5. If required, the backend executes the selected function.
6. The tool result is passed back to the AI model.
7. The AI generates a final response.
8. The frontend displays the response.
9. Chat sessions are stored in browser LocalStorage.

---

## 🚀 Deployment

The application uses a separate frontend and backend deployment architecture.

### Backend Deployment — Render

The repository includes `render.yaml` for Render deployment.

1. Push your repository to GitHub.
2. Open Render.
3. Create a new Blueprint.
4. Connect your GitHub repository.
5. Configure the required environment variables.
6. Deploy the backend service.

Environment variables:

```env
GROQ_API_KEY=your_groq_api_key
GROQ_MODEL=openai/gpt-oss-120b
CORS_ORIGIN=https://sushantt8340.github.io
WEATHER_API_KEY=your_weatherapi_key
```

### Frontend Deployment — GitHub Pages

1. Open your GitHub repository.
2. Navigate to Settings → Pages.
3. Configure GitHub Pages to deploy the frontend directory.
4. Update `frontend/config.js` with your deployed backend URL.
5. Ensure the backend CORS origin matches your frontend URL.

**Important:** Never expose your API keys in frontend JavaScript or commit your `.env` file.

---

## 🔐 Security Considerations

- Store API keys in environment variables.
- Never upload `.env` files to GitHub.
- Configure CORS for trusted frontend origins.
- Keep API credentials on the backend.
- Validate incoming API requests.
- Restrict file operations to the generated website workspace.

---

## 🎓 Key Learning Outcomes

Through this project, I explored:

- Full-Stack JavaScript Development.
- REST API Development.
- Large Language Model (LLM) Integration.
- Groq AI and OpenAI-compatible SDK.
- AI Function Calling and Tool Execution.
- Prompt Engineering.
- Node.js File System Operations.
- Frontend and Backend Communication.
- Environment Variable Management.
- Application Deployment.

---

## 🔮 Future Enhancements

- [ ] Persistent server-side chat storage.
- [ ] User authentication and authorization.
- [ ] Streaming AI responses.
- [ ] Multiple AI model support.
- [ ] Voice input and speech output.
- [ ] Improved website generation workflow.
- [ ] Code syntax highlighting.
- [ ] Better error handling and API rate limiting.
- [ ] File uploads and document-based conversations.

---

## 👨‍💻 Developer

<div align="center">

### Sushant Kumar

**B.Tech Computer Science & Engineering**

Full Stack Developer | AI Enthusiast

<br/>

[![GitHub](https://img.shields.io/badge/GitHub-Sushantt8340-black?style=for-the-badge&logo=github)](https://github.com/Sushantt8340)

[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-blue?style=for-the-badge&logo=linkedin)](https://linkedin.com/in/sushant777)

[![LeetCode](https://img.shields.io/badge/LeetCode-Profile-orange?style=for-the-badge&logo=leetcode)](https://leetcode.com/u/Sushant_Kushwaha/)

</div>

---

<div align="center">

### 🤖 Building Smarter Experiences with AI

*Combining Full-Stack Development with Generative AI.*

**If you like this project, don't forget to ⭐ the repository!**

Made with ❤️ by Sushant Kumar

</div>
