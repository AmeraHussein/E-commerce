import "./App.css";
import Navbar from "./nav";
import Hero from "./hero";
import Footer from "./footer";
import Carousel from "./carousel";
import Products from "./products";

import "@fontsource/roboto/300.css";
import "@fontsource/roboto/400.css";
import "@fontsource/roboto/500.css";
import "@fontsource/roboto/700.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Productdetail from "./productdetail";
import Home from "./home";
import About from "./about";
import Contact from "./contact";
import Jewellery from "./jewellery";
import Clothes from "./clothes";
import Electronics from "./electronics";

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <Navbar />

        <Routes>

          {/* الصفحة الرئيسية */}
          <Route path="/" element={
            <>
        <Hero />
        <Carousel />
        <Products />
        </>     }/>

        {/* باقى الصفحات */}
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/product/:id" element={<Productdetail />}></Route>
          <Route path="/products" element={<Products/>}/>
          <Route path="/jewellery" element={<Jewellery/>}/>
          <Route path="/clothes" element={<Clothes/>}/>
          <Route path="/electronics" element={<Electronics/>}/>
        </Routes>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
