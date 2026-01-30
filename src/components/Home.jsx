import React from 'react';
import { Link } from 'react-router-dom'; 
import icon from '../assets/images/icon.jpg';  
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import image1 from '../assets/images/items.jpg';
import image2 from '../assets/images/rice.jpg';
import image3 from '../assets/images/honey.jpg';
import image4 from '../assets/images/oil.jpg';
import image5 from '../assets/images/millet.jpg';
import image6 from '../assets/images/product1.jpg';
import image7 from '../assets/images/product2.jpg';
import image8 from '../assets/images/product3.jpg';


function Home()
{
    return(
<>
         <nav
  className="navbar navbar-expand-lg px-4 shadow-sm"
  style={{ backgroundColor: 'lightgreen' }}

>
  <div className="container-fluid">
    {/* Brand Logo + Text */}
    <Link className="navbar-brand text-black fw-bold d-flex align-items-center" to="/">
      <img
        src={icon}
        alt="logo"
        className="img-fluid me-2"
        loading="eager"
        style={{ width: "45px", height: "45px", borderRadius: "8px" }}
      />
        ETHIC GROCERY
    </Link>

    {/* Toggler */}
    <button
      className="navbar-toggler bg-white mx-2"
      type="button"
      data-bs-toggle="collapse"
      data-bs-target="#mainNavbar"
    >
      <span className="navbar-toggler-icon"></span>
    </button>

    {/* Menu Items */}
    <div className="collapse navbar-collapse justify-content-end" id="mainNavbar">
      <ul className="navbar-nav align-items-lg-center">
        <li className="nav-item mx-2">
          <Link to="/" className="nav-link text-black d-flex align-items-center">Home</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/About" className="nav-link text-black d-flex align-items-center">About</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/product" className="nav-link text-black d-flex align-items-center">Product</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/contact" className="nav-link text-black d-flex align-items-center">contact</Link>
        </li>
        </ul>
    </div>
  </div>
</nav>

  
    <h1>HOME</h1>
    <h2>Pure & Ethical Grocery Products</h2>

    <p>We bring you farm-fresh, organic, and ethically sourced groceries that care for your health, farmers, and the planet.</p>

<div id="carouselExampleIndicators" className="carousel slide" data-bs-ride="carousel">
  <div className="carousel-indicators">
    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="0" class="active" aria-current="true" aria-label="Slide 1"></button>
    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="1" aria-label="Slide 2"></button>
    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="2" aria-label="Slide 3"></button>
  </div>
  <div className="carousel-inner">
    <div className="carousel-item active">
      <img src={image6} className="d-block w-100" alt="grocery"/>
    </div>
    <div className="carousel-item">
      <img src={image7} className="d-block w-100" alt="grocery"/>
    </div>
    <div className="carousel-item">
      <img src={image8} className="d-block w-100" alt="grocery"/>
    </div>
  </div>
  <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="prev">
    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Previous</span>
  </button>
  <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="next">
    <span className="carousel-control-next-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Next</span>
  </button>
</div>



<section>
    <div className="container mt-3">
  <div className="row align-items-center">
    <h2>About</h2>
  
    <div className="col-sm-6 col-lg-5 mt-2 mb-5 ms-auto text-end">
      <img
        src={image1}className="img-fluid"
alt="pet shop"
      />
    </div>
    <div className="col-md-6">
      <h1 className="fw-bold">Welcome to Ethical Grocery!</h1>
      <p className="text-muted">
      Ethic Grocery is committed to providing pure, natural, and ethically sourced grocery products.
We work directly with local farmers to ensure fair trade and sustainable farming practices.
Every product is carefully selected to be chemical-free and safe for your family.
Our goal is to promote healthy living while protecting the environment.
At Ethic Grocery, quality, honesty, and responsibility come first.
      </p>
      <button className="btn btn-primary">
        Shop Now
      </button>
    </div>
 </div>
</div>

</section>


<div className="container mt-3">
  <div className="row align-items-center">
    <h2>OUR PRODUCTS</h2>
    <p classname="fw-bold color sucess">Ethic Grocery delivers farm-fresh, organic, and responsibly sourced products.
    We support local farmers and promote sustainable living.</p>
<div className="container mt-5 mb-2">
  <div className="row">
<div className="col-sm-3 mb-2">
 <img src={image2} className="img-fluid rounded circle" alt="rice"/>
  <h5 class="card-title">Organic Rice</h5>
  <p class="card-text">₹80/kg</p>
  <button class="btn btn-success">Add to Cart</button>
</div>


  <div className="col-sm-3 mb-2">
  <img src={image3} className="img-fluid rounded circle" alt="honey"/>
  <h5 class="card-title">Natural Honey</h5>
  <p class="card-text">₹250</p>
  <button class="btn btn-success">Add to Cart</button>
  </div>
   <div className="col-sm-3 mb-2">
  <img src={image4} className="img-fluid rounded circle" alt="oil"/>
  <h5 class="card-title">Cold Pressed Oil</h5>
  <p class="card-text">₹320</p>
  <button class="btn btn-success">Add to Cart</button>
  </div>
 <div className="col-sm-3 mb-2">
  <img src={image5} className="img-fluid rounded circle" alt="millet"/>
  <h5 class="card-title">Millet Mix</h5>
  <p class="card-text">₹120</p>
  <button class="btn btn-success">Add to Cart</button>
  </div>
</div>
</div>
</div>
</div>

       <section className="py-5 bg-light">
  <div className="container">
    <div className="row justify-content-center">
      <div className="col-lg-6 col-md-8">

        <h2 className="text-center mb-4">CONTACT</h2>
        <p className="text-center text-muted mb-4">
        </p>

        <form>
        
          <div className="mb-3">
            <label className="form-label">Your Name</label>
            <input type="text" class="form-control" placeholder="Enter your name" required/>
          </div>


          <div className="mb-3">
            <label className="form-label">Phone Number</label>
            <input type="tel" class="form-control" placeholder="Enter your phone number"/>
          </div>


          <div className="mb-3">
            <label className="form-label">Subject</label>
            <select className="form-select">
              <option selected>Choose a grocery</option>
              <option>Rice</option>
              <option>Oil</option>
              <option>Honey</option>
              <option>Other</option>
            </select>
          </div>

        
          <div className="text-center">
            <button type="submit" class="btn btn-dark px-5">
              Send Message
            </button>
          </div>
        </form>

      </div>
    </div>
  </div>
  </section>
    
<footer className="footer">
    <div className="footer-container">

        <div className="footer-col">
            <h4>About us</h4>
            <p> Ethical food choices for a healthier life and a greener planet.
            </p>
        </div>

        <div className="footer-col">
            <h4>Quick Lines</h4>
            <ul>
                <li><a href="#">Home</a></li>
                <li><a href="#">About</a></li>
                <li><a href="#">Product</a></li>
                <li><a href="#">contact</a></li>

                
    
            </ul>
        </div>

        <div className="footer-col">
            <h4>Contact</h4>
              <p> Serving Across India </p>
              <p> +91 98765 43210</p>
              <p>ethicgrocery@gmail.com</p>
              <p> Mon – Sat: 9 AM – 8 PM</p>
        </div>

    </div>
</footer>
</>

    );
}
export default Home;