// Экспортируем функцию greet, чтобы её можно было использовать в других файлах
export function greet(name: string): string {
  // Функция возвращает строку "Hello, <имя>!"
  return `Hello, ${name}!`;
}
