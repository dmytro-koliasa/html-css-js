import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Приватные поля и методы</strong> начинаются с <strong>#</strong> и{" "}
          <strong>доступны только внутри класса</strong>. Снаружи обращение это синтаксическая
          ошибка, а подклассам они тоже недоступны.
        </Text>
        <Text>
          <strong>Отличие от соглашения _name:</strong> это не договорённость, а{" "}
          <strong>настоящая защита</strong>.
        </Text>
        <Text>
          <strong>Статические приватные</strong> члены тоже есть. Проверить наличие приватного поля
          у объекта можно выражением <strong>#field in obj</strong>.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`class Account {
   #balance = 0;

   #log(msg) {
      return "log:" + msg;
   }

   deposit(n) {
      this.#balance += n;
      return this.#log(this.#balance);
   }

   static isAccount(o) {
      return #balance in o;
   }
}

const a = new Account();
console.log(a.deposit(5));                // log:5
console.log(a.balance, a["#balance"]);    // undefined undefined
console.log(Account.isAccount(a));        // true
console.log(Account.isAccount({}));       // false`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const javascriptAdvancedPrivateMembers: ArticleData = {
  id: "private-members",
  title: "Приватные поля и методы",
  links: [
    readAbout(
      "приватные элементы",
      "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes/Private_elements",
    ),
  ],
  Body,
};
