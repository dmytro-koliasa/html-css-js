import { inputVsButton } from "./input-vs-button";
import { queryselectorall } from "./queryselectorall";
import { elementqueryselectorall } from "./elementqueryselectorall";
import { queryselector } from "./queryselector";
import { elementqueryselector } from "./elementqueryselector";
import { nodelist } from "./nodelist";
import { htmlcollection } from "./htmlcollection";
import { xmlhttprequest } from "./xmlhttprequest";
import type { ArticleData } from "../types";

// Порядок здесь = порядок статей на странице и пунктов в меню
export const articles: ArticleData[] = [
  inputVsButton,
  queryselectorall,
  elementqueryselectorall,
  queryselector,
  elementqueryselector,
  nodelist,
  htmlcollection,
  xmlhttprequest,
];
