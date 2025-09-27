import React from 'react'
import './notecard.css'

const NoteCard = ({note, setNotes}) => {

    const handleDelete = async (e,id) =>{

        if(!window.confirm("Are you sure you want to delete this note ?")) return;

        try {
            const response = await fetch(`http://localhost:5001/api/notes/${id}`, {
            method: "DELETE"
            });
            
             if (!response.ok) {
               throw new Error("Failed to delete note");
             }
             setNotes((prev)=> prev.filter(note=>note._id !==id))
        } catch (error) {
            console.error(error);
            alert("Error deleting note");
        }
    }

  return (
    <div className='note-card'>
        <h3>{note.title}</h3>
        <p>{note.content}</p>
        <div className='menu'>
            <span>{note.createdAt}</span>
            <div className='btn'>
                <button onClick={() =>handleDelete(3,note._id)} className='create-btn'>delete</button>
            </div>
        </div>
    </div>
  )
}

export default NoteCard
