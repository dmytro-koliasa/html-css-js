import type { ArticleData } from "../types";

function Body() {
  return (
    <>
      <section className="article__subsection">
        <h3 className="article__subsection-title">Основные отличия</h3>{" "}
        <div className="article__subsection-content">
          <p className="article__subsection-text">
            Тег <strong>&lt;button&gt;</strong> по умолчанию имеет <strong>type="submit"</strong> и
            он отправляет форму.
          </p>{" "}
          <p className="article__subsection-text">
            Тег <strong>&lt;input&gt;</strong> по умолчанию имеет <strong>type="text"</strong> и
            чтобы это была кнопка отправляющая форму тег должен иметь <strong>type="submit"</strong>
          </p>{" "}
          <p className="article__subsection-text">
            Чтобы убрать у тегов <strong>&lt;input&gt;</strong> и <strong>&lt;button&gt;</strong>{" "}
            предопределенное поведение они должны иметь <strong>type="button"</strong> <br /> (It
            can have client-side scripts associated with the element's events, which are triggered
            when the events occur.)
          </p>{" "}
          <p className="article__subsection-text">
            Если у тегов <strong>&lt;input&gt;</strong> и <strong>&lt;button&gt;</strong> назначен{" "}
            <strong>form="id-of-related-form-to-submit"</strong> и <strong>type="submit"</strong>,
            то кнопки могут лежать в любом месте документа и при этом отправлять форму у которой{" "}
            <strong>id="id-of-related-form-to-submit"</strong>
          </p>
        </div>
      </section>
    </>
  );
}

export const inputVsButton: ArticleData = {
  id: "input-vs-button",
  title: "Tag input vs tag button",
  links: [
    {
      href: "https://developer.mozilla.org/ru/docs/Web/HTML/Element/button",
      label: (
        <>
          Читать про тег <strong>button</strong> на developer.mozilla.org
        </>
      ),
    },
    {
      href: "https://developer.mozilla.org/ru/docs/Web/HTML/Element/Input",
      label: (
        <>
          Читать про тег <strong>input</strong> на developer.mozilla.org
        </>
      ),
    },
  ],
  Body,
};
