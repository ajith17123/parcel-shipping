import '../assets/style/Cart.css';
import { Link } from 'react-router-dom';
import { NavHashLink } from 'react-router-hash-link';
import AOS from 'aos';
import 'aos/dist/aos.css';

function Cart () {
    return (

<>

<section className='book-track-sec py-5'>
  <div className='container'>
     <div className='row g-5 justify-content-center'>
        
     <div className='col-12 col-md-5' data-aos="fade-right">
        <div className='booking-card'>
            <h2 className='sec-head'>Book Parcel</h2>
            <p className='sub-head'>Select Your Parcel Type</p>

        <form>
            <div className='mb-4'>
                <select className='form-select form-control-lg rounded-3'>
                    <option value="">-- Choose Shipping Method --</option>
                    <option value="standard">Standard Shipping</option>
                    <option value="express">Express Delivery</option>
                    <option value="international">International Shipping</option>
                </select>
            </div>
            <button type="submit" className='btn-book w-100 fw-bold'>
                    Submit Booking
            </button>
        </form>

        </div>
     </div>

     <div className='col-12 col-md-5' data-aos="fade-left">
        <div className='tracking-card'>
            <h2 className='sec-head'>Track Parcel</h2>

        <form>
            <div className='mb-3'>
            <label className='form-label fw-bold'>Track by Order No.</label>
            <input type="text" className='form-control' placeholder='Enter Order Id' />
            </div>

            <div className='divider-text text-center'>- OR -</div>

            <div className='mb-4'>
            <label className='form-label fw-bold'>Track by Mail ID or Phone No.</label>
            <input type="text" className='form-control' placeholder='Enter Email or Phone' />
            </div>

            <button type="button" className='btn-track w-100 fw-bold'>
             Track Order
            </button>
        </form>

        </div>
     </div>

     </div>
  </div>
</section>

</>

    )
}

export default Cart;