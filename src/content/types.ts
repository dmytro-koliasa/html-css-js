import type { ComponentType, ReactNode } from "react";

export type ArticleData = {
  /** Якорь статьи и ссылки в меню */
  id: string;
  title: string;
  links: { href: string; label: ReactNode }[];
  /** Разделы статьи (без блока ссылок) */
  Body: ComponentType;
};
