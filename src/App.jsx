import React from "react";
import { Routes, Route } from "react-router-dom"; // no BrowserRouter here

import Landingpg from "./pages/Landingpg";
import Home from "./pages/Home";
import Offer from "./pages/Offer";
import Wishlist from "./pages/Wishlist";
import Mail from "./components/Mail";
import Notify from "./components/Notify";

import Dashboard from "./components/Dashboard";
import Products from "./pages/Admin/Products";
import Category from "./pages/Admin/Category";
import Orders from "./pages/Admin/Orders";
import { ProductProvider } from "./context/ProductContext";
import { CategoryProvider } from "./context/CategoryContext";

const App = () => {
  return (
    
    <ProductProvider>
      <CategoryProvider>
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Landingpg />} />
      <Route path="/home" element={<Home />} />
      <Route path="/offer" element={<Offer />} />
      <Route path="/like" element={<Wishlist />} />
      <Route path="/mail" element={<Mail />} />
      <Route path="/notify" element={<Notify />} />

      {/* Dashboard with nested routes */}
      <Route path="/dashboard" element={<Dashboard />}>
        <Route path="category" element={<Category />} />
        <Route path="products" element={<Products />} />
        <Route path="orders" element={<Orders />} />
      </Route>
    </Routes>
    </CategoryProvider>
    </ProductProvider>
  );
};

export default App;
