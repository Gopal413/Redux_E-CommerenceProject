
import ProductList from "./Components/Product";

import { BrowserRouter ,Routes,Route } from "react-router-dom";
import ProductToCart from "./Components/ProductToCart";
import Home from "./Components/Home";
import Layout from "./Components/Layout";
import ProtectedRouter from "./Components/ProtectedRouter";
import Login from "./Components/Login";
import Signup from "./Components/Signup";
import ProductDetails from "./Components/ProductDetails";

function App() {
 
  return (
    <div>
      <BrowserRouter>
      <Routes>
        <Route path="/login" element ={<Login/>}/>
        <Route path="/signup" element ={<Signup/>}/>
        <Route element = {<ProtectedRouter/>} >
        <Route element = {<Layout/>}>
        <Route path="/" element ={<Home/>}/>
        <Route path="/product" element = {<ProductList/>}/>
        <Route path="/details/:id" element = {<ProductDetails/>}/>
        <Route path="/cart" element = {<ProductToCart/>}/>
        </Route>
        </Route>
      </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
