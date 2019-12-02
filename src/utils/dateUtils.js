// Форматирование даты и времени
export const formatTime = (ts) => new Date(ts).toLocaleTimeString('ru-RU');
export const formatDate = (ts) => new Date(ts).toLocaleDateString('ru-RU');
