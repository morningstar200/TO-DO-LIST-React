import React from "react";

function Table(props) {
    return (
        <div className="overflow-x-auto p-6">
            <table className="table">
                {/* En-tête */}
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Tâche</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                            {props.contenu}

                    
                </tbody>
            </table>
        </div>
    );
}


export default Table;