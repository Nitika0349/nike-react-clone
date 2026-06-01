import nike from "./images/nike_logo.png"
const Navbar= ()=>{
    return(
        <div className="">
            <nav>
                <h2><img src={nike} alt="nike logo" /></h2>
                <ul>
                    <li>MENU</li>
                    <li>LOCATION</li>
                    <li>ABOUT</li>
                    <li>CONTACT</li>
                </ul>
                <button className="login-btn">login</button>
            </nav>
        </div>
    )
}
export default Navbar;