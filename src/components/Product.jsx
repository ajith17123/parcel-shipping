import '../assets/style/Product.css';
import { Link } from 'react-router-dom';
import { NavHashLink } from 'react-router-hash-link';
import AOS from 'aos';
import 'aos/dist/aos.css';
import s1 from '../assets/images/s1.jpg';
import s2 from '../assets/images/s2.jpg';
import s3 from '../assets/images/s3.jpg';
import s4 from '../assets/images/s4.jpg';


function Product () {

  const prodinfo = [
        { id: 1, img: s1, name: "Standard Shipping", price: "40" },
        { id: 2, img: s2, name: "Express Delivery", price: "120" },
        { id: 3, img: s3, name: "International Cargo", price: "1500" },
        { id: 4, img: s4, name: "Fragile & Safe Pack", price: "80" },
    ];

    return (

<>

<section className='prod-sec py-5'>
   <div className='container'>
    <h2 className='sec-tite' data-aos="fade-down">Our Services</h2>
       <div className='row'>
         
    {prodinfo.map((item) => (
        <div className='col-md-3 col-12' key={item.id} data-aos="fade-up">
           <div className='card prod-card'>
            
             <div className='card-img'>
               <img src={item.img} alt={item.name} className='img-fluid prod-img' />
             </div>

             <div className='card-body'>
                 <h5 className='card-title'>{item.name}</h5>
                 <div className='price-box'>
                     <p className='price'>Starting From <span className='price-s'><i className="bi bi-currency-rupee"></i>{item.price}</span></p>
                 </div>
             </div>

             <button className='prod-btn'>Check Now</button>

           </div>
        </div>
    ))}

       </div>
   </div>
</section>

</>

    )
}

export default Product;