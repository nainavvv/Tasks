import { Link } from "react-router-dom";
const NotesList = ({notes,title}) => {
    return ( 
        <div className="notes-list">
            <h2>{title}</h2>
           {notes.map((n)=>(
                <div className="list" key={n.id}>
                     <Link to={`/notes/${n.id}`}>
                    <h3>{n.title}</h3>
                    <p>{n.description}</p>
                    </Link>
                </div>
            ))}
        </div>
     );
}
 
export default NotesList;