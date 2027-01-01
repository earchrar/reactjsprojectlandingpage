import {useState,useEffect} from "react";
import {useNavigate} from "react-router";

import {ToastContainer,toast,Bounce} from "react-toastify";

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowLeft, faShoppingCart, faTruck, faCreditCard, faMoneyBill, faTimes} from '@fortawesome/free-solid-svg-icons'

import {Elements,CardElement,useStripe,useElements} from "@stripe/react-stripe-js";
import {loadStripe} from "@stripe/stripe-js";

import axios from 'axios';
import BannerCheckout from "../assets/img/banner/bannercheckout.jpg";

const stripePromise = loadStripe('pk_test_51UjL8zRrJLyP4fXvJxy9bcJhhxqrgubrdCLFqiVnRNie9QyyKgXHeUVG5jxWGTP0ZPifUuK5imHoNFExCDBMjem400KtwsjaD7');

const CheckoutPage = () => {

    const navigate = useNavigate();
    const [cart,setCarts] = useState([]);
    const [form,setForm] = useState({
        fullname:"",
        email:"",
        phone:"",
        address:"",
        city:"",
        zip:"",
        country:""
    });

    const [payment,setPayment] = useState();
    const [bankSlip,setBankSlip] = useState(null);
    const [slipPreview,setSlipPreview] = useState(null);

    useEffect(() => {

        const getcarts = JSON.parse(localStorage.getItem("cart")) || [];
        setCarts(getcarts);

    }, []);

    const subtotal = cart.reduce((sum,cart) => sum + (cart.price * cart.qty),0);
    const shipping = subtotal < 300 ? 10 : 0;
    const tax = +(subtotal * 0.1).toFixed(2);
    const grandtotal = subtotal + shipping + tax;

    const changeHandler = (e) => {
        setForm({...form,[e.target.name]:e.target.value})
    }

    const qtychangeHandler = (productid,delta) => {

        const updatecarts = cart.map(cart=> (
            cart.id === productid ? {...cart,qty: Math.max(1,(cart.qty || 1)+delta)} : cart
        ))

        setCarts(updatecarts);
        localStorage.setItem('cart',JSON.stringify(updatecarts));

    }

    const bankslipHandler = (e) => {
        const file = e.target.files[0];
        console.log(file);

        if(file){
            setBankSlip(file);
            setSlipPreview(URL.createObjectURL(file));
        }

    }

    const placeorderHandler = async () => {

        if(cart.length === 0){
            toast.error("Your cart is empty");
            return;
        }

        if(!form.fullname || !form.email || !form.phone || !form.address){
            // console.log("No Form Data");
            toast.error("Please fill in all required info");
            return;
        }

        const orderData = {
            orderId:"ORD-"+Date.now(),
            items:cart,
            subtotal,
            shipping,
            tax,
            grandtotal,
            paymentmethod:payment
        }

        if(payment === "card"){
            // redirect to payment gateway
            toast.info("Proceed with card payment below.");
        }else if(payment === "bank"){
            // redirect to payment gateway
            // toast.info("Redirecting to bank info...");

            if(!bankSlip){
                toast.error("Please Upload Your bank Transfer slip!");
                return;
            }

            const formData = new FormData();

            formData.append("fullname",form.fullname);
            formData.append("email",form.email);
            formData.append("phone",form.phone);
            formData.append("address",form.address);
            formData.append("city",form.city);
            formData.append("zip",form.zip);
            formData.append("country",form.country);
            formData.append("grandtotal",grandtotal);
            formData.append("bankslip",bankSlip); // **** this name "bankslip"

            try{

                const res = await axios.post(`https://reactjsbootstrapprojectoneexpress.onrender.com/api/payments/bank`,formData,{
                    headers:{"Content-Type":"multipart/form-data"}
                })

                toast.success(`Bank Slip uploaded successfully!`);

                localStorage.removeItem("cart");
                setCarts([]);

                // Navigate to order success pages with orderData
                navigate("/order-success",{state:{orderData}});


            }catch(err){
                toast.error(`Upload failed. Please try again.`);
                console.error(err);
            }


        }else if(payment === "cod"){
            toast.success(`Order pleased with Cash on Delivery!`);

            localStorage.removeItem("cart");
            setCarts([]);

            // Navigate to order success pages with orderData
            navigate("/order-success",{state:{orderData}});
        }else{
            toast.error("Select a payment method.");
        }

    }

    const removeHandler = (productid) =>{
        const updatecart = cart.filter(cart => cart.id !== productid);
        setCarts(updatecart);
        localStorage.setItem("cart",JSON.stringify(updatecart))
    }

    // Stripe Card Form Components
    const StripPaymentForm = ({gdtotal,onSuccess}) => {

        const stripe = useStripe();
        const elements = useElements();
        const [loading,setLoading] = useState(false);

        if(!stripe || !elements) return;

        const submitHandler = async (e) => {

            e.preventDefault();

            setLoading(true); // start loading

            try{

                // https://reactjsbootstrapprojectoneexpress.onrender.com/create-payment-intent
                const {data} = await axios.post(`http://localhost:5000/create-payment-intent`,{
                    amount:gdtotal
                });

                const result = await stripe.confirmCardPayment(data.clientSecret,{
                    payment_method:{
                        card: elements.getElement(CardElement)
                    }
                })

                console.log(result);

                if(result.error){
                    toast.error(result.error.message);
                }else if(result.paymentIntent.status === "succeeded"){
                    toast.success("Payment Successful!");
                    onSuccess();
                }

            }catch(err){
                toast.error(`Payment failed. Please try again!`);
                console.log(err);
            }finally{
                setLoading(false); // end loading
            }

        }

        return (
            <form onSubmit={submitHandler} className="mt-3">

                <CardElement className="form-control border p-3 mb-3" />
                <button type="submit" className="w-100 btn btn-success d-flex justify-content-center align-items-center">
                    {loading ? (<><div className="spinner-border spinner-border-sm me-2">Processing...</div></>) : (<>Pay ${gdtotal.toFixed(2)}</>)}
                </button>
            </form>
        )

    }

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

                <ToastContainer
                    position="bottom-right"
                    autoClose={5000}
                    hideProgressBar={false}
                    newestOnTop={false}
                    closeOnClick={false}
                    rtl={false}
                    pauseOnFocusLoss
                    draggable
                    pauseOnHover
                    theme="light"
                    transition={Bounce}
                />

                {/*Start Banner Section */}
                <section className="text-center d-flex justify-content-center align-items-center" style={{
                    minHeight:'70vh',
                    backgroundImage: `url(${BannerCheckout})`,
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
                            <h4 className="fa-xxl"><FontAwesomeIcon icon={faShoppingCart} className="me-2" /> Checkout</h4>
                        </div>

                        <div className="row">

                            <div className="col-md-7">

                                {/*shipping form */}
                                    <div className="card shadow-sm mb-3">
                                        <div className="card-body">
                                            <h5 className="mb-3">
                                                <FontAwesomeIcon icon={faTruck} className="me-2" /> Shipping Information
                                            </h5>
                                            <form>
                                                <div className="row g-3">

                                                    <div className="col-md-6">
                                                        <label htmlFor="fullname" className="form-label">Full Name *</label>
                                                        <input type="text" name="fullname" id="fullname" className="form-control" placeholder="Enter Your Full Name" value={form.fullname} onChange={changeHandler} required />
                                                    </div>

                                                    <div className="col-md-6">
                                                        <label htmlFor="email" className="form-label">Email *</label>
                                                        <input type="email" name="email" id="email" className="form-control" placeholder="Enter Your Email" value={form.email} onChange={changeHandler} required />
                                                    </div>

                                                    <div className="col-md-6">
                                                        <label htmlFor="phone" className="form-label">Phone *</label>
                                                        <input type="text" name="phone" id="phone" className="form-control" placeholder="Enter Your Phone"  value={form.phone} onChange={changeHandler} required />
                                                    </div>

                                                    <div className="col-md-12">
                                                        <label htmlFor="address" className="form-label">Address *</label>
                                                        <input type="text" name="address" id="address" className="form-control" placeholder="Enter Your Address" value={form.address} onChange={changeHandler}  />
                                                    </div>

                                                    <div className="col-md-4">
                                                        <label htmlFor="city" className="form-label">City *</label>
                                                        <input type="text" name="city" id="city" className="form-control" placeholder="Enter Your City" value={form.city} onChange={changeHandler}   />
                                                    </div>

                                                    <div className="col-md-4">
                                                        <label htmlFor="zip" className="form-label">Zip zip *</label>
                                                        <input type="text" name="zip" id="zip" className="form-control" placeholder="Enter Your Zip Code" value={form.zip} onChange={changeHandler}   />
                                                    </div>

                                                    <div className="col-md-4">
                                                        <label htmlFor="country" className="form-label">Country *</label>
                                                        <input type="text" name="country" id="country" className="form-control" placeholder="Enter Your Country" value={form.country} onChange={changeHandler}   />
                                                    </div>

                                                </div>
                                            </form>
                                        </div>
                                    </div>

                                {/*payment method */}
                                    <div className="card shadow-sm mb-4">
                                        <div className="card-body">

                                            <h5><FontAwesomeIcon icon={faCreditCard} className="me-2" /> Payment Method</h5>

                                            {/*Radio Buttons */}

                                            {
                                                ["card","bank","cod"].map(method=>(
                                                    <div className="form-check" key={method}>
                                                        <input type="radio" name="payment" id={`${method}-payment`} className="form-check-input" value={method} onChange={(e)=>setPayment(e.target.value)} />
                                                        <label htmlFor={`${method}-payment`} className="form-check-label">
                                                            {
                                                                method === "card" ? "Credit / Debit Card" : method === "bank" ? "Bank Transfer" : "Cash On Delivery"
                                                            }
                                                        </label>
                                                    </div>
                                                ))
                                            }

                                            {/*show / hide card form */}
                                                {
                                                    payment === "card" && (

                                                        <Elements stripe={stripePromise}>
                                                            <StripPaymentForm gdtotal={grandtotal} onSuccess={
                                                                ()=>{
                                                                    const orderData = {
                                                                        orderId:"ORD-"+Date.now(),
                                                                        items:cart,
                                                                        subtotal,
                                                                        shipping,
                                                                        tax,
                                                                        grandtotal,
                                                                        paymentmethod:payment
                                                                    }

                                                                    localStorage.removeItem("cart");
                                                                    setCarts([]);

                                                                    // Navigate to order success pages with orderData
                                                                    navigate("/order-success",{state:{orderData}});
                                                                }
                                                            } />
                                                        </Elements>
                                                    )
                                                }

                                            {/*show / hide card form */}
                                                {
                                                    payment === "bank" && (
                                                        <div className="border p-3 rounded bg-light mt-3">
                                                            <h6>Bank Transfer Instruction</h6>
                                                            <p className="text-muted mb-2">Please transfer the total amount to our bank.</p>
                                                            <ul>
                                                                <li><strong className="fw-bold">Bank :</strong> KBZ Pay</li>
                                                                <li><strong className="fw-bold">Kpay Name :</strong> R zar ni</li>
                                                                <li><strong className="fw-bold">Kay no :</strong> 09769879625</li>
                                                            </ul>

                                                            <label className="form-label fw-bold">Upload Payment Slip *</label>
                                                            <input type="file" className="form-control mb-3" onChange={bankslipHandler} accept="image/*,application/pdf"/>

                                                            {
                                                                slipPreview && (
                                                                    <div>
                                                                        <p className="mb-1">Preview :</p>
                                                                        <img src={slipPreview} className="img-fluid rounded border" style={{maxHeight:"250px",objectFit:"contain"}} alt="bank Slice preview" />
                                                                    </div>
                                                                )
                                                            }

                                                        </div>
                                                    )
                                                }

                                        </div>
                                    </div>

                            </div>

                            <div className="col-md-5">
                                <div className="card shadow-sm mb-4">
                                    <div className="card-body">
                                        <h5 className="mb-3">Order Summary</h5>
                                        <ul className="list-group">

                                            {
                                                cart.map((cart,index)=>(
                                                    <li key={cart.id} className="list-group-item d-flex justify-content-between align-items-center">
                                                        <div>
                                                            <h6 className="my-0"><span className="me-2">{index+1}.</span>{cart.title}</h6>

                                                            {/*Qty Control */}
                                                                <div className="d-flex mt-3">
                                                                    <button type="button" className="btn btn-sm btn-outline-dark rounded-circle d-flex justify-content-center align-items-center" style={{width:"20px",height:"20px"}} onClick={()=>qtychangeHandler(cart.id,-1)}> - </button>
                                                                    <small className="fw-bold mx-2">Qty: {cart.qty}</small>
                                                                    <button type="button" className="btn btn-sm btn-outline-dark rounded-circle d-flex justify-content-center align-items-center" style={{width:"20px",height:"20px"}} onClick={()=>qtychangeHandler(cart.id,1)}> + </button>
                                                                </div>

                                                        </div>

                                                        <div>
                                                            <span>$ {(cart.price * cart.qty).toFixed(2)}</span>
                                                            <button className="btn btn-link text-sm" onClick={()=>removeHandler(cart.id)}>
                                                                <FontAwesomeIcon icon={faTimes} className="" />
                                                            </button>
                                                        </div>

                                                    </li>
                                                ))
                                            }

                                            <li className="list-group-item d-flex justify-content-between align-items-center">
                                                <strong>Subtotal</strong>
                                                <span>$ {subtotal}</span>
                                            </li>
                                            <li className="list-group-item d-flex justify-content-between align-items-center">
                                                <strong>Shipping</strong>
                                                <span>{shipping === 0 ? 'Free' : `$ ${shipping.toFixed(2)}`}</span>
                                            </li>
                                            <li className="list-group-item d-flex justify-content-between align-items-center">
                                                <strong>Tax (10%)</strong>
                                                <span>$ {tax.toFixed(2)}</span>
                                            </li>
                                            <li className="list-group-item d-flex justify-content-between align-items-center">
                                                <strong>Grand Total</strong>
                                                <span>$ {grandtotal.toFixed(2)}</span>
                                            </li>
                                        </ul>

                                        {/*button hide when "card" selected */}

                                            {
                                                payment !== "card" && (
                                                    <button className="w-100 btn btn-dark mt-2" onClick={placeorderHandler}>
                                                        <FontAwesomeIcon icon={faMoneyBill} className="me-2" />
                                                        {
                                                            payment === "bank" ? "Pay with Bank" : payment === "cod" ? "Place Order" : "Select Payment Method"
                                                        }
                                                    </button>
                                                )
                                            }

                                    </div>
                                </div>
                            </div>

                        </div>

                    </div>
                </section>

            </main>
        </div>
    )
}

export default CheckoutPage;