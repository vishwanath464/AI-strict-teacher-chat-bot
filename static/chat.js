const form = document.querySelector('#chat-form');
const input = document.querySelector('#message-input');
const conversation = document.querySelector('#conversation');
const sendButton = document.querySelector('#send-button');
const clearButton = document.querySelector('#clear-chat');
const history = [];

function addMessage(role, content, { typing = false } = {}) {
  document.querySelector('#welcome')?.remove();

  const row = document.createElement('div');
  row.className = `message ${role}`;

  const avatar = document.createElement('div');
  avatar.className = 'avatar';
  avatar.textContent = role === 'user' ? 'Y' : 'T';
  avatar.setAttribute('aria-hidden', 'true');

  const bubble = document.createElement('div');
  bubble.className = 'bubble';

  if (typing) {
    bubble.setAttribute('aria-label', 'Teacher is thinking');
    bubble.innerHTML = '<span class="typing"><i></i><i></i><i></i></span>';
  } else {
    bubble.textContent = content;
  }

  row.append(avatar, bubble);
  conversation.append(row);
  conversation.scrollTop = conversation.scrollHeight;
  return row;
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  const message = input.value.trim();
  if (!message || sendButton.disabled) return;

  addMessage('user', message);
  input.value = '';
  input.style.height = 'auto';
  sendButton.disabled = true;

  const waiting = addMessage('assistant', '', { typing: true });

  try {
    const response = await fetch('/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message, history }),
    });

    const data = await response.json();
    waiting.remove();

    if (!response.ok) {
      throw new Error(data.error || 'Something went wrong.');
    }

    addMessage('assistant', data.reply);
    history.push(
      { role: 'user', content: message },
      { role: 'assistant', content: data.reply }
    );
  } catch (error) {
    waiting.remove();
    addMessage('assistant', error.message || 'Could not connect. Please try again.');
  } finally {
    sendButton.disabled = false;
    input.focus();
  }
});

input.addEventListener('input', () => {
  input.style.height = 'auto';
  input.style.height = `${Math.min(input.scrollHeight, 150)}px`;
});

input.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' && !event.shiftKey) {
    event.preventDefault();
    form.requestSubmit();
  }
});

clearButton.addEventListener('click', () => {
  history.length = 0;
  conversation.replaceChildren();

  const welcome = document.createElement('div');
  welcome.className = 'welcome';
  welcome.id = 'welcome';
  welcome.innerHTML =
    '<div class="welcome-icon" aria-hidden="true">✦</div>' +
    '<h2>What are we learning today?</h2>' +
    '<p>Ask a question. I’ll help you work through it.</p>';

  conversation.append(welcome);
  input.focus();
});