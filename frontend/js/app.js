if (typeof marked !== 'undefined' && marked.setOptions) {
    marked.setOptions({ gfm: true, breaks: true });
}

const WELCOME_MESSAGE = 'Hello! Main aapki kya sahayata kar sakta hoon aaj?';
const apiBaseUrl = (window.CHAT_API_URL || '').replace(/\/$/, '');

const chatMessages = document.getElementById('chatMessages');
const userInput = document.getElementById('userInput');
const sendBtn = document.getElementById('sendBtn');
const newChatBtn = document.getElementById('newChatBtn');
const chatHistoryList = document.getElementById('chatHistoryList');
const headerTitle = document.getElementById('headerTitle');
const passkeyOverlay = document.getElementById('passkeyOverlay');
const passkeyForm = document.getElementById('passkeyForm');
const passkeyInput = document.getElementById('passkeyInput');
const passkeyError = document.getElementById('passkeyError');
const passkeySubmitBtn = document.getElementById('passkeySubmitBtn');
const togglePasskeyBtn = document.getElementById('togglePasskeyBtn');
const lockAppBtn = document.getElementById('lockAppBtn');
const sidebar = document.getElementById('sidebar');
const sidebarBackdrop = document.getElementById('sidebarBackdrop');
const menuToggleBtn = document.getElementById('menuToggleBtn');
const closeSidebarBtn = document.getElementById('closeSidebarBtn');
const themeToggleBtn = document.getElementById('themeToggleBtn');
const autoSpeakBtn = document.getElementById('autoSpeakBtn');
const micBtn = document.getElementById('micBtn');

let currentPasskey = sessionStorage.getItem('app_passkey') || '';
let sessions = JSON.parse(localStorage.getItem('chat_sessions')) || [];
let currentSessionId = localStorage.getItem('current_session_id') || null;
let autoSpeak = localStorage.getItem('auto_speak') === 'true';
let activeSpeakBtn = null;

// Sidebar drawer controls
function openSidebar() {
    sidebar.classList.add('open');
    sidebarBackdrop.classList.add('visible');
}

function closeSidebar() {
    sidebar.classList.remove('open');
    sidebarBackdrop.classList.remove('visible');
}

menuToggleBtn.addEventListener('click', openSidebar);
closeSidebarBtn.addEventListener('click', closeSidebar);
sidebarBackdrop.addEventListener('click', closeSidebar);
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && sidebar.classList.contains('open')) {
        closeSidebar();
    }
});

// Passkey lock/unlock
function lockApp(errorMessage = '') {
    currentPasskey = '';
    sessionStorage.removeItem('app_passkey');
    document.body.classList.add('app-locked');
    passkeyOverlay.classList.remove('hidden');
    passkeyInput.value = '';
    passkeyError.textContent = errorMessage;
    setTimeout(() => passkeyInput.focus(), 50);
}

function unlockApp(passkey) {
    currentPasskey = passkey;
    sessionStorage.setItem('app_passkey', passkey);
    document.body.classList.remove('app-locked');
    passkeyOverlay.classList.add('hidden');
    passkeyError.textContent = '';
    initApp();
}

async function verifyPasskey(passkey) {
    return fetch(`${apiBaseUrl}/verify-passkey`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'x-passkey': passkey
        }
    });
}

togglePasskeyBtn.addEventListener('click', () => {
    const isHidden = passkeyInput.type === 'password';
    passkeyInput.type = isHidden ? 'text' : 'password';
    togglePasskeyBtn.textContent = isHidden ? 'Hide' : 'Show';
});

lockAppBtn.addEventListener('click', () => lockApp());

passkeyForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const entered = passkeyInput.value.trim();
    if (!entered) {
        passkeyError.textContent = 'Please enter a passkey.';
        return;
    }

    passkeySubmitBtn.disabled = true;
    passkeySubmitBtn.textContent = 'Checking...';
    passkeyError.textContent = '';

    try {
        const response = await verifyPasskey(entered);
        if (response.ok) {
            unlockApp(entered);
        } else {
            const data = await response.json().catch(() => ({}));
            passkeyError.textContent = data.error || 'Invalid passkey. Please try again.';
            passkeyInput.select();
        }
    } catch {
        passkeyError.textContent = 'Cannot connect to server. Please try again.';
    } finally {
        passkeySubmitBtn.disabled = false;
        passkeySubmitBtn.textContent = 'Unlock';
    }
});

// App initialization & session management
function initApp() {
    sessions = sessions.filter(
        (s) => Array.isArray(s.messages) && s.messages.some((m) => m.sender === 'user')
    );
    localStorage.setItem('chat_sessions', JSON.stringify(sessions));

    if (currentSessionId && sessions.find((s) => s.id === currentSessionId)) {
        loadSession(currentSessionId);
    } else {
        startNewChat();
    }
}

function startNewChat() {
    currentSessionId = null;
    localStorage.removeItem('current_session_id');
    headerTitle.textContent = 'ChatGPT AI Assistant';
    chatMessages.innerHTML = '';
    appendMessageNode(WELCOME_MESSAGE, 'ai');
    renderHistory();
    closeSidebar();
}

