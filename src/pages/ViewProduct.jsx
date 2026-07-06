import React, { useEffect, useState } from 'react'
import Header from '../Components/Header'
import { useParams } from 'react-router-dom'
import { FaStar } from "react-icons/fa";
import { useDispatch, useSelector } from 'react-redux';
import { addToWishList } from '../redux/slice/wishlistSlice';
import {addToCart} from "../redux/slice/CartSlice"

function ViewProduct() {
  const [product ,setProduct] = useState({})
const  {id} = useParams()
console.log(id);
console.log(product);

const dispatch = useDispatch()

 const userwishlist = useSelector(state=>state.wishlistReducer)
  console.log(userwishlist);


// add to wishlist    function call

const handleAddToWishlist=()=>{
  const existingProduct = userwishlist?.find((item)=>item.id === product.id)
  if(existingProduct){
    alert("Product alreday in wishlist add another!!!")

  }else{
    alert("Product added to wishlist")
     dispatch(addToWishList(product))
  }
  
}



useEffect(()=>{
  const allProducts = JSON.parse(sessionStorage.getItem("allProducts"))
  console.log(allProducts);
  setProduct(allProducts?.find((item)=>item.id == id))
},[id])


  return (
    <>
   <Header/>
     

      <div className="container">
        <div className="row">
          {/* left section */}

          
          <div className="col-lg-6  d-flex justify-content-center align-items-center flex-column">
            <img src={product?.thumbnail} alt="" />
           <div  className='d-flex gap-3 mt-4'>
         <button  className='btn btn-danger'  onClick={handleAddToWishlist}>Add to Wishlist</button>
         <button  className='btn btn-success' onClick={()=>{(dispatch(addToCart(product)));alert("added to Cart")}}>Add to Cart</button>
           </div>
          </div>




           {/* right section */}
           <div className="col-lg-6 p-3 mt-5">
            <h1>{product?.title}</h1>
            <h3 className='text-danger fw-bold'>₹{product?.price}</h3>
            <p><span className='fw-bold'>Brand :</span> {product?.brand}</p>
            <p><span className='fw-bold' >Description :</span> {product?.description}</p>
            

            <h4>Client Reviews</h4>
           
              {
                product?.reviews?.map((review,index)=>(
                      <div className='rounded shadow p-3 mt-3' key={index}>
              <p><span className='fw-bold'>{review?.reviewerName} :</span> {review?.comment}</p>
              <p className='align-items-center d-flex'><span  className='fw-bold ' >Rating</span> : {review?.rating} <FaStar className='text-warning' />
</p>
            </div>

                ))
              }
           

            

           </div>
        </div>
      </div>
    </>
  )
}

export default ViewProduct
