// Ссылка в блоке «Ссылки» в том же виде, что и у остальных статей
export const readAbout = (topic: string, href: string) => ({
  href,
  label: (
    <>
      Читать про <strong>{topic}</strong> на {new URL(href).hostname}
    </>
  ),
});
