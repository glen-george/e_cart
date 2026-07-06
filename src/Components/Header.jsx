import React from "react";
import "./Header.css";
import { Link } from "react-router-dom";
import { FaOpencart } from "react-icons/fa";
import { IoIosHeart } from "react-icons/io";
import { MdOutlineShoppingCart } from "react-icons/md";
import { useDispatch, useSelector } from "react-redux";
import { searchProduct } from "../redux/slice/productSlice";

import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';



function Header() {
  const dispatch = useDispatch();

  const wishlist = useSelector((state) => state.wishlistReducer);
  const cart = useSelector((state) => state.CartReducer);

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary px-3">
      <div className="container-fluid">

        {/* Logo */}
        <Link className="navbar-brand d-flex align-items-center" to="/">
          <FaOpencart className="me-2 fs-3" />
          <span className="fw-bold">Flip-kart</span>
        </Link>

        {/* Hamburger */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarContent"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Collapsible Content */}
        <div className="collapse navbar-collapse" id="navbarContent">

          <div className="ms-auto d-flex flex-column flex-lg-row gap-3 mt-3 mt-lg-0">

            <input
              type="text"
              placeholder="Search products"
              className="form-control"
              onChange={(e) => dispatch(searchProduct(e.target.value))}
            />

            <Link
              to="/wishlist"
              className="btn btn-outline-light d-flex align-items-center justify-content-center gap-2"
            >
              <IoIosHeart className="text-danger fs-3" />
              Wish List
              <span className="badge bg-light text-dark">
                {wishlist.length}
              </span>
            </Link>

            <Link
              to="/cart"
              className="btn btn-outline-light d-flex align-items-center justify-content-center gap-2"
            >
              <MdOutlineShoppingCart className="text-warning fs-3" />
              Cart
              <span className="badge bg-light text-dark">
                {cart.length}
              </span>
            </Link>

          </div>

        </div>
      </div>
    </nav>
  );
}

export default Header;