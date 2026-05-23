import { Link, Route, Routes } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Products from "./pages/Products.jsx";
import ProductList from "./pages/ProductList";

function App() {

  return (
    <>
      <nav>
        <Link to="/">Home</Link> |{" "}
        <Link to="/products">Products</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/:id" element={<ProductList />} />
      </Routes>
    </>
  )
}

export default App
