import { useState } from "react";
import freeCodeCampLogo from "./img/freecodecamp-logo.png";
import "./App.css";
import Boton from "./componentes/Boton";
import Contador from "./componentes/Contador";

function App() {
  const [numClics, setNumClics] = useState(0);

  const incrementaContador = () => {
    setNumClics(numClics + 1);
    console.log("contador: " + numClics);
  };

  const reiniciarContador = () => {
    setNumClics(0);
  };

  return (
    <div className="App">
      <div className="freecodecamp-logo-contenedor">
        <img
          className="freecodecamp-logo"
          src={freeCodeCampLogo}
          alt="Logo de freeCodeCamp "
        />
      </div>
      <div className="contenedor-principal">
        <Contador numClics={numClics} />
        <Boton
          texto="Clic"
          esBotonDeClic={true}
          manejarClic={incrementaContador}
        />

        <Boton
          texto="Reiniciar"
          esBotonDeClic={false}
          manejarClic={reiniciarContador}
        />
      </div>
    </div>
  );
}

export default App;
