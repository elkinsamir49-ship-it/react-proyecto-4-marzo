import React from 'react'
import Saludo from './components/Saludo'
import MatematicasMagicas from './components/MatematicasMagicas'
import TarjetaUsuario from './components/TarjetaUsuario'
import BotonLike from './components/BotonLike'
import PostConEfecto from './components/PostConEfecto'

const App = () => {
  return (
    <div>
      <h1>Lista de jugadores</h1>
      <TarjetaUsuario nombre="Lucia" juegoFavorito="valorant"/>
      <TarjetaUsuario nombre="Marco" juegoFavorito="minecraft" />
      <TarjetaUsuario nombre="Sofia" juegoFavorito="elden ring" />
      
      
      <Saludo/>
      <MatematicasMagicas/>
      <TarjetaUsuario/>
      <BotonLike/>
      <PostConEfecto />
    </div>
  )
}

export default App

