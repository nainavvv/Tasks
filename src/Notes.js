import NotesList from "./NotesList";
import useFetch from "./useFetch";
import { Link } from "react-router-dom";
const Notes = () => {
    const {data:notes, loading, error} = useFetch("http://localhost:8000/notes");
    return ( 
        <div className="notes">
            {notes && <NotesList notes={notes} title="Your Notes"/>}
             <Link to="/newnotes"> <button>Add Notes</button></Link>
            {loading && <div>Loading...</div>}
            {error && <div>{error}</div>}
        </div>
     );
}
 
export default Notes;