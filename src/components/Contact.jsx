import {useState} from "react";
import {ToastContainer,toast} from "react-toastify";

const Contects = () => {

    const [formData,setFormData] = useState({
        name:'',
        email:'',
        accept:false
    });

    const changeHandler = (e) => {
        // console.log(e.target);

        const {name,type,value,checked} = e.target;

        // console.log(name,type,value,checked);

        setFormData(prev => ({
            ...prev,
            [name]:type === "checkbox" ? checked : value
        }));

    }

    const submitHandler = (e) => {
        e.preventDefault();
        // console.log(formData);
        toast.success("Data Information is Correctly");
    }

    return(
        <div>

            <ToastContainer />

            {/*Start Contect Section*/}
            <section id="contact" className="contacts p-5">
                <div className="container-fluid">

                    <div className="row">

                        <div className="col-md-6">

                            <h5>Get New Letter</h5>

                            <form onSubmit={submitHandler} className="py-3" action="" method="">

                                <div className="mb-2">
                                    <label htmlFor="name" className="form-label">Name</label>
                                    <input type="text" name="name" id="name" className="inputs" placeholder="Enter Your Name" value={formData.name} onChange={changeHandler} autoComplete="off" required/>
                                </div>

                                <div className="mb-2">
                                    <label htmlFor="email" className="form-label">Email</label>
                                    <input type="email" name="email" id="email" className="inputs" placeholder="Enter Your Email" value={formData.email} onChange={changeHandler} autoComplete="off" required/>
                                </div>

                                <div className="form-check form-switch mt-3">
                                    <input type="checkbox" name="accept" id="accept" className="form-check-input" checked={formData.accept} onChange={changeHandler} />
                                    <label htmlFor="form-check" className="form-check-label text-white">I agree to get push notfiy.</label>
                                </div>

                                <div className="d-grid mt-5">
                                    <button type="submit" className="btn btns text-uppercase text-light rounded-0">subscribe</button>
                                </div>

                            </form>

                        </div>

                    </div>

                </div>
            </section>
            {/*End Contect Section*/}
        </div>
    )
}

export default Contects;