import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router';
import "./createpage.css"

const CreatePage = () => {
  const [title,setTitle] = useState("");
  const [content, setContent] = useState("");

  const navigate = useNavigate();

  const handleSumbit = async (e) =>{
    e.preventDefault();
    if(!title || !content){
      alert("all fields are required");
      return
    }

    try {
      const res = await fetch("http://localhost:5001/api/notes", {
        method: "POST",
        headers: {
          "Content-Type":"application/json"
        },
        body: JSON.stringify({title, content})
      })
      navigate("/")
    } catch (error) {
      alert("Failed to create note");
    }
  }
  return (
    <div className='header'>
      <Link to={"/"} className='back-link'>  Back to Notes</Link>
      <div className='form-container'>
        
        <div>
          <h2>Create New Note</h2>
          <form onSubmit={handleSumbit}>
            <div className='menu-container'>
              <label>
                <span>Title</span>
              </label>
              <input type='text'
              placeholder='Note Title'
              value={title}
              onChange={(e)=> setTitle(e.target.value)}
              />
            </div>

            <div className='menu-container'>
              <label>
                <span>Content</span>
              </label>
              <textarea 
              placeholder='Write your note here..'
              value={content}
              onChange={(e)=> setContent(e.target.value)}
              />
            </div>

            <div>
              <button type='sumbit'  className='sumbit-btn'>Create Note</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default CreatePage
