import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Колбэк</strong> это функция, переданная другой функции, чтобы та{" "}
          <strong>вызвала её позже</strong>: по готовности данных, по событию, по таймеру.
        </Text>
        <Text>
          <strong>Callback hell</strong> («ад колбэков», «пирамида судьбы»): зависимые асинхронные
          шаги, <strong>вложенные друг в друга</strong>. Код уезжает вправо, трудно читать и
          обрабатывать ошибки.
        </Text>
        <Text>
          <strong>Проблемы:</strong> сложная обработка ошибок, потеря контроля (кто и сколько раз
          вызовет колбэк).
        </Text>
        <Text>
          <strong>Как избежать:</strong> <strong>промисы</strong>, <strong>async/await</strong>,
          именованные функции вместо анонимных.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`// skip: функции вымышленные
// пирамида
getUser(1, (user) => {
   getOrders(user, (orders) => {
      getItems(orders[0], (items) => {
         console.log(items);
      });
   });
});

// то же через async/await
async function show() {
   const user = await getUser(1);
   const orders = await getOrders(user);
   console.log(await getItems(orders[0]));
}`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const javascriptAdvancedCallbacks: ArticleData = {
  id: "callbacks",
  title: "Колбэки и callback hell",
  links: [
    readAbout("колбэки", "https://developer.mozilla.org/en-US/docs/Glossary/Callback_function"),
  ],
  Body,
};
