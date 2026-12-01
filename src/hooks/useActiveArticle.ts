import { useEffect, useState } from "react";

// Статья считается активной, когда её начало поднялось выше этой отметки от верха экрана
const ACTIVE_LINE = 100;

// Возвращает id статьи, которую сейчас читают. ids идут в порядке статей на странице
export function useActiveArticle(ids: string[]) {
  const [activeId, setActiveId] = useState(ids[0]);
  const key = ids.join(" ");

  useEffect(() => {
    const elements = key.split(" ").flatMap((id) => document.getElementById(id) ?? []);

    const update = () => {
      const last = elements.at(-1);
      if (!last) return;
      // в самом низу страницы последняя статья может не дотянуться до отметки
      const atBottom = last.getBoundingClientRect().bottom <= window.innerHeight + 1;
      const passed = elements.filter((el) => el.getBoundingClientRect().top <= ACTIVE_LINE);
      setActiveId((atBottom ? last : (passed.at(-1) ?? elements[0])).id);
    };

    update();
    // capture: прокручивается не окно, а блок .content, и его scroll не всплывает
    document.addEventListener("scroll", update, { capture: true, passive: true });
    window.addEventListener("resize", update);
    return () => {
      document.removeEventListener("scroll", update, { capture: true });
      window.removeEventListener("resize", update);
    };
  }, [key]);

  return activeId;
}
