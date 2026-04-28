import { Routes, Route } from "react-router-dom";
import "./App.css";

import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";

import Home from "./Pages/Home/Home";
import ProductList from "./Pages/ProductList/ProductList";
import ProductDisplay from "./Pages/ProductDisplay/ProductDisplay";
import Login from "./Pages/Login/Login";

function App() {
  return (
    <>
      <Header />
      <div className="app">
        <main className="content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="products" element={<ProductList />} />
            <Route
              path="products/category/:category"
              element={<ProductList />}
            />
            <Route path="products/:id" element={<ProductDisplay />} />
            <Route path="login" element={<Login />} />
          </Routes>
        </main>
      </div>
      <Footer />
    </>
  );
}

export default App;
