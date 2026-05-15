import '../assets/style/Home.css';
import { Link } from 'react-router-dom';
import { NavHashLink } from 'react-router-hash-link';
import AOS from 'aos';
import 'aos/dist/aos.css';
import off1 from '../assets/images/off1.jpg';
import off2 from '../assets/images/off2.jpg';
import off3 from '../assets/images/off3.jpg';
import off4 from '../assets/images/off4.jpg';

function Home () {

    const ImgData = [

{id: 1, img: off1},
{id: 2, img: off2},
{id: 3, img: off3},
{id: 4, img: off4},

    ]
    return (

<>

{/* {herosection} */}

<section className='hero-sec d-flex align-items-center justify-content-center text-center'>
   <div className='container'>
      <div className='row justify-content-center'>
         
         <div className='col-lg-7 col-12' data-aos="zoom-in">
            <h1 className='hero-title mb-3'>
               Swift Delivery, <span className='text-amber'>Global Reach.</span>
            </h1>
            <p className='hero-para mb-4'>
               Experience the next generation of logistics. From local parcels to international 
               freight, we move your world with speed, safety, and real-time precision.
            </p>

            <button className='hero-button'>
              <Link className='btn-hero' to="/cart">Book Parcel Now</Link>
            </button>
            
            <div className='mt-4 hero-features d-flex gap-4 justify-content-center'>
               <span><i className="bi bi-check-circle-fill me-2 text-amber"></i>Fast Shipping</span>
               <span><i className="bi bi-check-circle-fill me-2 text-amber"></i>Secure Cargo</span>
            </div>
         </div>

      </div>
   </div>
</section>

{/* {imagesection} */}

<section className='img-sec py-5'>
  <div className='container'>
       <div className='row g-4'>
          
     {ImgData.map((item) => (
        <div className='col-md-3 col-12' key={item.id} data-aos="zoom-in">
            <div className='card gallery-card'>
                
              <div className='card-img'>
                <img src={item.img} alt="delivery" className='img-fluid gall-img' />
              </div>

            </div>
        </div>
     ))}

       </div>
  </div>
</section>

{/* {featuresection} */}

<section className='feature-sec py-5'>
   <div className='container'>
      <div className='row text-center mb-5'>
         <h2 className='sec-title'>Why Flash Parcel?</h2>
      </div>
      <div className='row g-4'>
         <div className='col-md-4' data-aos="fade-up" data-aos-delay="100">
            <div className='feat-box'>
               <i className="bi bi-shield-check feat-icon"></i>
               <h4 className='feat-title'>Secure Packaging</h4>
               <p className='feat-para'>We ensure your goods are packed with the highest safety standards.</p>
            </div>
         </div>
         <div className='col-md-4' data-aos="fade-up" data-aos-delay="300">
            <div className='feat-box'>
               <i className="bi bi-geo-alt feat-icon"></i>
               <h4 className='feat-title'>Live Tracking</h4>
               <p className='feat-para'>Real-time updates of your parcel from warehouse to doorstep.</p>
            </div>
         </div>
         <div className='col-md-4' data-aos="fade-up" data-aos-delay="500">
            <div className='feat-box'>
               <i className="bi bi-clock-history feat-icon"></i>
               <h4 className='feat-title'>24/7 Delivery</h4>
               <p className='feat-para'>Our fleet moves day and night to meet your urgent deadlines.</p>
            </div>
         </div>
      </div>
   </div>
</section>

{/* {aboutsection} */}

<section className='about-sec py-5'>
   <div className='container'>
      <div className='row'>

         <div className='col-12 text-center' data-aos="fade-right">
            <div className='about-text'>
               <h2 className='sec-title mb-4'>Efficiency in Every Delivery</h2>
               <p className='ab-para'>
                  Flash Parcel is more than just a delivery service; we are the link that connects businesses and people across the globe. 
                  Our advanced logistics network ensures that your packages reach their destination with speed and precision. 
                  With a focus on safety and real-time tracking, we redefine the shipping experience for the modern world. 
                  Trust us to move your cargo, whether it’s across the street or across the borders.
               </p>
            </div>
         </div>

    <button type='submit' className='btn-abt'><Link className='about-bt' to="/about">Read More About Us</Link></button>

      </div>
   </div>
</section>

{/* {testimonialsection} */}

<section className='testi-sec py-5'>
  <div id="carouselExampleAutoplaying" className="carousel slide" data-bs-ride="carousel">
    <div className="carousel-inner">
      
      <div className="carousel-item active" data-bs-interval="3000">
        <div className="testi-wrapper text-center p-4">
          <div className="testi-img-box mb-3">
            <i className="bi bi-person-circle display-1 text-amber"></i>
          </div>
          <div className="rating mb-3">
                <i className="bi bi-star-fill text-amber1"></i>
                <i className="bi bi-star-fill text-amber1"></i>
                <i className="bi bi-star-fill text-amber1"></i>
                <i className="bi bi-star-fill text-amber1"></i>
            </div>
          <p className="testi-para fs-5">
            "The delivery speed of Flash Parcel is unbelievable! They delivered my international courier safely and exactly on time."
          </p>
          <h5 className="testi-name mt-3 text-amber">- Rajesh</h5>
        </div>
      </div>

      <div className="carousel-item" data-bs-interval="3000">
        <div className="testi-wrapper text-center p-4">
          <div className="testi-img-box mb-3">
            <i className="bi bi-person-circle display-1 text-amber"></i>
          </div>
          <div className="rating mb-3">
                <i className="bi bi-star-fill text-amber1"></i>
                <i className="bi bi-star-fill text-amber1"></i>
                <i className="bi bi-star-fill text-amber1"></i>
                <i className="bi bi-star-fill text-amber1"></i>
                <i className="bi bi-star-fill text-amber1"></i>
            </div>
          <p className="testi-para fs-5">
            "They are the best at handling fragile items! My glass furnishings arrived without a single scratch or any damage."
          </p>
          <h5 className="testi-name mt-3 text-amber">- Priya</h5>
        </div>
      </div>

      <div className="carousel-item" data-bs-interval="3000">
        <div className="testi-wrapper text-center p-4">
          <div className="testi-img-box mb-3">
            <i className="bi bi-person-circle display-1 text-amber"></i>
          </div>
          <div className="rating mb-3">
                <i className="bi bi-star-fill text-amber1"></i>
                <i className="bi bi-star-fill text-amber1"></i>
                <i className="bi bi-star-fill text-amber1"></i>
                <i className="bi bi-star-fill text-amber1"></i>
                <i className="bi bi-star-fill text-amber1"></i>
            </div>
          <p className="testi-para fs-5">
            "A reliable logistics partner for my startup. The pricing is very affordable, and the service quality is premium."
          </p>
          <h5 className="testi-name mt-3 text-amber">- Vignesh</h5>
        </div>
      </div>

    </div>

    <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="prev">
      <span className="carousel-control-prev-icon" aria-hidden="true"></span>
    </button>
    <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="next">
      <span className="carousel-control-next-icon" aria-hidden="true"></span>
    </button>
  </div>
</section>

{/* {statsection} */}

<section className='stat-sec py-5'>
   <div className='container'>
      <div className='row g-4'>
         
        <div className='col-md-3 col-6' data-aos="flip-left" data-aos-delay="200">
            <div className='stat-card'>
                <h3 className='stat-num'>10k+</h3>
                <p className='stat-label'>Parcels Delivered</p>
            </div>
         </div>

         <div className='col-md-3 col-6' data-aos="flip-left" data-aos-delay="400">
            <div className='stat-card'>
                <h3 className='stat-num'>500+</h3>
                <p className='stat-label'>Active Vehicles</p>
            </div>
         </div>

         <div className='col-md-3 col-6' data-aos="flip-left" data-aos-delay="600">
            <div className='stat-card'>
                <h3 className='stat-num'>99%</h3>
                <p className='stat-label'>On-time Delivery</p>
            </div>
         </div>

         <div className='col-md-3 col-6' data-aos="flip-left" data-aos-delay="800">
            <div className='stat-card'>
                <h3 className='stat-num'>24/7</h3>
                <p className='stat-label'>Customer Support</p>
            </div>
         </div>

      </div>
   </div>
</section>

</>

    )
}

export default Home;