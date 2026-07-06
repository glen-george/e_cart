import React from 'react'
import Header from "../Components/Header";
import { FaHeartCircleMinus } from "react-icons/fa6";
import { IoCart } from "react-icons/io5";

import Card from "react-bootstrap/Card";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from 'react-redux';
import { removeFromWishList } from '../redux/slice/wishlistSlice';
function Wishlist() {


  const userwishlist = useSelector(state=>state.wishlistReducer)


  const dispatch = useDispatch()
  console.log(userwishlist);




  
  return (
   
    <>
      
       <Header/>
       <div className="container">
        <h2 className='text-center text-warning fw-bold mt-3'>My Wishlist</h2>
  <div className="row container-fluid my-5 ">

    {
      userwishlist?.length>0 ?

      userwishlist?.map((product,index)=>(
        <div className="col-12 col-sm-6 col-md-4 col-lg-3 mb-4 " key={index}>
            <Card className='h-100 shadow-sm' >
              <Card.Img
                variant="top"
                src={product.thumbnail}/>
              <Card.Body>
                <Card.Title className="text-center">{product.title}</Card.Title>
                <div className="d-flex justify-content-center mt-4" >
                  <div className='d-flex justify-content-evenly mt-3 w-100'>
      <FaHeartCircleMinus  className="text-danger  fs-3"  onClick={()=> {dispatch(removeFromWishList(product?.id)); alert("Product removed from wishlist");}}  />
                    <IoCart className='text-success fs-3' />
                  </div>
                </div>
              </Card.Body>
            </Card>
          </div>

      ))
      :
  <h2 className='text-center'>Your Wishlist is Empty.....</h2>
    }
          


        
        </div>
       </div>
       
       
    
    </>
  )
}

export default Wishlist
