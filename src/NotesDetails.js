import { useParams } from "react-router-dom";
import { useHistory } from "react-router-dom";
import useFetch from './useFetch';
const NotesDetails = () => {
    const{id}=useParams();
    const{data:n,loading,error}=useFetch('http://localhost:8000/notes/'+ id);
    const history=useHistory();
    const handleDelete=()=>{
        fetch('http://localhost:8000/notes/' + n.id, {
            method: 'DELETE'
        }).then(() => {
            console.log('Note deleted');
            history.push('/');
        });
    }
    return (  
        <div className="note-details">
            {loading && <div> Loading...</div>}
            {error && <div>{error}</div>}
            {n && (
                <article>
                    <h2>{n.title}</h2>
                    <div>{n.details}</div>
                    <button onClick={handleDelete}>Delete</button>
                </article>
            )}
        </div>
    );
}
export default NotesDetails;