import React, { useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import NoteCard from '../components/NoteCard';
import './homepage.css'

const HomePage = () => {
  const [notes, setNotes] = useState([]);

  useEffect(()=>{
    const fetchNotes = async ()=>{
      try {
        const res = await fetch("http://localhost:5001/api/notes")
        const data = await res.json();
        setNotes(data);
      } catch (error) {
        console.log("Error fetching notes")
      }
    }
    fetchNotes();
  },[])

  return (
    <div>
      <Navbar/>
      <div>
        {notes.length > 0 &&(
          <div className='notes-container'> 
            {notes.map((note) =>(
              <NoteCard key={note._id} note ={note} setNotes={setNotes}/>
            )) }
          </div>
        )}
      </div>
    </div>
  )
}

export default HomePage
