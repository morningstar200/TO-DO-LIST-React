import React from "react"
import { useState } from "react"
function Compteur(){
    const [count,setcount]=useState(0)
      function change(){
          return  setcount(count+1)
      }

      return <>
        <p>compteur : {count}</p>
        <button onClick={change}>Ajouter</button>
      </>
}

export default Compteur;