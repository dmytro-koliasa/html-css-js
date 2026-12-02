import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Простой путь:</strong> <strong>настроить готовые правила</strong> с нужными
          параметрами, например no-restricted-syntax и no-restricted-imports в ESLint, а также
          запрещённые свойства в stylelint.
        </Text>
        <Text>
          <strong>Собственное правило ESLint</strong> это объект с <strong>meta</strong> и функцией{" "}
          <strong>create(context)</strong>, которая возвращает обработчики для типов узлов дерева
          (AST). Правило оформляют <strong>плагином</strong>.
        </Text>
        <Text>
          <strong>Stylelint:</strong> собственные правила как <strong>плагины</strong> через
          stylelint.createPlugin.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`// my-rule.js
export default {
   meta: { type: "problem", messages: { noConsole: "Не используйте console.log" } },
   create(context) {
      return {
         CallExpression(node) {
            const callee = node.callee;
            if (callee.type === "MemberExpression" && callee.object.name === "console") {
               context.report({ node, messageId: "noConsole" });
            }
         },
      };
   },
};`}</CodeBlock>
        <CodeBlock>{`// eslint.config.js
import myRule from "./my-rule.js";

export default [
   { plugins: { local: { rules: { "no-console-use": myRule } } }, rules: { "local/no-console-use": "error" } },
];`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const frontendToolingCustomLintRules: ArticleData = {
  id: "custom-lint-rules",
  title: "Собственные правила линтера",
  links: [
    readAbout("собственные правила ESLint", "https://eslint.org/docs/latest/extend/custom-rules"),
    readAbout("плагины stylelint", "https://stylelint.io/developer-guide/plugins"),
  ],
  Body,
};
