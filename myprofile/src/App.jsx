
import About from './components/about';
import Contact from './components/Contact';
import Header from './components/Header';
import Home from './components/home';
import Projects from '../../bhoomika/src/components/Projects';
import "./#style.css";
import "./App.css";



function App() {
 
  return (
    <>
      <div>
        <Header />
         <Home/>
        <About/>
        <Contact/>
        <Projects/>
      </div>
      
    </>
  );
}

export default App;
