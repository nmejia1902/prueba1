import "bootstrap/dist/css/bootstrap.min.css";
import "./globals.css";
import { TriviaProvider } from "./contex/TriviaContext";

export default function RootLayout({children,}: 
  {
  children: React.ReactNode;
  }) {
  return (
    <html lang="es">
      <body>
        <TriviaProvider>
          <header style ={{ padding:"10px", background:"#e5e7eb" }}>
            <h3>Trivia de las Guerra de las galaxias</h3>
          </header>
          <main style={{ padding: "20px" }}>{children}</main>
        </TriviaProvider>
      </body>
    </html>
  );
}
