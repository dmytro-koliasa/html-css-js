import CodeBlock from "@/components/CodeBlock";
import type { ArticleData } from "../types";

function Body() {
  return (
    <>
      <section className="article__subsection">
        <h3 className="article__subsection-title">Основная информация</h3>{" "}
        <div className="article__subsection-content">
          <p className="article__subsection-text">
            <strong>XMLHttpRequest</strong> это <strong>API</strong>, который предоставляет клиенту
            функциональность для обмена данными между клиентом и сервером. Данный{" "}
            <strong>API</strong> предоставляет простой способ получения данных по ссылке{" "}
            <strong>без перезагрузки страницы</strong>. Это позволяет обновлять только часть
            веб-страницы не прерывая пользователя. XMLHttpRequest используется в AJAX запросах и
            особенно в single-page приложениях.
          </p>{" "}
          <p className="article__subsection-text">
            <strong>XMLHttpRequest может быть использован для получения любых типов данных</strong>,
            не только XML, и{" "}
            <strong>поддерживает протоколы помимо HTTP (включая file и ftp)</strong>.
          </p>{" "}
          <p className="article__subsection-text">
            Чтобы начать работать с XMLHttpRequest, выполните этот код:
          </p>{" "}
          <div className="article__subsection-content">
            <CodeBlock>{`var myRequest = new XMLHttpRequest();`}</CodeBlock>
          </div>{" "}
          <p className="article__subsection-text">
            <strong>open()</strong> чтобы инициализировать запрос:
          </p>{" "}
          <div className="article__subsection-content">
            <CodeBlock lang="ts">{`myRequest.open(DOMString method, DOMString url, optional boolean async, optional DOMString user, optional DOMString password)`}</CodeBlock>
          </div>{" "}
          <p className="article__subsection-text">
            <strong>XMLHttpRequest.responseType</strong> Свойство является перечислимым значением,
            которое <strong>возвращает тип ответа</strong>. Он также позволяет автору изменять тип
            ответа. <strong>Если значение не задано</strong>, будет использовано{" "}
            <strong>значение по умолчанию text</strong>. Установка значения responseType в
            «document» игнорируется, если выполняется в рабочей среде.
          </p>{" "}
          <p className="article__subsection-text">
            При настройке <strong>responseType</strong> на определенное значение автор должен
            убедиться, что сервер действительно отправляет ответ, совместимый с этим форматом. Если
            сервер возвращает данные, которые не совместимы с установленным responseType, значение
            response будет null. Кроме того, установка responseType для синхронных запросов вызовет
            исключение InvalidAccessError.
          </p>{" "}
          <p className="article__subsection-text">
            <strong>Поддерживаемые значения responseType</strong>:
          </p>{" "}
          <div className="article__subsection-content">
            <CodeBlock>{`"" - DOMString (this is the default value)

"arraybuffer" - ArrayBuffer

"blob" - Blob

"document" - Document

"json" - JSON

"text" - DOMString`}</CodeBlock>
          </div>{" "}
          <p className="article__subsection-text">
            <strong>setRequestHeader()</strong> Устанавливает значение заголовка HTTP-запроса. Вы
            должны вызвать setRequestHeader() <strong>после open(), но перед send()</strong>. Если{" "}
            <strong>данный метод вызывается несколько</strong> раз с одним и тем же заголовком, все{" "}
            <strong>значения объеденяются в один заголовок</strong> запроса.:
          </p>{" "}
          <div className="article__subsection-content">
            <CodeBlock lang="ts">{`myRequest.setRequestHeader(DOMString header, DOMString value)`}</CodeBlock>
          </div>{" "}
          <p className="article__subsection-text">
            Метод <strong>XMLHttpRequest.send()</strong> отправляет запрос.{" "}
            <strong>Если запрос асинхронный (каким он является по-умолчанию)</strong>, то{" "}
            <strong>возврат из данного метода</strong> происходит{" "}
            <strong>сразу после отправления запроса</strong>.{" "}
            <strong>Если запрос синхронный</strong>, то метод возвращает управление{" "}
            <strong>только после получения ответа</strong>. Метод <strong>send()</strong> принимает{" "}
            <strong>необязательные аргументы в тело запросов</strong>. Если метод запроса GET или
            HEAD, то аргументы игнорируются и тело запроса устанавливается в null.
          </p>{" "}
          <p className="article__subsection-text">
            Если заголовок Accept не был задан с помощью setRequestHeader(), будет отправлено
            значение Accept по-умолчанию */*.
          </p>{" "}
          <div className="article__subsection-content">
            <CodeBlock>{`XMLHttpRequest.send(body)`}</CodeBlock>
          </div>
        </div>
      </section>{" "}
      <section className="article__subsection">
        <h3 className="article__subsection-title">Примеры:</h3>{" "}
        <div className="article__subsection-content">
          <CodeBlock>{`const url = 'https://jsonplaceholder.typicode.com/todos';

function promise(method, url, body = null){
   return new Promise((resolve, reject)=>{
      const xhr = new XMLHttpRequest();
      
      xhr.open(method, url);

      xhr.responseType = 'json';
      xhr.setRequestHeader('Content-Type', 'application/json');

      xhr.onerror = ()=>{
      reject(xhr.response);
      };

      xhr.onload = ()=>{
      if(xhr.status >= 400){
         reject(xhr.response)
      } else {
         resolve(xhr.response);
      }
      };

      xhr.send(JSON.stringify(body));
   });
}

const body = {
   id: '250',
   name: 'test name'
};

promise('POST', url, body)
   .then(data => console.log(data))
   .catch(error => console.log(error));

promise('GET', url)
   .then(data => console.log(data))
   .catch(error => console.log(error));`}</CodeBlock>
        </div>
      </section>
    </>
  );
}

export const xmlhttprequest: ArticleData = {
  id: "xmlhttprequest",
  title: "XMLHttpRequest",
  links: [
    {
      href: "https://developer.mozilla.org/ru/docs/Web/API/XMLHttpRequest",
      label: (
        <>
          Читать про <strong>XMLHttpRequest</strong> на developer.mozilla.org
        </>
      ),
    },
  ],
  Body,
};
