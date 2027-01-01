import {useState,useEffect} from "react";
import {useNavigate, useParams} from "react-router";

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowLeft, faBoxOpen, faSpinner, faStar,faTag,faShoppingCart} from '@fortawesome/free-solid-svg-icons'

import bannerfurnituredetail from "../assets/img/banner/bannerfurnituredetail.jpg";

import axios from "axios";

const FurnitureDetailPage = () => {

    const {id} = useParams();
    const navigate = useNavigate();
    const [item,setItem] = useState(null);
    const [selectimage,setSelectimage] = useState(null);
    const [loading,setLoading] = useState(true);
    const [added,setAdded] = useState(false);

    useEffect(() => {

        axios.get(`https://dummyjson.com/products/${id}`)
        .then(res => {
            // console.log(res.data);

            setItem(res.data);
            setLoading(false);
            setSelectimage(res.data.thumbnail || res.data.images?.[0])

            // console.log(item);// null

            // check if product already exists in localStorage
            const getcarts = JSON.parse(localStorage.getItem("cart")) || [];
            const exists = getcarts.find(getcart => getcart.id === res.data.id);

            if(exists){
                setAdded(true);
            }

        }).catch(err =>{
            console.log(`Error fetching product : ${err}`);
            setLoading(false);
        })

    }, [id]);

    const addToCartHandler = () => {
        // console.log('hay');

        const cartdatas = JSON.parse(localStorage.getItem("cart")) || [];
        const exists = cartdatas.find(cartdata => cartdata.id === item.id);

        if(!exists){

            // method 1
            // cartdatas.push({...item,qty:1});
            // localStorage.setItem("cart",JSON.stringify(cartdatas));

            // method 2 : select only necessary fields to store in cart

            const cartitem = {
                thumbnail:item.thumbnail || item.images?.[0],
                id:item.id,
                title:item.title,
                description:item.description,
                price:item.price,
                qty:1
            }

            cartdatas.push(cartitem);
            localStorage.setItem("cart",JSON.stringify(cartdatas));
        }

        setAdded(true);
    }

    if(loading){
        {/*loading */}
        return (
            <div className="text-center">
                <FontAwesomeIcon icon={faSpinner} spinPulse size="2xl" className="text-warning" />
                <p className="mt-2">Loading Products...</p>
            </div>
        )
    }

    if(!item){
        return <p className="text-center text-danger">Product Not Found</p>
    }

    return(
        <div>
            <main className="bg-light text-light">

                {/*Start Banner Section */}
                <section className="text-center d-flex justify-content-center align-items-center" style={{
                    minHeight:'70vh',
                    backgroundImage: `url(${bannerfurnituredetail})`,
                    backgroundSize:'cover',
                    backgroundPosition:'center',
                    backgroundRepeat:'no-repeat',
                }}>
                    <div className="container bg-dark bg-opacity-50 rounded" style={{
                        padding:"30px 40px"
                    }}>
                        <h4 className="display-6">Furniture Collection</h4>
                        <p className="lead">Discover modern,stylish, and comfortable furniture for your home.</p>
                    </div>
                </section>
                {/*End Banner Section */}

                <section className="text-dark py-5">
                    <div className="container">

                        <button type="button" className="btn btn-outline-secondary mb-4" onClick={()=>navigate(-1)}><FontAwesomeIcon icon={faArrowLeft} /> Back</button>

                        {/*products card */}
                        <div className="row g-4">

                            {/*product image gallery */}
                                <div className="col-md-6 text-center">

                                    <div className="card shadow-sm p-4" style={{width:"90%"}}>
                                        <img src={selectimage || item.thumbnail || item.images?.[0]} className="img-thumbnail" style={{maxHeight:"400px",objectFit:"contain"}} alt={item.title} />
                                    </div>

                                    <div className="d-flex justify-content-center align-items-center gap-2 mt-3 flex-wrap">
                                        {
                                            item.images?.map((img,index)=>(
                                                <img key={index} src={img} className={`img-thumbnail ${selectimage === img ? 'border border-secondary border-2'  : ''}`} onClick={()=>setSelectimage(img)} style={{width:"80px",height:"80px",objectFit:"contain",cursor:"pointer"}} alt={item.title} />
                                            ))
                                        }

                                    </div>

                                </div>

                            {/*product info */}
                                <div className="col-md-6 text-dark">
                                    <h2>{item.title}</h2>
                                    <p className="text-muted">{item.description}</p>

                                    <h4 className="text-success">
                                        <FontAwesomeIcon icon={faTag} className="me-2" />
                                        {item.price}
                                    </h4>

                                    <p>
                                        <FontAwesomeIcon icon={faStar} className="text-warning me-2" />
                                        <b>{item.rating}</b>/5
                                    </p>

                                    <p>
                                        <FontAwesomeIcon icon={faBoxOpen} className="me-2" />
                                        Stock: <span className={item.stock > 0 ? 'text-success fw-bold' : 'text-danger fw-bold'}> {item.stock > 0 ? `${item.stock} available` : `Out of Stock`}</span>
                                    </p>

                                    <div>
                                        <button type="button" className="btn btn-dark me-2" onClick={addToCartHandler} disabled={added}>{added ? 'Added to Cart' : 'Add to Cart'}</button>
                                        {
                                            added && (
                                                <button type="button" className="btn btn-outline-primary" onClick={()=>navigate('/carts')}>
                                                    <FontAwesomeIcon icon={faShoppingCart} className="me-2" /> Go to Cart
                                                </button>
                                            )
                                        }
                                    </div>

                                </div>

                            {/*Relative Info */}
                                <div>
                                    <h4>Product Details</h4>
                                    <ul className="list-group">
                                        <li className="list-group-item"><b className="fw-bold">Brand :</b> {item.brand}</li>
                                        <li className="list-group-item"><b className="fw-bold">Category :</b> {item.category}</li>
                                        <li className="list-group-item"><b className="fw-bold">Discount :</b> {item.discountPercentage}% off</li>
                                    </ul>
                                </div>

                        </div>

                    </div>
                </section>

            </main>
        </div>
    )
}

export default FurnitureDetailPage;