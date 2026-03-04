import React, { useEffect, useState } from 'react'

const PostConEfecto = () => {
    const [mensajes,setMensajes] = useState(0);
    useEffect(() =>{
        document.title = `Tienes ${mensajes}mensajes nuevos`;

    },[mensajes]);
  return (
    <div>
      <h2>Bandeja de entrada</h2>
      <p>mensaje sin leer:{mensajes} </p>
      <button onClick={() => setMensajes(mensajes + 1)} >Recibir nuenvo mensaje 

      </button>
    </div>
  )
}

export default PostConEfecto
