import React from "react";
import { useState, useEffect } from "react";
import axios from "axios";
import "./style.css";

function ProductForm({ fetchProducts, editProduct, setEditProduct }) {
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    price: "",
    quantity: "",
    minStock: "",
  });

  // for updating the data
  useEffect(() => {
    if (editProduct) {
      setFormData({
        name: editProduct.name,
        category: editProduct.category,
        price: editProduct.price,
        quantity: editProduct.quantity,
        minStock: editProduct.minStock,
      });
    }
  }, [editProduct]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  console.log(formData);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editProduct) {
        await axios.put(
          `${import.meta.env.VITE_API_URL}/products/${editProduct._id}`,
          formData,
        );
        alert("product updated successfully");
        setEditProduct(null);
      } else {
        await axios.post(`${import.meta.env.VITE_API_URL}/products`, formData);

        alert("Product Added Successfully");

        fetchProducts();

        setFormData({
          name: "",
          category: "",
          price: "",
          quantity: "",
          minStock: "",
        });
      }
    } catch (error) {
      console.log(error);

      alert("Failed to add product");
    }
  };

  const [categories, setCategories] = useState([]);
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
    fetchCategories();
  }, []);
  return (
    <div className="mt-3 mb-5">
      <h1 className="mb-5">Add Product</h1>
      <form onSubmit={handleSubmit} className="d-flex">
        <div className="input_div">
          <input
            type="text"
            name="name"
            placeholder="Product Name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>
        <div className="input_div">
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
            // className="w-100"
          >
            <option value="">Select Category</option>

            {categories.map((category) => (
              <option key={category._id} value={category._id}>
                {category.name}
              </option>
            ))}
          </select>
        </div>
        <div className="input_div">
          <input
            type="number"
            name="price"
            placeholder="Product Price"
            value={formData.price}
            onChange={handleChange}
            required
          />
        </div>
        <div className="input_div">
          <input
            type="number"
            name="quantity"
            placeholder="Product quantity"
            value={formData.quantity}
            onChange={handleChange}
            required
          />
        </div>
        <div className="input_div">
          <input
            type="number"
            name="minStock"
            placeholder="Minimum Stock"
            value={formData.minStock}
            onChange={handleChange}
            required
          />
        </div>

        {/* <input
          type="text"
          name="category"
          placeholder="Product Category"
          value={formData.category}
          onChange={handleChange}
        /> */}
        <div className="w-100 justify-content-end text-center">
          <button type="submit" className="btn btn-primary">
            {editProduct ? "Update Product" : "Add Product"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default ProductForm;
