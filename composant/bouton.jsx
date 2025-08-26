import React from "react";
function Button(props){
    return <button className="btn mr-3 " onClick={props.onClick} >{props.nom}</button>
}
export default Button;