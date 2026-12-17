// Хранит историю чата в localStorage
const KEY = 'chat-history';

export function loadHistory() {
  try {
    const history = JSON.parse(localStorage.getItem(KEY));
    return Array.isArray(history) ? history : [];
  } catch {
    return [];
  }
}

export function saveHistory(history) {
  try {
    localStorage.setItem(KEY, JSON.stringify(history));
  } catch (error) {
    console.error('Не удалось сохранить историю', error);
  }
}
