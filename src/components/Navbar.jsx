import favIcon from './../assets/img/fav/favicon.png'
import {Link} from "react-router";
import {useEffect, useState} from "react";

const Navbar = () => {

    const [scrolled,setScrolled] = useState(false);
    const [isOpen,setIsOpen] = useState(false);

    useEffect(() => {

        const scrollHandler = () => {
            const getscrollTop = window.scrollY || document.documentElement.scrollTop;

            setScrolled(getscrollTop >= 100);
        }

        window.addEventListener("scroll",scrollHandler);

    }, []);

    return(
        <>
            {/*Start Nav Bar*/}
                <nav className={`navbar navbar-expand-md fixed-top ${scrolled ? 'navmenus' : ' '}`}>

                    <Link to="/" className="navbar-brand text-light mx-4">
                        <img src={favIcon} width="50" alt="favicon" />
                        <span className="text-uppercase fw-bold h4 d-none d-md-inline">Plannco <span className="h5"> Home Decoration</span></span>
                    </Link>

                    <button className={`navbar-toggler navbuttons ${isOpen ? 'crossxs' : ''}`} data-bs-toggle="collapse" data-bs-target="#nav" onClick={()=>setIsOpen(!isOpen)}>
                        <div className="bg-light lines1"></div>
                        <div className="bg-light lines2"></div>
                        <div className="bg-light lines3"></div>
                    </button>

                    <div id="nav" className="navbar-collapse collapse justify-content-end text-uppercase fw-bold">
                        <ul className="navbar-nav">
                            <li className="nav-item"><Link to="/" className="nav-link mx-2 menuitems">home</Link></li>
                            <li className="nav-item"><Link to="/abouts" className="nav-link mx-2 menuitems">about us</Link></li>
                            <li className="nav-item"><Link to="/properties" className="nav-link mx-2 menuitems">properties</Link></li>
                            <li className="nav-item"><Link to="/services" className="nav-link mx-2 menuitems">services</Link></li>
                            <li className="nav-item"><Link to="/customers" className="nav-link mx-2 menuitems">customers</Link></li>
                            <li className="nav-item"><Link to="/furnitures" className="nav-link mx-2 menuitems">furniture</Link></li>
                            <li className="nav-item"><Link to="/contact" className="nav-link mx-2 menuitems">contact</Link></li>
                        </ul>
                    </div>

                </nav>
            {/* End Nav Bar */}
        </>
    )
}

export default Navbar;