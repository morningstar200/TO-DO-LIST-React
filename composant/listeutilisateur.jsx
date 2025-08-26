import React, { useEffect } from "react";

function Listeutilisateur() {
    const [user,setuser]=useState([]); // pour stocker les donne
    const [chargement,setchargement]=useState(true); //pour le chargement

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/users")  //fait une demande au serveur pour les donnees
        .then((res) => res.json()) //la promesse est recu maintenant ont veux convertir en objet utilisable json
        .then((data)=>{
            
            //les donne sont deja converti et pret a etre utilise
            setuser(data); //utilisation des donne en les passant a notre tableau
            setchargement(false); //on arrete le chargement une fois les donne recu
        })
        .catch((erreur)=>{
            console.log("une erreur est survenu :",erreur);
            setchargement(false)//arret du chargement meme si les donne ne sont pas recu

        })
    },[])

    if (chargement) {
        return <p>chargement en cour...</p>;
    }
return(
    <>
        <div>
            <h2>utilisateurs : </h2>
            {utilisateur.map((user)=>(
                <div key={key.id}>
                    <p>{user.name}</p>
                    <p>{user.email}</p>
                    <p>{user.adresse.city}</p>
                </div>
            ))}
        </div>
    </>
)

}

export default Listeutilisateur;