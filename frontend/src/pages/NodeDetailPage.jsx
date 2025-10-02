import { useEffect, useState } from "react"
import { Link, useNavigate, useParams } from "react-router";

const NodeDetailPage = () => {

  const [note,setNote] = useState(null);

  const navigate = useNavigate();
  const {id} = useParams();

  useEffect(() =>{
    const fetchNote = async ()=>{
      try {
        const res = await fetch(`http://localhost:5001/api/notes/${id}`)
        const data = await res.json();
        setNote(data);
      } catch (error) {
        alert("Failed to fetch the note ")
      }
    }
    fetchNote();
  }, [])

  const handleSave = async () =>{
    if(!note.title.trim() || !note.content.trim()){
      alert("Please add a title or content")
      return;
    }
    try {
      await fetch(`http://localhost:5001/api/notes/${id}`,{
        method: "PUT",
        headers: {
          "Content-Type": 'application/json'
        },
        body: JSON.stringify(note)
      })
      alert("Note updated successfully")
      navigate("/");
    } catch (error) {
      alert("Error sacing the note:", error);
    }
  }
  if (!note) return <div>Loading note...</div>;
  return (
    <div> 
      <div>
        <Link to="/" className='back-link'> Back to Notes</Link>
        <div className="form-container">
          <div className="menu-container">
            <label>
              <span>Title</span>
            </label>
            <input
              type="text"
              placeholder="Note title"
              value={note.title}
              onChange={(e) => setNote({...note, title: e.target.value})}
            />
          </div>

          <div className="menu-container">
            <label>
              <span>Content</span>
            </label>
            <textarea
              placeholder="Write your note here.."
              value={note.content}
              onChange={(e) => setNote({...note, content: e.target.value})}
            />
          </div>
           <button onClick={handleSave} className="create-btn">Save changes</button>
        </div>
       </div>
    </div>
  )
}

export default NodeDetailPage
