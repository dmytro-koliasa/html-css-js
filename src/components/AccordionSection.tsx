"use client";

import { useRef } from "react";

type Props = {
  title: string;
  /** Разделы с одной группой открываются по одному */
  group?: string;
  defaultOpen?: boolean;
  /** Подсветить заголовок: внутри раздела находится активный пункт */
  active?: boolean;
  children: React.ReactNode;
};

// Раскрытие и схлопывание разделов идёт анимацией, поэтому положение заголовка меняется
// ещё чуть дольше неё
const PIN_DURATION_MS = 450;

function scrollParent(element: HTMLElement) {
  for (let parent = element.parentElement; parent; parent = parent.parentElement) {
    const { overflowY } = getComputedStyle(parent);
    if (overflowY === "auto" || overflowY === "scroll") return parent;
  }
  return null;
}

// Прокручивает меню так, чтобы заголовок встал к верхней границе видимой области, и удерживает
// его там, пока соседний раздел схлопывается, а этот раскрывается
function pinToTop(summary: HTMLElement) {
  const parent = scrollParent(summary);
  if (!parent) return;

  let cancelled = false;
  const cancel = () => (cancelled = true);
  // если человек сам начал листать, не мешаем ему
  parent.addEventListener("wheel", cancel, { once: true, passive: true });
  parent.addEventListener("touchstart", cancel, { once: true, passive: true });

  const start = performance.now();
  const step = () => {
    const offset = summary.getBoundingClientRect().top - parent.getBoundingClientRect().top;
    if (Math.abs(offset) > 0.5) parent.scrollTop += offset;

    if (!cancelled && performance.now() - start < PIN_DURATION_MS) {
      requestAnimationFrame(step);
    } else {
      parent.removeEventListener("wheel", cancel);
      parent.removeEventListener("touchstart", cancel);
    }
  };
  step();
}

// Раздел аккордеона на нативном <details>: клавиатура и скринридеры работают без своего кода
export default function AccordionSection({ title, group, defaultOpen, active, children }: Props) {
  // прокручиваем только после действия человека, а не при первой отрисовке открытого раздела
  const openedByUser = useRef(false);

  return (
    <details
      className={active ? "accordion accordion_active" : "accordion"}
      name={group}
      open={defaultOpen}
      onToggle={(event) => {
        const details = event.currentTarget;
        const summary = details.querySelector("summary");
        if (details.open && openedByUser.current && summary) pinToTop(summary);
        openedByUser.current = false;
      }}
    >
      <summary
        className="accordion__title"
        onClick={(event) => {
          openedByUser.current = !event.currentTarget.parentElement?.hasAttribute("open");
        }}
      >
        {title}
      </summary>
      <div className="accordion__content">{children}</div>
    </details>
  );
}
