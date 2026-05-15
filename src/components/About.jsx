import '../assets/style/About.css';
import { Link } from 'react-router-dom';
import { NavHashLink } from 'react-router-hash-link';
import AOS from 'aos';
import 'aos/dist/aos.css';
import a1 from '../assets/images/a1.jpg';
import a2 from '../assets/images/a2.jpg';

function About () {
    return (

<>

{/* {aboutsection} */}

<section className='about-sec py-5'>
   <div className='container'>
    <h2 className='sec-head' data-aos="fade-down">Who We Are</h2>
    <div className='row g-4 align-items-center'>
       
       <div className='col-12 col-md-4' data-aos="fade-right" data-aos-delay="200">
            <div className='about-img-box'>
            <img src={a1} alt="Shipping Logistics" className='img-fluid rounded about-side-img' />
            </div>
       </div>

       <div className='col-12 col-md-4 text-center' data-aos="zoom-in" data-aos-delay="400">
          <div className='about-content-box'>
             <p className='about-text-para'>
                    Flash Parcel is a premier logistics provider committed to bridging distances with speed and reliability. 
                    Our journey started with a simple mission: to make shipping seamless for every individual and business. 
                    With a vast network across the country, we ensure that your parcels are handled with the utmost care. 
                    We leverage advanced tracking technology to give you real-time peace of mind during transit. 
             </p>
          </div>
       </div>

       <div className='col-12 col-md-4' data-aos="fade-left" data-aos-delay="200">
            <div className='about-img-box'>
            <img src={a2} alt="Shipping Logistics" className='img-fluid rounded about-side-img' />
            </div>
       </div>


    </div>
   </div>
</section>

{/* {getintouchsection} */}

<section className='gettouch-sec py-5' id='cont'>
   <div className='container'>
       <h2 className='sect-tit' data-aos="fade-up">Get In Touch</h2>
       <div className='row g-4'>
         
       <div className='col-12 col-md-6' data-aos="fade-right">
          <div className='contact-card h-100'>
            <h4 className='get-title'>Message Us</h4>
            <form>
                <div className='mb-3'>
                   <label className='form-label'>Name</label>
                   <input type="text" className='form-control' placeholder='Enter Name' />
                </div>
                <div className='mb-3'>
                    <label className='form-label'>Email</label>
                    <input type="email" className='form-control' placeholder='Enter Mail-Id' />
                </div>
                <div className='mb-3'>
                     <label className='form-label'>Message</label>
                     <textarea className='form-control' rows={5} placeholder='How Can We Help You?'></textarea>
                </div>
                <button type='submit' className='btn-send'>Send Message</button>
            </form>
          </div>
       </div>

       <div className='col-12 col-md-6' data-aos="fade-left">
         <div className='map-card h-100'>
            <iframe 
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.284707165037!2d80.2588143!3d13.080517!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52661073860d5b%3A0xea0e0e0e0e0e0e0e!2sChennai%20Central!5e0!3m2!1sen!2sin!4v1715690000000!5m2!1sen!2sin" 
                        width="100%" 
                        height="100%" 
                        allowFullScreen="" 
                        loading="lazy">
            </iframe>
         </div>
       </div>

       </div>
   </div>
</section>

{/* {contactsection} */}

<section className='cont-section py-5' data-aos="fade-up">
   <div className='social-contact-box justify-content-center' >
      <a href="tel:+919958726897" className="contact-btn call">
        <i className="bi bi-telephone-fill"></i> Call Now
    </a>
    <a href="https://wa.me/919958726897" target="_blank" className="contact-btn whatsapp">
        <i className="bi bi-whatsapp"></i> WhatsApp
    </a>
    <a href="https://instagram.com" target="_blank" className="contact-btn insta">
        <i className="bi bi-instagram"></i> Instagram
    </a>
    <a href="mailto:support@foodtrain.com" className="contact-btn mail">
        <i className="bi bi-envelope-fill"></i> Email Us
    </a>
    <a href="https://youtube.com" target="_blank" className="contact-btn youtube">
        <i className="bi bi-youtube"></i> YouTube
    </a>
   </div>
</section>

</>

    )
}

export default About;