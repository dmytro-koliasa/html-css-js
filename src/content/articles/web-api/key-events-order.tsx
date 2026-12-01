import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Порядок:</strong> <strong>keydown</strong>, затем (устаревший{" "}
          <strong>keypress</strong>), <strong>beforeinput</strong>, <strong>input</strong> (для
          полей ввода), затем <strong>keyup</strong>.
        </Text>
        <Text>
          <strong>Удержание клавиши:</strong> keydown повторяется, у него{" "}
          <strong>event.repeat</strong> равно true, а keyup один при отпускании.
        </Text>
        <Text>
          <strong>keypress устарел</strong>, не используйте. Различайте <strong>event.key</strong>{" "}
          (значение: «a», «Enter») и <strong>event.code</strong> (физическая клавиша: «KeyA»).
        </Text>
        <Text>
          <strong>Ввод через IME</strong> (китайский, японский) дополнительно порождает события
          composition.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`// skip: нужен реальный ввод
const input = document.querySelector("input");

for (const type of ["keydown", "beforeinput", "input", "keyup"]) {
   input.addEventListener(type, (e) => console.log(type, e.key ?? e.data));
}
// при нажатии «a»: keydown a, beforeinput a, input a, keyup a`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webApiKeyEventsOrder: ArticleData = {
  id: "key-events-order",
  title: "Порядок событий клавиатуры",
  links: [
    readAbout("keydown", "https://developer.mozilla.org/en-US/docs/Web/API/Element/keydown_event"),
  ],
  Body,
};
