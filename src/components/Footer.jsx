import '../assets/style/Footer.css';
import { Link } from 'react-router-dom';
import { NavHashLink } from 'react-router-hash-link';
import AOS from 'aos';
import 'aos/dist/aos.css';

function Footer () {
    return (

<>

<footer className="footer-sec py-5">
            <div className="container">
                <div className="row g-4">
                    
                    <div className="col-12 col-md-4">
                        <h3 className="footer-brand mb-3">
                            <i className="bi bi-mailbox me-2"></i>Flash Parcel
                        </h3>
                        <p className="footer-about">
                            Flash Parcel is your reliable partner for swift and secure shipping solutions. 
                            From local couriers to international cargo, we move your world with care and speed.
                        </p>
                        <div className="social-links d-flex gap-3 justify-content-center">
                            <a href="#"><i className="bi bi-facebook"></i></a>
                            <a href="#"><i className="bi bi-instagram"></i></a>
                            <a href="#"><i className="bi bi-twitter-x"></i></a>
                            <a href="#"><i className="bi bi-linkedin"></i></a>
                        </div>
                    </div>

                    <div className="col-12 col-md-2">
                        <h5 className="footer-title">Services</h5>
                        <ul className="footer-links list-unstyled">
                            <li><Link className='foot-text' to="/product">Standard Shipping</Link></li>
                            <li><Link className='foot-text' to="/product">Express Delivery</Link></li>
                            <li><Link className='foot-text' to="/product">International Cargo</Link></li>
                            <li><Link className='foot-text' to="/product">Freight Services</Link></li>
                        </ul>
                    </div>

                    <div className="col-12 col-md-2">
                        <h5 className="footer-title">Support</h5>
                        <ul className="footer-links list-unstyled">
                            <li><Link className='foot-text' to="/about">Who We Are</Link></li>
                            <li><Link className='foot-text' to="/cart">Track Parcel</Link></li>
                            <li><Link className='foot-text' to="/about#cont">Contact Us</Link></li>
                            <li><Link className='foot-text' to="/login">Terms & Conditions</Link></li>
                        </ul>
                    </div>

                    <div className="col-12 col-md-4">
                        <h5 className="footer-title">Get in Touch</h5>
                        <p className='foot-a'><i className="bi bi-geo-alt-fill me-2"></i> Parcel Service, Chennai, India</p>
                        <p className='foot-a'><i className="bi bi-telephone-fill me-2"></i> +91 99564 59865</p>
                        <p className='foot-a'><i className="bi bi-envelope-fill me-2"></i> flashparcel@gmail.com</p>
                        <div className="mt-3">
                            <input type="email" className="form-control mb-2" placeholder="Subscribe for Updates" />
                            <button className="btn-foot w-100 fw-bold">Subscribe</button>
                        </div>
                    </div>
                </div>

                <hr className="mt-5 mb-4 footer-hr" />

                <div className="row">
                    <div className="col-12 text-center">
                        <p className="copyright-text">
                            © 2026 Flash Parcel Logistics. All Rights Reserved.
                        </p>
                    </div>
                </div>
            </div>
        </footer>

</>

    )
}

export default Footer;