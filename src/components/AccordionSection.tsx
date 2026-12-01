type Props = {
  title: string;
  /** Разделы с одной группой открываются по одному */
  group?: string;
  defaultOpen?: boolean;
  /** Подсветить заголовок: внутри раздела находится активный пункт */
  active?: boolean;
  children: React.ReactNode;
};

// Раздел аккордеона на нативном <details>: клавиатура и скринридеры работают без своего кода
export default function AccordionSection({ title, group, defaultOpen, active, children }: Props) {
  return (
    <details
      className={active ? "accordion accordion_active" : "accordion"}
      name={group}
      open={defaultOpen}
    >
      <summary className="accordion__title">{title}</summary>
      <div className="accordion__content">{children}</div>
    </details>
  );
}
