import NavBar from "./components/NavBar";
import Bio from "./components/Bio";
import Projects from "./components/Projects";
import Career from "./components/Career";
import Education from "./components/Education";
import "./App.css";

function App() {
  return (
    <>
      <NavBar />
      <main className="main-content">
        <Bio />
        <Projects />
        <Career />
        <Education />
      </main>
      <footer className="footer">
        <p>© {new Date().getFullYear()} Thomas W — Built with React &amp; Vite</p>
      </footer>
    </>
  );
}

export default App;
