import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Dependency Injection (DI)</strong> это приём: объект{" "}
          <strong>получает свои зависимости снаружи</strong>, а не создаёт их сам.
        </Text>
        <Text>
          <strong>Плюсы:</strong> зависимость легко <strong>подменить в тестах</strong> (заглушка),
          код меньше привязан к конкретным реализациям, проще менять поведение.
        </Text>
        <Text>
          <strong>Способы:</strong> через <strong>конструктор</strong>, через параметры функции,
          через свойство. В больших фреймворках зависимостями управляет{" "}
          <strong>DI-контейнер</strong> (например, в Angular).
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`class UserService {
   constructor(http) {
      this.http = http;                     // зависимость пришла снаружи
   }
   load(id) {
      return this.http.get("/users/" + id);
   }
}

// в тесте подставляем заглушку вместо настоящих запросов
const fakeHttp = { get: (url) => "GET " + url };
console.log(new UserService(fakeHttp).load(1));    // GET /users/1`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const javascriptAdvancedDependencyInjection: ArticleData = {
  id: "dependency-injection",
  title: "Внедрение зависимостей",
  links: [readAbout("Dependency injection", "https://refactoring.guru/ru/design-patterns")],
  Body,
};