function loadSession(sessionId) {
    const session = sessions.find((s) => s.id === sessionId);
    if (!session) return;

    currentSessionId = sessionId;
    localStorage.setItem('current_session_id', currentSessionId);

    headerTitle.textContent = session.title;
    chatMessages.innerHTML = '';
    session.messages.forEach((msg) => appendMessageNode(msg.text, msg.sender));
    renderHistory();
    closeSidebar();
}

newChatBtn.addEventListener('click', startNewChat);

// Input & message sending
userInput.addEventListener('input', function () {
    this.style.height = 'auto';
    this.style.height = `${this.scrollHeight}px`;
    sendBtn.disabled = this.value.trim() === '';
});

userInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        if (!sendBtn.disabled) {
            sendMessage();
        }
    }
});

sendBtn.addEventListener('click', sendMessage);

async function sendMessage() {
    const messageText = userInput.value.trim();
    if (!messageText) return;

    userInput.value = '';
    userInput.style.height = 'auto';
    sendBtn.disabled = true;

    let session = currentSessionId ? sessions.find((s) => s.id === currentSessionId) : null;
    if (!session) {
        session = {
            id: `session_${Date.now()}`,
            title: messageText.length > 25 ? `${messageText.substring(0, 25)}...` : messageText,
            messages: [{ sender: 'ai', text: WELCOME_MESSAGE }]
        };
        sessions.unshift(session);
        currentSessionId = session.id;
        localStorage.setItem('current_session_id', currentSessionId);
        headerTitle.textContent = session.title;
    }

    const priorHistory = session.messages
        .filter((msg, idx) => !(idx === 0 && msg.sender === 'ai' && msg.text === WELCOME_MESSAGE))
        .map((msg) => ({
            role: msg.sender === 'user' ? 'user' : 'assistant',
            content: msg.text
        }));

    appendMessageNode(messageText, 'user');
    session.messages.push({ sender: 'user', text: messageText });
    saveAndRefresh();

    const aiMessageDiv = appendMessageNode('Thinking...', 'ai', true);

    try {
        const response = await fetch(`${apiBaseUrl}/chat`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'x-passkey': currentPasskey
            },
            body: JSON.stringify({ message: messageText, history: priorHistory })
        });

        const data = await response.json();
        const contentDiv = aiMessageDiv.querySelector('.message-content');

        if (response.status === 401) {
            aiMessageDiv.remove();
            lockApp('Session expired or invalid passkey. Please unlock again.');
            return;
        }

        let aiReply = 'No response received.';
        if (response.ok) {
            aiReply = data.response || aiReply;
            contentDiv.innerHTML = renderMarkdown(aiReply);
        } else {
            aiReply = `Error: ${data.error || 'Something went wrong.'}`;
            contentDiv.innerHTML = escapeHTML(aiReply);
        }

        const speakBtn = attachSpeakButton(aiMessageDiv, aiReply);
        if (autoSpeak && response.ok) {
            speakText(aiReply, speakBtn);
        }

        session.messages.push({ sender: 'ai', text: aiReply });
        saveAndRefresh();
    } catch {
        const contentDiv = aiMessageDiv.querySelector('.message-content');
        contentDiv.innerHTML = 'Error connecting to server. Make sure your backend is running.';
    }

    scrollToBottom();
}

// Theme toggle
function applyTheme(theme) {
    if (theme === 'light') {
        document.documentElement.setAttribute('data-theme', 'light');
        themeToggleBtn.innerHTML = '<span class="btn-label-desktop">🌙 Night</span><span class="btn-label-mobile">🌙</span>';
    } else {
        document.documentElement.removeAttribute('data-theme');
        themeToggleBtn.innerHTML = '<span class="btn-label-desktop">☀️ Light</span><span class="btn-label-mobile">☀️</span>';
    }
    localStorage.setItem('app_theme', theme);
}

applyTheme(localStorage.getItem('app_theme') || 'dark');

themeToggleBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
    applyTheme(currentTheme === 'light' ? 'dark' : 'light');
});

// Text-to-Speech
function updateAutoSpeakUI() {
    autoSpeakBtn.classList.toggle('active', autoSpeak);
    autoSpeakBtn.innerHTML = autoSpeak
        ? '<span class="btn-label-desktop">Auto Voice: On</span><span class="btn-label-mobile">🔊 On</span>'
        : '<span class="btn-label-desktop">Auto Voice: Off</span><span class="btn-label-mobile">🔊 Off</span>';
}

updateAutoSpeakUI();

autoSpeakBtn.addEventListener('click', () => {
    autoSpeak = !autoSpeak;
    localStorage.setItem('auto_speak', String(autoSpeak));
    updateAutoSpeakUI();
    if (!autoSpeak && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        resetActiveSpeakBtn();
    }
});

function resetActiveSpeakBtn() {
    if (activeSpeakBtn) {
        activeSpeakBtn.classList.remove('speaking');
        activeSpeakBtn.textContent = '🔊 Listen';
        activeSpeakBtn = null;
    }
}

