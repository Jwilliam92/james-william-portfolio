import "@fontsource/anton/latin-400.css";
import "@fontsource-variable/manrope";
import "@fontsource/ibm-plex-mono/latin-400.css";
import "./style.css";

export const metadata = {
  title: "James William | Inteligência Artificial e Dados",
  description:
    "Portfólio de James William, analista de sistemas e dados em Recife. Projetos de IA generativa, visão computacional e engenharia de software.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
