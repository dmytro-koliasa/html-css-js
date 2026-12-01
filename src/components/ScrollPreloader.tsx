"use client";

import { useEffect, useState } from "react";

// Сколько ждать без событий прокрутки, чтобы считать переход законченным
const IDLE_MS = 150;

// Спиннер на время плавной прокрутки после клика по ссылке-якорю.
// При обычной прокрутке пользователем не показывается
export default function ScrollPreloader() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    let isNavigating = false;
    let timer: number | undefined;

    const finishLater = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        isNavigating = false;
        setIsVisible(false);
      }, IDLE_MS);
    };

    const onClick = (event: MouseEvent) => {
      if (!(event.target as Element).closest('a[href^="#"]')) return;
      // без анимаций переход мгновенный, и спиннер только мигал бы
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      isNavigating = true;
      finishLater(); // если уже на месте и прокрутки не будет
    };

    const onScroll = (event: Event) => {
      const isContent = (event.target as Element).classList?.contains("content");
      if (!isNavigating || !isContent) return;
      setIsVisible(true);
      finishLater();
    };

    document.addEventListener("click", onClick);
    document.addEventListener("scroll", onScroll, { capture: true, passive: true });
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("click", onClick);
      document.removeEventListener("scroll", onScroll, { capture: true });
    };
  }, []);

  return (
    <div className={isVisible ? "preloader preloader_visible" : "preloader"} aria-hidden="true">
      <span className="preloader__spinner" />
    </div>
  );
}
