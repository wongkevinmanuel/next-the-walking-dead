import Image from 'next/image'
import React from 'react'

export const metadata = {
  title: 'About',
  description: 'SEO description',
  keywords: ['About Page',"Kevin", "Informacion", '...']
}

export default function aboutPage () {
  
  return (
    <div className="about-container">

  <section className="hero">
    <h1 className="title">About Survivors</h1>
    <p className="subtitle">
      En un mundo destruido, solo los más fuertes sobreviven.
    </p>
  </section>

  <section className="characters">
 
    <div className="card">
      <Image 
        src="/what-rick.jpg" 
        alt="Rick Grimes"
        className="character-img"
        width={50}
        height={50}
      />
      <h2>Rick Grimes</h2>
      <p>
        Líder del grupo, estratega y símbolo de esperanza en medio del caos.
      </p>
    </div>
 
    <div className="card">
      <Image 
        src="/DarylSurvive.webp" 
        alt="Daryl Dixon"
        className="character-img"
        width={50}
        height={50}
      />
      <h2>Daryl Dixon</h2>
      <p>
        Cazador experto y guerrero silencioso, clave para la supervivencia.
      </p>
    </div>

  </section>

</div>
  )
}
