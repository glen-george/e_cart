import React, { useEffect } from "react";

import Card from "react-bootstrap/Card";
import { Link } from "react-router-dom";
import Header from "../Components/Header";
import { useDispatch, useSelector } from "react-redux";
import {getAllProducts} from "../redux/slice/productSlice"

import "./Home.css";
function Home() {


 const {allProducts,loading , error}=  useSelector(state =>state.productsReducer)
 console.log("All Products " ,allProducts);
  console.log("Loading  " ,loading);
  console.log("Error  " ,error);
 

   const dispatch = useDispatch()


    useEffect(()=>{
    dispatch(getAllProducts())
                    },[])
  return (
   
    <>

    <Header/>
     {
       loading ?<div className="text-center fs-3 "><h2>Loading.....</h2></div>:
  <div className="container-fluid">
        <div className="row  my-5 ">
          {
            allProducts?.map((product ,index)=>(

            <div className="col-12 col-sm-6 col-md-4 col-lg-3 mt-3" key={index}>
            <Card className="product-img  h-100" style={{ width: "100%" }}>
              <Card.Img
                variant="top"
                src={product.thumbnail}
              />
              <Card.Body>
                <Card.Title className="text-center">{product.title}</Card.Title>
                <Link to={`/view/${product?.id}`} className="d-flex justify-content-center mt-4">
                <button className="btn btn-success">View More</button>
                </Link>
              </Card.Body>
            </Card>
          </div>

            ))
          }

        

          
        </div>
      </div>

     }                    
        
    

    </>
  );
}

export default Home;
