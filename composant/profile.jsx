import { UserContext } from "./user";
import { useContext } from "react";

function Profile(){
    const user = useContext(UserContext);

    return(
        <div>
            <h2>Profile utilisateur</h2>
            <p>nom: {user.nom}</p>
            <p>Role: {user.role}</p>
        </div>
    )
}

export default Profile;