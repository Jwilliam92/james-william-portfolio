import "@fontsource/anton/latin-400.css";
import "@fontsource-variable/manrope";
import "@fontsource/ibm-plex-mono/latin-400.css";
import "./style.css";

export const metadata = {
  title: "James William | AI Engineer, Software e Dados",
  description:
    "Portfólio de James William em Recife. Projetos de inteligência artificial, dados e engenharia de software.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
