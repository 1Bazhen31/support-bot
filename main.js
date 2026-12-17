import { getAnswer } from './api.js';
import { loadHistory, saveHistory } from './storage.js';
import { form, input, clearButton, showMessage, clearMessages, setTyping, showError } from './ui.js';

const MAX_LENGTH = 300;
const DELAY = 1200;
const GREETING = { author: 'bot', text: 'Здравствуйте! Спросите про заказ, доставку, оплату или возврат.' };

let history = loadHistory();

function addMessage(author, text) {
  const message = { author, text };
  history.push(message);
  saveHistory(history);
  showMessage(message);
}

function validate(text) {
  if (!text) return 'Введите сообщение.';
  if (text.length > MAX_LENGTH) return `Сообщение длиннее ${MAX_LENGTH} символов.`;
  return '';
}

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Событие submit срабатывает и от кнопки, и от клавиши Enter
form.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (input.disabled) return;

  const text = input.value.trim();
  const problem = validate(text);
  showError(problem);
  if (problem) return;

  addMessage('user', text);
  input.value = '';
  setTyping(true);

  try {
    await wait(DELAY);
    addMessage('bot', await getAnswer(text));
  } catch (error) {
    console.error(error);
    showError('Не удалось получить ответ. Проверьте соединение и отправьте сообщение ещё раз.');
  } finally {
    setTyping(false);
    input.focus();
  }
});

clearButton.addEventListener('click', () => {
  history = [];
  saveHistory(history);
  clearMessages();
  showError('');
  showMessage(GREETING);
});

showMessage(GREETING);
history.forEach(showMessage);
