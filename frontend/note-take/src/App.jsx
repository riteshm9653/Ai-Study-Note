import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home/Home";
import Signup from "./pages/Signup/Signup";
import Login from "./pages/Login/Login";
import Navbars from "./components/Navbars";
import HeroSection from "./pages/Main/HeroSection";
import Main from "./pages/Main/Main";
import MyLogin from "./pages/Main/MyLogin/MyLogin";
import MySignup from "./pages/Main/MyLogin/MySignup";
import MyNavbar from "./components/MyNavbar";
import About from "./pages/Main/About/About";
import Feature from "./pages/Main/Feature/Feature";

function App() {
  return (
    <>
      <BrowserRouter>
        <MyNavbar />
        <Routes>
          <Route path="/home" element={<Main />}></Route>
          <Route path="/about" element={<About />}></Route>
          <Route path="/feature" element={<Feature />}></Route>
          <Route path="/" element={<Navbars />}></Route>
          <Route path="/" element={<Home />}></Route>
          <Route path="/signup" element={<Signup />}></Route>
          <Route path="/login" element={<Login />}></Route>
          <Route path="/mylogin" element={<MyLogin />}></Route>
          <Route path="/mysingup" element={<MySignup />}></Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
