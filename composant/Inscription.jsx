import React from "react";
import { useState } from "react";

function Inscription(){
    
    const [envoye,setenvoyer]=useState(false)
    const [form,setform]=useState({nom:"",email:"",mpd:""});

    function change(e) {
        return setform({...form,[e.target.name]:e.target.value})
    }
    function handlesubmit(event){
        event.preventDefault();
        setenvoyer(true);
    }
    

    return (
        <>
        {envoye ? <p>bienvenu {form.nom}</p>: <form onSubmit={handlesubmit}>
            <label>nom :</label><input type="text" name="nom" onChange={change} /><br />
            <label>email :</label><input type="email" name="email" onChange={change} /><br />
            <label>mot de passe :</label><input type="password" name="mpd" onChange={change} /><br />
            <button type="submit">Envoyer</button>
        </form>}
        
        </>
    )
}

export default Inscription;
