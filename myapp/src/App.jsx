import Home from "./components/home"
import About from "./components/about"
import Hobbies from "./components/hobbies"
import Contact from "./components/contact"
import Number from "./components/number"
import Counter from "./components/counter"
import Voting from "./components/voting"
import{BrowserRouter,Routes,Route}from 'react-router-dom'
import Navbar from "./components/Navbar"
function App(){
  return(
    <div>
      <BrowserRouter>
      <Navbar/>
      <Routes>

        <Route path="/" element={<Home/>}/>
        <Route path="/about" element={<About/>}/>
        <Route path="/hobbies" element={<Hobbies/>}/>
        <Route path="/contact" element={<Contact/>}/>
        <Route path="/number" element={<Number/>}/>
        <Route path="/counter" element={<Counter/>}/>
        <Route path="/voting" element={<Voting/>}/>
      </Routes>
      
      </BrowserRouter>
    </div>
  )
}
export default App

// home ,about,services,contact.jsx

