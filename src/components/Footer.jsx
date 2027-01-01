import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {Link} from "react-router";

import favIcon from './../assets/img/fav/favicon.png'

const Footer = () => {

    const currenttime = new Date().getUTCFullYear();

    return(
        // Start Footer Section
        <footer className="p-5 bg-dark">

            <div className="container-fluid">

                <div className="row mx-auto">

                    <div className="col-md-3 col-sm-6">
                        <h5 className="text-white"><img src={favIcon} className="me-2" width="70" alt="favicon" onError={(e)=>{
                            e.target.onError = null;
                            e.target.src = "";
                        }} /> About <span className="text-uppercase">plannco</span></h5>
                        <p className="text-light small">Plannco Home Decoration Co.,Ltd is your trusted partner for modern interior design and renovation in Myanmar. We combine creative vision with skilled craftsmanship to turn everyday houses into stylish, comfortable homes.</p>
                    </div>

                    <div className="col-md-3 col-sm-6">
                        <h5 className="text-light mb-3">Visit Us</h5>
                        <ul className="list-unstyled">
                            <li className="nav-item"><Link to="/" className="footerlinks">Home</Link></li>
                            <li className="nav-item"><Link to="/abouts" className="footerlinks">About us</Link></li>
                            <li className="nav-item"><Link to="/properties" className="footerlinks">Properties</Link></li>
                            <li className="nav-item"><Link to="/services" className="footerlinks">Services</Link></li>
                            <li className="nav-item"><Link to="/customers" className="footerlinks">Customers</Link></li>
                            <li className="nav-item"><Link to="/furnitures" className="footerlinks">Furniture</Link></li>
                            <li className="nav-item"><Link to="/contact" className="footerlinks">Contact</Link></li>
                        </ul>
                    </div>

                    <div className="col-md-3 col-sm-6">
                        <h5 className="text-light mb-3">Need Help</h5>
                        <ul className="list-unstyled">
                            <li><a href="javascript:void(0);" className="footerlinks">Customers Services</a></li>
                            <li><a href="javascript:void(0);" className="footerlinks">Online Chat</a></li>
                            <li><a href="javascript:void(0);" className="footerlinks">Support</a></li>
                            <li><a href="javascript:void(0);" className="footerlinks">info@gmail.com</a></li>
                        </ul>
                    </div>

                    <div className="col-md-3 col-sm-6 text-light">
                        <h5 className="text-light mb-3">Contact Us</h5>
                        <p>l-9/19 Between Hlaing Thar Yar And, Min Kyaw Swar St, Yangon.</p>
                        <p>Phone  +95 9 769879625</p>
                    </div>

                    <div className="border-top d-flex justify-content-between">
                        <p className="text-light mt-5">&copy; <span id="autoyear">{currenttime}</span>  Copyright. Inc, All rights reserved.</p>
                        <div className="mt-5">
                            <a href="javascript:void(0);" className="text-light me-3"><FontAwesomeIcon icon="fa-brands fa-twitter" /></a>
                            <a href="javascript:void(0);" className="text-light me-3"><FontAwesomeIcon icon="fa-brands fa-instagram" /></a>
                            <a href="javascript:void(0);" className="text-light me-3"><FontAwesomeIcon icon="fa-brands fa-facebook" /></a>
                            <a href="javascript:void(0);" className="text-light me-3"><FontAwesomeIcon icon="fa-brands fa-youtube" /></a>
                        </div>
                    </div>

                </div>

            </div>

        </footer>
    )
}

export default Footer;