import React from 'react'

const MatematicasMagicas = () => {
    const nombre = "Alex";
    const edad = 17;
    const anioNacimiento = 2024 - edad;
  return (
    <div className='tarjeta'>
      <h2>perfil de {nombre}</h2>
      <p>si tienes {edad} años, naciste aproximadamente en {anioNacimiento}. </p>
      <p>¿Cuanto es 5 por 5? ¡Es {5 * 5} ! </p>
    </div>
  )
}

export default MatematicasMagicas
