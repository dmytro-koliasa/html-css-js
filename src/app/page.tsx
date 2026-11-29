import Article from "@/components/Article";
import Sidebar from "@/components/Sidebar";
import { articles } from "@/content/articles";

export default function Home() {
  return (
    <div className="main-wrapper">
      <Sidebar items={articles.map(({ id, title }) => ({ id, title }))} />
      <main className="content">
        <div className="wrapper">
          <header className="header">
            <h1 className="header__title">List of questions</h1>
          </header>
          <div className="articles">
            {articles.map(({ id, title, links, Body }) => (
              <Article key={id} id={id} title={title} links={links}>
                <Body />
              </Article>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
