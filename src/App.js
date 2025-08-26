import { BrowserRouter as Router , Route, Switch } from "react-router-dom/cjs/react-router-dom.min";
import Navbar from "./Navbar";
import Home from "./Home";
import Notes from "./Notes";
import NotesDetails from "./NotesDetails";
import NewNotes from "./NewNotes";
function App() {
  return (
    <Router>
    <div className="App">
      <Navbar />
      <div className="content">
        <Switch>
          <Route exact path="/">
        <Home />
        </Route>
        <Route exact path="/notes">
        <Notes />
        </Route>
        <Route exact path="/notes/:id">
          <NotesDetails/>
          </Route>
          <Route exact path="/newnotes">
          <NewNotes/>
          </Route>
        </Switch>
      </div>
    </div>
    </Router>
  );
}
export default App;
