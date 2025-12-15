import React from 'react'
import logo from "../../public/logo.svg"
import {Link} from "react-router-dom"
import "../Styles/Navbar.css"

function Navbar() {
  let login=["My Profile","FlipKart Plus Zone","Orders","WishList","Rewards","GiftKarts"]
  return (
    <div className='navbar'>
      <div className='logo'>
        <img src={logo}></img>
      </div>
      <div className='searchBox'>
                                <svg width="24" height="24" class="" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><title>Search Icon</title><path d="M10.5 18C14.6421 18 18 14.6421 18 10.5C18 6.35786 14.6421 3 10.5 3C6.35786 3 3 6.35786 3 10.5C3 14.6421 6.35786 18 10.5 18Z" stroke="#717478" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"></path><path d="M16 16L21 21" stroke="#717478" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"></path></svg>
          

        <input placeholder='Search for Products,Brands and More'></input>
      </div>
      <div className='navlinks'>
        <div className="login">
          <img src="https://static-assets-web.flixcart.com/batman-returns/batman-returns/p/images/profile-6bae67.svg" alt="Login" class="HmRjOS U_HGJf" width="24" height="24"></img>
          {/* <select>
            {login.map((item,index)=>{
              return(
                  <option key={index}>{item}</option>
              )
            })}
          </select> */}
          <p>Login</p>
        </div>
        <div className="cart">
          <img src="https://static-assets-web.flixcart.com/batman-returns/batman-returns/p/images/header_cart-43eb4e.svg" alt="Cart" class="cY_QA8" width="24" height="24"></img>
          <p>Cart</p>
        </div>
        <div className="seller">
          <img src="https://static-assets-web.flixcart.com/batman-returns/batman-returns/p/images/Store-134a49.svg" alt="Become a Seller" class="cY_QA8"></img>
          <p>Become a Seller</p>
          </div>
          <div className="burger">
            <img class="HmRjOS" src="https://static-assets-web.flixcart.com/batman-returns/batman-returns/p/images/header_3verticalDots-c2bef0.svg" width="24" height="24" alt="Dropdown with more help links"></img>
        </div>
      </div>
    </div>
  )
}

export default Navbar
