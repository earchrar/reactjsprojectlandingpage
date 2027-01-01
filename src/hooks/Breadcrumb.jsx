import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {Link,useLocation} from 'react-router'
import {faHome} from "@fortawesome/free-solid-svg-icons";

const Breadcrumb = () => {

    const location = useLocation();
    const pathenames = location.pathname.split("/").filter(value=>value);

    const routeNameMaps = {
        abouts:"Abouts",
        properties:"Properties",
        services:"Services",
        customers:"Customers",
        furnitures:"Furnitures",
        carts:"Shopping Cart",
        checkout:"Checkout",
        "order-success":"Order Success",
        contact:"Contact Us"
    };

    return (
        <nav className="bg-dark pt-3">
            <ol className="container breadcrumb mb-0 text-white breadcrumb-darks">

                <li className="breadcrumb-item">
                    <Link to="/" className="text-white text-decoration-none">
                        <FontAwesomeIcon icon={faHome} className="me-2" /> Home
                    </Link>
                </li>

                {
                    pathenames.map((value,idx)=>{
                        const to = "/"+pathenames.slice(0,idx+1).join("/"); // /contact
                        const isLast = idx === pathenames.length - 1;// 0 === 1-1 ==== 0 = true , 1 === 2-1 === 1 == true
                        const label = routeNameMaps[value] || value.replace('-'," ");

                        // console.log(to);
                        // console.log(isLast);

                        return isLast ? (
                            <li key={idx} className="breadcrumb-item text-white active">
                                {label}
                            </li>
                        ) : (
                            <li key={idx} className="breadcrumb-item">
                                <Link to={to} className="text-white text-decoration-none">
                                    {label}
                                </Link>
                            </li>
                        )
                    })
                }


            </ol>
        </nav>
    )

}

export default  Breadcrumb;