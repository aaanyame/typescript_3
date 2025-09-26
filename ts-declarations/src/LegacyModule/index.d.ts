// Объявляем модуль с именем 'LegacyModule'
declare module 'LegacyModule' {

  // Указываем, что модуль экспортирует функцию greet,
  // которая принимает строку (name) и возвращает строку
  export function greet(name: string): string;
}
