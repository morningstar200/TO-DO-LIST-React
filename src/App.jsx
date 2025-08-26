import Button from '../composant/bouton'
import Table from '../composant/table'
import './App.css'
import React, { Children, createContext, useContext, useEffect, useState } from 'react'

function App() {

  const [tache, settache] = useState('')
  const [filtre,setfiltre]=useState("toute")
  const [search,setsearch]=useState('')
  const [table, settable] = useState(() => {
    const sauvegarde = localStorage.getItem("table")
    return sauvegarde ? JSON.parse(sauvegarde) : []
  })

  useEffect(() => {
    const sauvegarde = localStorage.getItem("table")
    if (sauvegarde) {
      settable(JSON.parse(sauvegarde))
    }
  }, [])

  function change(e) {
    settache(e.target.value)
  }

  useEffect(() => {
    localStorage.setItem("table", JSON.stringify(table))
  }, [table])

  function ajouttache() {
    settable([...table, { texte: tache, termine: false }])
    
    settache(''); // vider l'input après ajout

  }
  function checker(i) {
    const copie = [...table]                // copier le tableau
    copie[i].termine = !copie[i].termine    // inverser l'état de la tâche
    settable(copie)                         // mettre à jour l'état

  }

  function supprimer(i) {
    const copie = [...table]
    copie.splice(i, 1);
    settable(copie)
  }




  const tablefiltrer = table.filter((tache) => {
    if (filtre === "encour"){
      return tache.termine === false
    }
    if (filtre === "termine"){ 
      return tache.termine === true
    }
    return true
  })
  .filter((tache) => {
    return tache.texte.toLowerCase().includes(search.toLowerCase())
  })
  const lignes = tablefiltrer.map((e, i) => ( 
    <tr key={i}>
      
      <td><input type="checkbox" onChange={() => checker(i)} checked={e.termine} /></td>
      <td style={{ textDecoration: e.termine ? 'line-through' : 'none' }}>{e.texte}</td>
      <td><button onClick={() => supprimer(i)}>supprimer</button></td>

    </tr>
  ));

  
  return (
    <>
      <div className='flex'>
        <input className='ml-8 mr-5 p-1' placeholder="ajouter une tache ici" value={tache} onChange={change} />

        <Button nom='ajouter' onClick={ajouttache} />
      </div>
      <div className='mt-5 pl-5'>
        <Button className='mr-5 ' nom='encour' onClick={()=>setfiltre("encour")} />
        <Button className='mr-5 ' nom='termine' onClick={()=>setfiltre("termine")} />
        <Button className='mr-5 ' nom='toute' onClick={()=>setfiltre("toute")} />
      </div>
      <div>
        <input className='mr-10 mt-5 p-1' placeholder="Recherche..." value={search} onChange={(e)=> setsearch(e.target.value)} />
      </div>
      <Table contenu={lignes} />
      <div class="grid justify-items-end ..."> <div>01</div> <div>02</div> <div>03</div> <div>04</div> <div>05</div> <div>06</div></div>
    </>
  )
}

export default App
