type Props = {
  title?: string;
  children: React.ReactNode;
};

// Раздел внутри статьи: «Основная информация», «Примеры» и т. п.
export default function Subsection({ title = "Основная информация", children }: Props) {
  return (
    <section className="article__subsection">
      <h3 className="article__subsection-title">{title}</h3>
      <div className="article__subsection-content">{children}</div>
    </section>
  );
}

export function Text({ children }: { children: React.ReactNode }) {
  return <p className="article__subsection-text">{children}</p>;
}
