import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Article from "@/components/Article";
import ScrollPreloader from "@/components/ScrollPreloader";
import Sidebar from "@/components/Sidebar";
import { categories, categoryHref } from "@/content/articles";

type Props = {
  params: Promise<{ section?: string[] }>;
};

// Статический экспорт: все страницы известны заранее
export const dynamicParams = false;

export function generateStaticParams() {
  return categories.map((category, index) => ({ section: index ? [category.slug] : [] }));
}

async function findCategory(params: Props["params"]) {
  const { section } = await params;
  return section ? categories.find((category) => category.slug === section[0]) : categories[0];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const category = await findCategory(params);
  return category && category !== categories[0] ? { title: category.title } : {};
}

export default async function SectionPage({ params }: Props) {
  const category = await findCategory(params);
  if (!category) notFound();

  return (
    <div className="main-wrapper">
      <Sidebar
        currentHref={categoryHref(category)}
        sections={categories.map((item) => ({
          title: item.title,
          href: categoryHref(item),
          // в клиентский компонент передаём только то, что нужно меню
          items: item.articles.map(({ id, title }) => ({ id, title })),
        }))}
      />
      {/* key: на новой странице прокрутка начинается сначала */}
      <main key={category.slug} className="content">
        <div className="wrapper">
          <header className="header">
            <h1 className="header__title">List of questions</h1>
          </header>
          <div className="articles">
            {category.articles.map(({ id, title, links, Body }) => (
              <Article key={id} id={id} title={title} links={links}>
                <Body />
              </Article>
            ))}
          </div>
        </div>
      </main>
      <ScrollPreloader />
    </div>
  );
}
