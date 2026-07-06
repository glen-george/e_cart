import React from 'react'
import Header from "../Components/Header";
import { MdDeleteForever } from "react-icons/md";
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { removeItemFromCart,increment,decrement ,emptyCart} from '../redux/slice/CartSlice';



import "./Cart.css"
function Cart() {
  

  const dispatch = useDispatch()
 const userCart = useSelector(state=>state.CartReducer)
 console.log(userCart);


 const handleDecrement=(product)=>{
  if(product.quantity>1 ){
 dispatch(decrement(product?.id))

  }else{
    dispatch(removeItemFromCart(product?.id))
  }
   
 }



const totalAmount = userCart.reduce(
  (total, product) => total + product.totalPrice,
  0
);
  return (
    <>
     <Header/>
     

     
      <div className='container'>
         <h2 className='mt-4'>Cart Summary</h2>
        <div className="row mt-3">
          <div className="col-lg-8 rounded shadow mt-3 table-responsive">
            <table className='table align-middle text-center'>
              <thead>
                <tr>
                  <th>#</th>
                   <th>Name</th>
                    <th>image</th>
                     <th>Quantity</th>
                     <th>Price</th>
                     <th>Action</th>
                </tr>
              </thead>
                

              {/* table data */}
              <tbody className=''>

                {
                  userCart?.map((product,index)=>(
                    <tr key={index}>
                  <td>{index+1}</td>
                   <td>{product?.title}</td>
                    <td>
                      <img width={"40px"}  src={product?.thumbnail} alt=""  />
                    </td>
                     <td className='d-flex align-items-center gap-1'>
                      <span onClick={()=>handleDecrement(product)} className='btn btn-outline-dark' >-</span>
                       <span className='bg-dark rounded text-white px-3 py-2'>{product?.quantity}</span>

                      <span onClick={()=>dispatch(increment(product?.id))} className='btn btn-outline-dark'>+ </span>
                     </td>
                      <td>₹{product?.totalPrice}</td>
                       <td><MdDeleteForever  onClick={()=>dispatch(removeItemFromCart(product?.id))} className='fs-3 text-danger'/></td>
                </tr>

                  ))
                }
                



              </tbody>




            </table>



            <div className='d-flex flex-column flex-md-row justify-content-end gap-2 p-3'>
              <button onClick={()=>dispatch(emptyCart())} className='btn btn-danger'>Empty Cart</button>
              <Link to={"/"} className='btn btn-success'>shop More</Link>
            </div>
            
          </div>

            <div className='col-lg-1'> </div>


           <div className="col-lg-3 shadow rounded p-3">

            <h3>Total No: of Products  : <span className='text-success'>{userCart?.length}</span></h3>
             <h3>Total amount  : <span className='text-success'>{totalAmount}</span></h3>
             <hr className='' />
             <button className='btn btn-success  w-100'>CheckOut</button>
            

           </div>
        </div>
      </div>
    </>
  )
}

export default Cart
