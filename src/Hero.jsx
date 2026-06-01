import shoe from "./images/shoes image.png";
import amazon from "./images/amazon_icon.png"
const Hero = ()=>{
    return(
        <section className="hero">
            <div className="hero-content">
                <h1>
                    YOUR FEET DESERVE THE BEST
                </h1>
                <p>
                    YOUR FEET DESERVE THE BEST AND WE'RE HERE
                    TO HELP YOU WITH OUR SHOES.
                </p>
               <div className="hero-btns">
                   <button className="shop-btn">Shop Now</button>
                   <button className="category-btn">Category</button>
               </div>
              <div className="shopping">
  <p>Also Available On</p>

  <div className="brand-icons">
    <span><img src={amazon}alt="amazon icon" /></span>
  </div>
</div>
            </div>
            <div className="hero-image">
                <img src={shoe} alt="Nike Shoe" />
            </div>
        </section>

    )
}
export default Hero