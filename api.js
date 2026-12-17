// Загружает ответы бота и выбирает подходящий
export async function getAnswer(question) {
  const response = await fetch('./answers.json');
  if (!response.ok) {
    throw new Error(`Ошибка загрузки: ${response.status}`);
  }
  const data = await response.json();
  const text = question.toLowerCase();
  const topic = data.topics.find((item) =>
    item.keywords.some((word) => text.includes(word))
  );
  return topic ? topic.answer : data.default;
}
