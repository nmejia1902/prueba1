"use client";

import {createContext,useContext,useState,ReactNode} from "react";
    type TriviaContextType ={
    puntaje:number;
    preguntasRespondidas:number;
    sumarPuntaje: (puntos:number) =>void;
    reiniciarJuego: ()=> void;
};

const TriviaContext =createContext <TriviaContextType>({} as TriviaContextType
);
export function TriviaProvider({ children }:{children:ReactNode})
{
  const [puntaje,setPuntaje] =useState (0);
  const [preguntasRespondidas,setPreguntasRespondidas]=useState(0);
  const sumarPuntaje=(puntos: number) => 
    {
    setPuntaje((prev) => prev + puntos);
    setPreguntasRespondidas((prev) =>prev+1);
    };
  const reiniciarJuego =()=>
    {
    setPuntaje (0);
    setPreguntasRespondidas (0);
    };

  return (
    <TriviaContext.Provider
    value={{
    puntaje,
    preguntasRespondidas,
    sumarPuntaje,
    reiniciarJuego,
    }}
    >{children}
    </TriviaContext.Provider>
  );
}

export function useTrivia () 
{
  const context =useContext (TriviaContext);
  return context;
}
