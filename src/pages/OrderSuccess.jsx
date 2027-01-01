import {useState,useEffect} from "react";
import {useNavigate,useLocation} from "react-router";

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {faCheckCircle,faArrowLeft} from '@fortawesome/free-solid-svg-icons'

import bannercart from "../assets/img/banner/bannercart.jpg";

const OrderSuccess = () => {

    const navigate = useNavigate();
    const {state} = useLocation();
    const orderData = state?.orderData;

    useEffect(() => {

        // console.log("State : ",state);
        // console.log("State : ",state.orderData);
        // console.log(orderData);

    }, []);

    if(!orderData){
        // if someone visits / order-success directly
        return (
            <div className="container text-center py-5">
                <h2>No Order Found</h2>
                <button className="btn btn-dark mt-3" onClick={()=>navigate("/")}>Go Home</button>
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
                        <h4 className="display-6">Order Success</h4>
                        <p className="lead">Discover modern,stylish, and comfortable furniture for your home.</p>
                    </div>
                </section>
                {/*End Banner Section */}

                <div className="container text-center text-dark py-5">

                    <FontAwesomeIcon icon={faCheckCircle} size="4x" className="text-success mb-3" />
                    <h2 className="fw-bold">Thank You</h2>
                    <p>Your order has been placed successfully</p>

                    {/*Order Info */}
                        <div className="card shadow-sm p-4 my-3">
                            <h5>Order Summary</h5>
                            <ul className="list-group">
                                <li className="list-group-item d-flex justify-content-between">
                                    <span>Order Id</span>
                                    <span>{orderData.orderId}</span>
                                </li>
                                <li className="list-group-item d-flex justify-content-between">
                                    <span>Payment Type</span>
                                    <span>{orderData.paymentmethod}</span>
                                </li>
                                <li className="list-group-item d-flex justify-content-between">
                                    <span>Grand Total Paid (inc . tax+ship)</span>
                                    <span>{orderData.grandtotal.toFixed(2)}</span>
                                </li>
                            </ul>
                        </div>

                    {/*Items List */}
                        <div className="card shadow-sm p-4 my-3">
                            <h5>Items Ordered</h5>
                            <ul className="list-group">
                                {
                                    orderData.items.map((item,index)=>(
                                        <li key={index} className="list-group-item d-flex justify-content-between">
                                            <span>{item.title} x {item.qty}</span>
                                            <span>${(item.price * item.qty).toFixed(2)}</span>
                                        </li>
                                    ))
                                }

                            </ul>
                        </div>

                    {/*Buttons */}
                        <div className="">
                            <button type="button" className="btn btn-outline-secondary" onClick={()=>navigate('/furnitures')}>
                                <FontAwesomeIcon icon={faArrowLeft} className="me-2" /> Continue Shopping
                            </button>
                        </div>

                </div>

            </main>
        </div>
    )
}

export default OrderSuccess;