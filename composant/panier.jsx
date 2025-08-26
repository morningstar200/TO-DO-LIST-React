import React from "react";
import { useState } from "react";
function Panier(){
    let tab=["lait","sucre","sel"]
    const [produit,setproduit]=useState(tab);
    function ajouter(){
        return setproduit([...produit,"oeuf"])

    }
    function vider(){
        return setproduit([])
    }
return <>
        <div>
            <ul>
                {produit.map((e,i)=> <li key={i}>{e}</li>)}
                
            </ul>
        </div>
        <button onClick={ajouter}  >
            cliquer pour ajouter produit
        </button>
        <p>le nombre : {produit.length}</p>
        <br/>
        <br/>
        <button onClick={vider}>
            cliquer vider panier
        </button>
    </>   
}

export default Panier;