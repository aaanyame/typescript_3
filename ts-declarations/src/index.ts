// Импортируем функцию getPosts из папки Posts,
// чтобы получать список постов из API
import { getPosts } from './Posts';

// Импортируем функцию greet из модуля LegacyModule,
// чтобы вывести приветствие
import { greet } from './LegacyModule';

// Импортируем библиотеку lodash для работы с данными,
// здесь будем использовать функцию capitalize
import _ from 'lodash';

// Создаём асинхронную функцию main — основная точка запуска программы
async function main() {
  // Выводим приветствие в консоль
  console.log(greet('TypeScript'));

  // Получаем список постов из API
  const posts = await getPosts();

  // Выводим полученные посты в консоль
  console.log('Posts:', posts);

  // Берём заголовок первого поста и делаем первую букву заглавной
  const firstPostTitle = _.capitalize(posts[0].title);

  // Выводим изменённый заголовок первого поста в консоль
  console.log('First post title:', firstPostTitle);
}

// Вызываем функцию main, чтобы запустить программу
main();
