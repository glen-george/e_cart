import React from 'react'
import { FaOpencart } from "react-icons/fa";
import { FaArrowRightLong } from "react-icons/fa6";
import { FaTwitter } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";


import { Link } from 'react-router-dom';





function Footer() {
  return (
    <>


   <footer className='bg-primary text-white pt-5 pb-5 mt-5'>
      <div className='container'>
  
        <div className="row ">
  
          {/* col 1 */}
          <div className="col-md-3 mb-4">
            
          <h4><Link to={"/"} className="d-flex align-items-center  text-decoration-none"><FaOpencart className="text-white fs-3 fw-bolder me-2" /><span className="text-white fs-3 fw-bolder ">E-kart</span></Link></h4>
              <p>Designed and built with all the love in the world by theLuminar team with the help of our contributors.</p>
                <p>Code licensed Luminar, docs CC BY 3.0<br />Currently v5.3.2.</p>
          </div>
  
  
           {/* col 2 */}
           <div className="col-md-3 mb-4  d-flex flex-column gap-2" style={{textDecoration:"none"}}>
            <h4>Quick links</h4>
            <Link to={"/"} className="text-white text-decoration-none">Home</Link>
            <Link to={"/wishlist"} className="text-white text-decoration-none">Wishlish</Link>
            <Link to={"/cart"} className="text-white text-decoration-none">Cart</Link>
           </div>
  
           {/* col 3 */}
            <div className="col-md-3 mb-4">
              <h4>Guides</h4>
              <p>React</p>
              <p>React Bootstrap</p>
              <p>React Router</p>
            </div>
  
            {/* col 4 */}
             <div className="col-md-3 mb-4">
              <h4>Contact Us</h4>
              <p>Email: Enter your email here  &nbsp;<FaArrowRightLong /> </p>
  
              <div className=' d-flex fs-5 gap-3'>
                <FaTwitter />
                <FaInstagram />
                <FaFacebook />
                <FaLinkedin />
                <FaGithub />
  
              </div>

  
             </div>


             <hr  className='border-light'/>
             {/* bottom row */}
             <div className="row">
              <div className="col text-center mb-0">
                <p>Daily mart . © 2025. All rights reserved. &nbsp;&nbsp; Privacy Policy | &nbsp; Terms & Conditions |&nbsp; Support</p>

              </div>
             </div>

        </div>
      </div>
   </footer>
      
    </>
  )
}

export default Footer
