// Всё, что меняет страницу
export const form = document.querySelector('#form');
export const input = document.querySelector('#input');
export const clearButton = document.querySelector('#clear');
const sendButton = document.querySelector('#send');
const messages = document.querySelector('#messages');
const typing = document.querySelector('#typing');
const errorText = document.querySelector('#error');

export function showMessage({ author, text }) {
  const element = document.createElement('div');
  element.className = `message message--${author}`;
  element.textContent = text; // textContent защищает от вставки HTML
  messages.append(element);
  messages.scrollTop = messages.scrollHeight;
}

export function clearMessages() {
  messages.replaceChildren();
}

export function setTyping(isTyping) {
  typing.hidden = !isTyping;
  input.disabled = isTyping;
  sendButton.disabled = isTyping;
  clearButton.disabled = isTyping;
}

export function showError(text) {
  errorText.textContent = text;
}
