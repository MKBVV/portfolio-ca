import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
//project

//import
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Projects from "./pages/Project";
import Countries from "./pages/Countries";
import SingleCountry from "./pages/SingleCountry";
import CountriesByCurrency from "./components/CountriesByCurrency";
import CountriesByLanguage from "./components/CountriesByLanguage";
import PageNotFound from './pages/PageNotFound';
import RedirectExample from "./pages/RedirectExample";
import 'bootstrap/dist/css/bootstrap.min.css';
import GiphyViewerPage from "./pages/ReactGiphyViewer";

import BooksIndex from "./pages/books/Index"
import BooksShow from "./pages/books/Show"


//components
import Navbar from './components/Navbar';



const App = () => {
  return (
    <Router>
    <Navbar/>
    
    <Routes>
      <Route path={"/"} element={<Home/>} />
      <Route path={"/about"} element={<About/>} />
      <Route path={"/contact"} element={<Contact/>} />
      <Route path={"/project"} element={<Projects/>}/>
      <Route path="/projects/countries" element={<Countries />} />

      <Route path={"/countries"} element={<Countries/>} />
      <Route path={"/redirect-example"} element={<RedirectExample/>} />

      <Route path={"/books"} element={<BooksIndex/>} />
      <Route path={"/books/:id"} element={<BooksShow/>} />
      <Route path="/country/:name" element={<SingleCountry />} />
      <Route path="/currency/:currencyCode" element={<CountriesByCurrency />} />
      <Route path="/language/:languageCode" element={<CountriesByLanguage />} />

      <Route path="/projects/giphy-viewer" element={<GiphyViewerPage />} />  

      <Route path={"/*"} element={<PageNotFound/>} />
    </Routes>
    </Router>
  );
};


export default App;
