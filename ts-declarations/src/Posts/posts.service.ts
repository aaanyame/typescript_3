// Импортируем библиотеку axios для выполнения HTTP-запросов
import axios from 'axios';

// Импортируем интерфейс IPost для типизации данных постов
import { IPost } from './posts.interface';

// Экспортируем асинхронную функцию getPosts,
// которая будет получать список постов из API
export async function getPosts(): Promise<IPost[]> {
  // Отправляем GET-запрос на указанный адрес и указываем,
  // что ожидаем массив объектов типа IPost
  const response = await axios.get<IPost[]>(
    'https://jsonplaceholder.typicode.com/posts'
  );

  // Возвращаем данные из ответа (массив постов)
  return response.data;
}
