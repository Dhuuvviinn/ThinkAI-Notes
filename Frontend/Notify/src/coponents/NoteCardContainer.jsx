
// import NoteCard from "./NoteCard"

import { useState } from "react";
import NoteCard from "./NoteCard"

const NoteCardContainer = ({notes}) => {
  const setColor = (category)=>{
    if (category === "PERSONAL") return "green";
    if (category === "BUSINESS") return "purple";
    if (category === "IMPORTANT") return "blue";
    return "yellow";
  }
  return (
    <div className="container">
    <div className="note-has-grid row">
      {
        notes && notes.map((note)=><NoteCard key={note._id} color={setColor(note.category)} notes={note} />)
      }
    
      
    </div>
    </div>
  )
}

export default NoteCardContainer