import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div>
        <h1 className="title">Panel de Supervivencia</h1>
      <div className="cards">

        <div className="card">
          <h3>🍖 Comida</h3>
          <p>Stock: 12 días</p>
        </div>

        <div className="card">
          <h3>💧 Agua</h3>
          <p>Stock: 8 días</p>
        </div>

        <div className="card danger">
          <h3>⚠️ Amenazas</h3>
          <p>Walkers detectados</p>
        </div>

      </div>

    </div> 
  );
}
