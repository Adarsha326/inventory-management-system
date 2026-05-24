import axios from "axios";
import { useState, useEffect } from "react";
import "./App.css";

import ProductForm from "./components/ProductForm";
import ProductList from "./components/ProductList";

function App() {
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState("");
  const [categories, setCategories] = useState([]);
  const [editProduct, setEditProduct] = useState(null);

  const [search, setSearch] = useState("");

  const fetchProducts = async () => {
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_API_URL}/products?search=${search}&category=${category}`,
      );

      setProducts(response.data);

      // const uniqueCategories = [
      //   ...new Set(response.data.map((product) => product.category)),
      // ];

      // setCategories(uniqueCategories);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_API_URL}/categories`,
      );

      setCategories(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [search, category]);

  useEffect(() => {
    fetchCategories();
  }, [search, category]);

  return (
    <div className="container my-5">
      <h1 className="mb-4 mt-5">Inventory management System</h1>
      <div className="row mb-5">
        <div className="col-md-4">
          <div className="custom_card card text-center p-3 prod_card justify-content-center">
            <h5>Total Products</h5>

            <h2>{products.length}</h2>
          </div>
        </div>

        <div className="col-md-4">
          <div className="custom_card card text-center p-3 cat_card justify-content-center">
            <h5>Categories</h5>

            <h2>{categories.length}</h2>
          </div>
        </div>

        <div className="col-md-4">
          <div className="custom_card card text-center p-3 low_stock_card justify-content-center">
            <h5>Low Stock</h5>

            <h2>
              {
                products.filter(
                  (product) => product.quantity <= product.minStock,
                ).length
              }
            </h2>
          </div>
        </div>
      </div>
      <ProductForm
        fetchProducts={fetchProducts}
        editProduct={editProduct}
        setEditProduct={setEditProduct}
      />
      <h1>Products</h1>
      <div className="row row-cols-6 justify-content-end pe-3 mt-3 mb-4">
        <div className="col p-0">
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-100 h-100"
          >
            <option value="">All Categories</option>

            {categories.map((cat) => (
              <option key={cat._id} value={cat._id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>
        <div className="col p-0 h-auto">
          <input
            type="text"
            placeholder="Search Product"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-100 px-2"
          />
        </div>
      </div>

      <ProductList
        products={products}
        fetchProducts={fetchProducts}
        setEditProduct={setEditProduct}
      />
    </div>
  );
}

export default App;
