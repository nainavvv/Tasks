import useFetch from "./useFetch";
import ToDo from "./ToDo";
const Home = () => {
    const {data:tasks, loading, error} = useFetch("http://localhost:8000/tasks");
    return ( 
        <div className="home">
           {tasks && <ToDo tasks={tasks} title="Your Tasks"/>}
           {loading && <div>Loading...</div>}
           {error && <div>{error}</div>}
        </div>
     );
    }
 
export default Home;