import { useState } from "react";
import { useHistory } from "react-router-dom";
const NewNotes = () => {
    const [title,setTitle]=useState('');
    const [details,setDetails]=useState('');
    const [description,setDescription]=useState('');
    const history = useHistory();
    const[loading,setLoading]=useState(false);
    const handleSubmit=(e)=>{
        e.preventDefault();
        setLoading(true);
         const note={title,description,details};
         fetch('http://localhost:8000/notes', {
            method: 'POST',
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(note)
        }).then(()=>{
            console.log('new blog added')
            setLoading(false);
            history.push('/notes'); 
        })
    }
   
    return ( 
        <div className="new-note">
        <form onSubmit={handleSubmit}>
            <label>Title</label>
            <input type="text" required value={title} onChange={(e)=>setTitle(e.target.value)}/>
             <label>Description</label>
            <input type="text" required value={description} onChange={(e)=>setDescription(e.target.value)}/>
            <label >Body</label>
            <textarea required value={details} onChange={(e)=>setDetails(e.target.value)}></textarea>
            {!loading && <button>Add Note</button>}
            {loading && <button disabled>Adding note...</button>}
        </form>
        </div>
     );
}
 
export default NewNotes;