import React from "react";

function Liste() {
    const people = [
        {
            id: 0,

            name: "Creola Katherine Johnson",

            profession: "mathématicienne",
        },
        {
            id: 1,

            name: "Mario José Molina-Pasquel Henríquez",

            profession: "chimiste",
        },
        {
            id: 2,

            name: "Mohammad Abdus Salam",

            profession: "physicien",
        },
        {
            id: 3,

            name: "Percy Lavon Julian",

            profession: "chimiste",
            
        },
        {
            id: 4,

            name: "Subrahmanyan Chandrasekhar",

            profession: "astrophysicien",
            
        },
    ];
    const chemists = people.filter((person) => person.profession === "chimiste");

    const listItems = chemists.map((person) => (
        <li key={person.id}>
            
            <p>
                <b>{person.name}:</b>
                {" " + person.profession + " "}
            </p>
        </li>
    ));

    return <ul>{listItems}</ul>;
}

export default Liste;
