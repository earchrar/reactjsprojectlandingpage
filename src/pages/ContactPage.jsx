import {useEffect, useState} from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

import {fetchClientsays} from './../store/clientsaySlice.js'
import {submitContactForm,resetFormState} from './../store/contactFormSlice.js'
import {useDispatch,useSelector} from 'react-redux';

import bannercontact from "../assets/img/banner/bannercontact.jpg";

const ContactPage = () => {

    const {loading:clientsayLoading,error:clientsayError,datas} = useSelector(state => state.clientsays);
    const {loading:formLoading,error:formError,successMessage} = useSelector(state => state.contactsforms);

    const [formData,setFormData] = useState({name:'',email:'',message:''})

    const dispatch = useDispatch();

    const changeHandler = (e) => {
        setFormData({...formData,[e.target.name] : e.target.value})
    }

    const submitHandler = (e) => {
        e.preventDefault();

        dispatch(submitContactForm(formData));
    }

    useEffect(() => {

        dispatch(fetchClientsays());

        if(successMessage){
            setFormData({name:'',email:'',message:''});
            setTimeout(()=>dispatch(resetFormState()),5000);
        }

    }, [successMessage,dispatch]);

    return(
        <div className="bg-light text-light">

            {/*Start Banner Section */}
                <section className="text-center d-flex justify-content-center align-items-center" style={{
                    minHeight:'70vh',
                    backgroundImage: `url(${bannercontact})`,
                    backgroundSize:'cover',
                    backgroundPosition:'center',
                    backgroundRepeat:'no-repeat',
                }}>
                    <div className="container bg-dark bg-opacity-50 rounded" style={{
                        padding:"30px 40px"
                    }}>
                        <h4 className="display-6">Let's Connect</h4>
                        <p className="lead">Have question ? Our team is here to help!</p>
                    </div>
                </section>
            {/*End Banner Section */}

            <section className="bg-black text-light py-5">
                <div className="container text-center">

                    <div className="text-center mb-5">
                        <h3 className="fw-bold mb-4">What Our Clients Say</h3>
                        <p className="lead">Trusted by thousands of customers worldwide</p>
                    </div>

                    {clientsayLoading && <p className="text-light text-center">Loading...</p>}
                    {clientsayError && <p className="text-light text-center">Error... {clientsayError}</p>}

                    <div className="row g-4">

                        {
                            datas.map((data,idx)=>(
                                <div className="col-lg-4" key={idx}>
                                    <div className="card h-100 bg-dark border-light border-1 rounded-3">
                                        <div className="card-body p-4">
                                            <div className="d-flex align-items-center mb-4">
                                                <img src={`https://randomuser.me/api/portraits/${data.gender === "male" ? 'men' : 'women'}/${data.avatarId}.jpg`} className="rounded-circle me-3" width="60" height="60" alt={data.avatarId} />
                                                <div className="">
                                                    <h5 className="text-light mb-0">{data.name}</h5>
                                                    <p className="text-light mb-0">{data.role}</p>
                                                </div>
                                            </div>
                                            <p className="card-text text-light">"{data.feedback}"</p>
                                            <div className="text-warning">

                                                {
                                                    Array.from({length:Math.floor(data.rating)},(_,index)=>(
                                                        <FontAwesomeIcon icon={"fa-solid fa-star"} key={index} />
                                                    ))
                                                }

                                                {
                                                    data.rating % 1 !== 0 && <FontAwesomeIcon icon={"fa-solid fa-star-half"} />
                                                }

                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))
                        }

                    </div>

                </div>
            </section>

            <section className="bg-light text-dark py-5">
                <div className="container">
                    <h3 className="text-center mb-5">Send Us a Message</h3>

                    <div className="row justify-content-center">
                        <div className="col-md-8">
                            <form onSubmit={submitHandler}>
                                <div className="row">
                                    <div className="col-md-6 mb-3">
                                        <label htmlFor="name" className="form-label">Your Name</label>
                                        <input type="text" name="name" id="name" value={formData.name} onChange={changeHandler} className="form-control form-control-sm" placeholder="Enter your Name" autoFocus required />
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <label htmlFor="email" className="form-label">Your Email</label>
                                        <input type="email" name="email" id="email" value={formData.email} onChange={changeHandler} className="form-control form-control-sm" placeholder="Enter your Email" required />
                                    </div>
                                    <div className="mb-3">
                                        <label htmlFor="message" className="form-label">Your Message</label>
                                        <textarea name="message" id="message" value={formData.message} onChange={changeHandler} className="form-control form-control-sm" rows="5" placeholder="Write your name here" required />
                                    </div>

                                    {formLoading && <p className="text-primary px-4">Loading...</p>}
                                    {formError && <p className="text-danger">Error : {formError}</p>}
                                    {successMessage && <p className="text-success">{successMessage}</p>}

                                    <div className="text-end">
                                        <button type="submit" className="btn btn-primary px-4">Submit</button>
                                    </div>
                                </div>
                            </form>
                        </div>
                        \
                    </div>

                </div>
            </section>

            <section>
                <div className="container-fluid p-0">
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3817.090081892803!2d96.16511481155231!3d16.920848116009278!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30c19143b9642ba5%3A0x2ed9db89d2acb36d!2sPHP%20Electronic%20and%20Mobile%20Accessories!5e0!3m2!1sen!2smm!4v1795714871554!5m2!1sen!2smm"
                        width="100%"
                        height="300"
                        style={{border:0}}
                        allowFullScreen=""
                        loading="lazy"
                        referrerPolicy="strict-origin-when-cross-origin"></iframe>
                </div>
            </section>

        </div>
    )
}

export default ContactPage;