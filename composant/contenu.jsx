import { ThemeContext } from "./themecontexte";
import { useContext } from "react";
function Contenu (){
    const {theme}=useContext(ThemeContext)

    const style={
        backgroundColor:theme==="clair"?"#fff":"#222",
        color:theme==="clair"?"#000":"#fff",
        padding:"2rem",

    };
    return (<div style={style}>
        voici le contenu afiiche en theme {theme}

    </div>)
}

export default Contenu;
