import React from "react";
import ReactDOM from "react-dom/client"
import "./style.css"
import Navbar from "./components/navbar";
import About from "./components/about";
import Footer from "./components/footer";
import Product from "./components/product";


const root = ReactDOM.createRoot(document.getElementById("root"))


root.render(<div>
    <Navbar></Navbar>

    <Product></Product>
    <About></About>
    <Footer></Footer>
</div>)

