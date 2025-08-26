import React, { useState } from "react";
import Button from "./bouton";

function Interaction(){
    const [texte, settexte]=useState('');
    const [couleur, setcolor]=useState('black');
    function change(event){
        return settexte(event.target.value);
    }
    function changecouleur(event){
        return setcolor(couleur=== 'black' ? 'blue': 'black');
    }
    function affiche(){
        alert("tu viens de me cliquer")
    }
    
    return<>
        <div>
            <button onClick={affiche}>clique moi !!</button>
            <br/>
            <br/>
            <input type="text" onChange={change} placeholder="ecrit ici" />
            <p>tu as ecrit : {texte}</p>
            <p onClick={changecouleur} style={{color:couleur}}>Clique pour changer la couleur</p>
        </div>
    </>
}
export default Interaction;