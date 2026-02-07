"use client";

import{ useEffect, useState } from"react";
import{ useRouter } from"next/navigation";
import{ useTrivia } from"./contex/TriviaContext";

type Pregunta = {
  idPregunas: string;
  DescripcionPregunta: string;
  opcionRespuesta1: boolean;
  opcionRespuesta2: boolean;
  respuestaCorrecta: boolean;
  puntajePregunta: number;
};

export default function Page() {
  const[
    preguntas,setPreguntas] = useState<Pregunta[]>([]);
  const[
    indiceActual,setIndiceActual] = useState (0);
  const[
    respuestaSeleccionada,setRespuestaSeleccionada] = useState <boolean | null> (null);
  const[
    mostrarResultado,setMostrarResultado] = useState(false);
  const {sumarPuntaje} = useTrivia();
  const router = useRouter ();

  useEffect(() => {
    const preguntasSimuladas: Pregunta[] = [
      {
        idPregunas: "1",
        DescripcionPregunta: "Luke sky woker es el hijo de Dark vader?",
        opcionRespuesta1: true,
        opcionRespuesta2: false,
        respuestaCorrecta: true,
        puntajePregunta: 1,
      },
      {
        idPregunas: "2",
        DescripcionPregunta: "La primera Orden pertenece al bando de los malos?",
        opcionRespuesta1: true,
        opcionRespuesta2: false,
        respuestaCorrecta: true,
        puntajePregunta: 1,
      },
      {
        idPregunas: "3",
        DescripcionPregunta: "Kilo Ren es Hijo de Han Solo?",
        opcionRespuesta1: true,
        opcionRespuesta2: false,
        respuestaCorrecta: true,
        puntajePregunta: 1,
      },
    ];

    setPreguntas(preguntasSimuladas);
  }, []);

  if(preguntas.length === 0) return<p>Cargando preguntas</p>;

  const preguntaActual = preguntas[indiceActual];

  const seleccionarRespuesta = (valor: boolean) => {
    setRespuestaSeleccionada(valor);
    setMostrarResultado(true);

    if (valor === preguntaActual.respuestaCorrecta) {
      sumarPuntaje(preguntaActual.puntajePregunta);
    }
  };

  const siguientePregunta = () => {
    setRespuestaSeleccionada(null);
    setMostrarResultado(false);

    if (indiceActual + 1 < preguntas.length) {
      setIndiceActual((prev) => prev + 1);
    } else {
      router.push("/resultados");
    }
  };

  return (
    <div>
      <h2>{preguntaActual.DescripcionPregunta}</h2>

      <button className="btn btn-outline-success" 
        onClick={() => seleccionarRespuesta(true)}>
        Verdadero
      </button>

      <button className="btn btn-outline-danger" 
        onClick={() => seleccionarRespuesta(false)}>
        Falso
      </button>

      {mostrarResultado && (
        <div>
          <p>
            {respuestaSeleccionada === preguntaActual.respuestaCorrecta
              ? "Respuesta correcta !!"
              : "Fallaste"}
          </p>

          <button className="btn btn-primary" 
            onClick={siguientePregunta}>
            Siguiente pregunta
          </button>
        </div>
      )}
    </div>
  );
}