function stripMarkdownForSpeech(text) {
    return String(text || '')
        .replace(/```[\s\S]*?```/g, ' code block ')
        .replace(/`([^`]+)`/g, '$1')
        .replace(/!\[.*?\]\(.*?\)/g, '')
        .replace(/\[([^\]]+)\]\(.*?\)/g, '$1')
        .replace(/[#>*_~|]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
}

function speakText(text, btn) {
    if (!('speechSynthesis' in window)) {
        alert('Text-to-Speech is not supported in this browser.');
        return;
    }
    const wasSameButton = activeSpeakBtn === btn && window.speechSynthesis.speaking;
    window.speechSynthesis.cancel();
    resetActiveSpeakBtn();
    if (wasSameButton) return;

    const cleanText = stripMarkdownForSpeech(text);
    if (!cleanText) return;

    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = 'en-IN';
    utterance.rate = 1;
    if (btn) {
        btn.classList.add('speaking');
        btn.textContent = '⏹ Stop';
        activeSpeakBtn = btn;
    }
    utterance.onend = resetActiveSpeakBtn;
    utterance.onerror = resetActiveSpeakBtn;
    window.speechSynthesis.speak(utterance);
}

function attachSpeakButton(messageDiv, text) {
    const bodyDiv = messageDiv.querySelector('.ai-message-body');
    if (!bodyDiv) return null;
    let btn = bodyDiv.querySelector('.speak-btn');
    if (!btn) {
        btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'speak-btn';
        btn.textContent = '🔊 Listen';
        bodyDiv.appendChild(btn);
    }
    btn.onclick = () => speakText(text, btn);
    return btn;
}

// Speech-to-Text
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

if (SpeechRecognition) {
    const recognition = new SpeechRecognition();
    recognition.lang = 'en-IN';
    recognition.interimResults = true;
    recognition.continuous = false;

    let isListening = false;
    let baseText = '';

    function resetMicState() {
        isListening = false;
        micBtn.classList.remove('listening');
        micBtn.title = 'Speak (Speech to Text)';
    }

    recognition.onstart = () => {
        isListening = true;
        baseText = userInput.value ? `${userInput.value} ` : '';
        micBtn.classList.add('listening');
        micBtn.title = 'Listening... Click to stop';
    };

    recognition.onresult = (event) => {
        let transcript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
            transcript += event.results[i][0].transcript;
        }
        userInput.value = (baseText + transcript).trimStart();
        userInput.style.height = 'auto';
        userInput.style.height = `${userInput.scrollHeight}px`;
        sendBtn.disabled = userInput.value.trim() === '';
    };

    recognition.onend = resetMicState;
    recognition.onerror = resetMicState;

    micBtn.addEventListener('click', () => {
        if (isListening) {
            recognition.stop();
        } else {
            if ('speechSynthesis' in window) {
                window.speechSynthesis.cancel();
                resetActiveSpeakBtn();
            }
            recognition.start();
        }
    });
} else {
    micBtn.title = 'Speech-to-Text not supported in this browser';
    micBtn.addEventListener('click', () => {
        alert('Speech-to-Text is not supported in this browser. Please use Chrome or Edge.');
    });
}

// DOM & formatting helpers
function appendMessageNode(text, sender, isLoading = false) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}`;

    if (sender === 'user') {
        messageDiv.innerHTML = `
            <div class="message-content">${escapeHTML(text)}</div>
            <div class="avatar user-avatar">U</div>
        `;
    } else {
        const contentHtml = isLoading ? escapeHTML(text) : renderMarkdown(text);
        messageDiv.innerHTML = `
            <div class="avatar ai-avatar">AI</div>
            <div class="ai-message-body">
                <div class="message-content">${contentHtml}</div>
            </div>
        `;
        if (!isLoading) {
            attachSpeakButton(messageDiv, text);
        }
    }

    chatMessages.appendChild(messageDiv);
    scrollToBottom();
    return messageDiv;
}

function renderHistory() {
    chatHistoryList.innerHTML = '';
    sessions.forEach((session) => {
        const item = document.createElement('div');
        item.className = `history-item ${session.id === currentSessionId ? 'active' : ''}`;
        item.textContent = session.title;
        item.onclick = () => loadSession(session.id);
        chatHistoryList.appendChild(item);
    });
}

function saveAndRefresh() {
    localStorage.setItem('chat_sessions', JSON.stringify(sessions));
    renderHistory();
}

function scrollToBottom() {
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function renderMarkdown(text) {
    if (typeof marked !== 'undefined' && marked.parse) {
        return marked.parse(text);
    }
    return escapeHTML(text).replace(/\n/g, '<br>');
}

function escapeHTML(str) {
    return str.replace(/[&<>'"]/g, (tag) => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        "'": '&#39;',
        '"': '&quot;'
    }[tag] || tag));
}

// Check passkey on load
(async function bootstrap() {
    if (!currentPasskey) {
        lockApp();
        return;
    }
    try {
        const res = await verifyPasskey(currentPasskey);
        if (res.ok) {
            unlockApp(currentPasskey);
        } else {
            lockApp();
        }
    } catch {
        lockApp('Unable to verify passkey with server.');
    }
})();
