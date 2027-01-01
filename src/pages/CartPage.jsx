import {useState,useEffect} from "react";
import {useNavigate} from "react-router";

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {faArrowLeft, faShoppingCart, faTag, faTrash} from '@fortawesome/free-solid-svg-icons'

import bannercart from "../assets/img/banner/bannercart.jpg";

const CartPage = () => {

    const navigate = useNavigate();
    const [cart,setCarts] = useState([]);

    useEffect(() => {

        const getcarts = JSON.parse(localStorage.getItem("cart")) || [];
        setCarts(getcarts);

    }, []);

    const qtychangeHandler = (productid,delta) => {

        const updatecarts = cart.map(cart=> (
            cart.id === productid ? {...cart,qty: Math.max(1,(cart.qty || 1)+delta)} : cart
        ))

        setCarts(updatecarts);
        localStorage.setItem('cart',JSON.stringify(updatecarts));

    }

    const removeHandler = (productid) =>{
        const updatecart = cart.filter(cart => cart.id !== productid);
        setCarts(updatecart);
        localStorage.setItem("cart",JSON.stringify(updatecart));
    }

    const clearHandler = () =>{
        setCarts([]);
        localStorage.removeItem("cart");
    }

    const total = cart.reduce((prev,next)=> prev+next.price * (next.qty || 1),0);
    console.log(typeof total);

    if(cart.length === 0){
        return (
            <div className="container text-center py-5">
                <h4>Your cart is empty</h4>
                <button type="button" className="btn btn-outline-secondary mb-4" onClick={()=>navigate("/furnitures")}><FontAwesomeIcon icon={faArrowLeft} /> Back to Shop</button>
            </div>
        )
    }

    return(
        <div>
            <main className="bg-light text-light">

                {/*Start Banner Section */}
                <section className="text-center d-flex justify-content-center align-items-center" style={{
                    minHeight:'70vh',
                    backgroundImage: `url(${bannercart})`,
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

                        <div className="d-flex justify-content-between align-items-center mx-2 my-2">
                            <h4 className="fa-xxl"><FontAwesomeIcon icon={faShoppingCart} className="me-2" /> Your Cart</h4>
                            <button type="button" className="btn btn-sm btn-danger" onClick={clearHandler}>Clear Cart</button>
                        </div>

                        {/*products card */}
                        <div className="row g-4">

                            {/*product image gallery */}

                            {
                                cart.map(cart=>(
                                    <div key={cart.id} className="col-lg-4 col-md-6 text-center">

                                        <div className="card h-100 shadow-sm">
                                            <img src={cart.thumbnail || cart.images?.[0]} className="card-img-top p-3" style={{maxHeight:"200px",objectFit:"contain"}} alt={cart.title} />

                                            <div className="card-body d-flex flex-column">
                                                <span className="card-title">{cart.title}</span>
                                                <span className="text-muted small mb-3">{cart.description.substring(0,70)}....</span>

                                                <div className="d-flex justify-content-between mt-auto">
                                                    <span className="fw-bold text-success">
                                                        <FontAwesomeIcon icon={faTag} className="me-1" /> ${cart.price}
                                                    </span>

                                                    {/*Qty Control */}
                                                    <div className="d-flex">
                                                        <button type="button" className="btn btn-sm btn-outline-dark rounded-circle d-flex justify-content-center align-items-center" style={{width:"20px",height:"20px"}} onClick={()=>qtychangeHandler(cart.id,-1)}> - </button>
                                                        <small className="fw-bold mx-2">Qty: {cart.qty}</small>
                                                        <button type="button" className="btn btn-sm btn-outline-dark rounded-circle d-flex justify-content-center align-items-center" style={{width:"20px",height:"20px"}} onClick={()=>qtychangeHandler(cart.id,1)}> + </button>
                                                    </div>

                                                    <button className="btn btn-sm btn-outline-danger" onClick={()=>removeHandler(cart.id)}>
                                                        <FontAwesomeIcon icon={faTrash} className="" />
                                                    </button>
                                                </div>

                                            </div>
                                        </div>

                                    </div>
                                ))
                            }

                        </div>

                        {/* cart Total */}
                        <div className="mt-5 rounded shadow-sm p-4">
                            <h4>Total : <span className="text-success">$ {total.toFixed(2)}</span></h4>
                            <button type="button" className="btn btn-dark mt-3" onClick={()=>navigate('/checkout')}>Proceed to Checkout</button>
                        </div>

                    </div>
                </section>

            </main>
        </div>
    )
}

export default CartPage;