import axios from "axios";
import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import "./style.css";

function ProductList({ products, fetchProducts, setEditProduct }) {
  // used product fetch in the app.jsx

  //   const [products, setProducts] = useState([]);

  //   const fetchProduct = async () => {
  //     try {
  //       const res = await axios.get(`${import.meta.env.VITE_API_URL}/products`);
  //       setProducts(res.data);
  //     } catch (error) {
  //       console.log(error);
  //     }
  //   };

  //   useEffect(() => {
  //     fetchProduct();
  //   }, []);

  const deleteProd = async (id) => {
    try {
      const confirmDelete = window.confirm(
        "Are you sure you want to delete this product?",
      );

      if (!confirmDelete) {
        return;
      }

      await axios.delete(`${import.meta.env.VITE_API_URL}/products/${id}`);
      fetchProducts();
    } catch (error) {
      console.log(error);
      alert("Failed to delete product");
    }
  };

  return (
    <div className="w-100">
      {/* <h1>products</h1> */}
      <div className="table-responsive ">
        <table className="w-100 table">
          <thead>
            <tr>
              <th>Category Id</th>
              <th>Product Id</th>
              <th>Product Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Quantity</th>
              <th>Minimum Stock</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr
                key={product._id}
                className={
                  product.quantity <= product.minStock ? "table-danger" : ""
                }
              >
                <td>{product.category?._id}</td>
                <td>{product._id}</td>
                <td>{product.name}</td>
                <td>{product.category?.name}</td>
                <td>{product.price}</td>
                <td>{product.quantity}</td>
                <td>{product.minStock}</td>
                <td className="d-flex gap-4">
                  <button
                    onClick={() => setEditProduct(product)}
                    className="btn btn-warning"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => {
                      deleteProd(product._id);
                    }}
                    className="btn btn-danger"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ProductList;
