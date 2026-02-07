"use client";
import { useRouter } from "next/navigation";
import { useTrivia } from "../contex/TriviaContext";

export default function ResultsPage() {
  const {puntaje, preguntasRespondidas,reiniciarJuego }=useTrivia();
  const router=useRouter();
  const reiniciar = () => {
    reiniciarJuego();
    router.push("/");
};
return (
    <div>
      <h2>Resultados</h2>
      <p>Puntuacion: {puntaje}</p>
      <p>Preguntas contestadas {preguntasRespondidas}</p>

      <button  className="btn btn-secondary" 
        onClick={reiniciar}>Reiniciar
      </button>
    </div>
  );
}
