import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

import Banner3 from './../assets/img/banner/banner3.jpg'
import {useEffect, useState} from "react";

const AboutUsPage = () => {

    const [whyChooseUs,setWhyChooseUs] = useState([]);
    const [corevalue,setCoreValue] = useState([]);
    const [loading,setLoading] = useState(false);
    const [error,setError] = useState(null);

    useEffect(() => {

        const fetctAboutUsData = async () => {
            // console.log('hay');

            try{

                const response = await fetch("http://localhost:5000/api/aboutus");
                // console.log(response);// Response {type: 'cors', url: 'https://reactjsbootstrapprojectoneexpress.onrender.com/api/aboutus', redirected: false, status: 200, ok: true, …}

                if(!response.ok){
                    throw new Error("Response was not ok.");
                }

                const data = await response.json();
                // console.log(data);

                setWhyChooseUs(data.whyChooseUs);
                setCoreValue(data.coreValues);

            }catch(err){
                setError(err.message);
            }finally {
                setLoading(false);
            }

        }



        fetctAboutUsData();

    }, []);

    if(loading) return <p className="text-center bg-light py-5">Loading..</p>
    if(error) return <p className="text-center bg-light py-5">Error {error}</p>

    return(
        <div>
            <main className="bg-dark text-light">

                {/*Start Banner Section */}
                    <section className="text-center d-flex justify-content-center align-items-center" style={{
                        minHeight:'70vh',
                        backgroundImage: `url(${Banner3})`,
                        backgroundSize:'cover',
                        backgroundPosition:'center',
                        backgroundRepeat:'no-repeat',
                    }}>
                        <div className="container bg-dark bg-opacity-50 rounded" style={{
                            padding:"30px 40px"
                        }}>
                            <h4 className="display-6">About Our Company</h4>
                            <p className="lead">Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
                        </div>
                    </section>
                {/*End Banner Section */}

                <section className="py-5">
                    <div className="container text-center">
                        <h3 className="mb-5">Why Choose Us ?</h3>
                        <div className="row">

                            {
                                whyChooseUs.map((item)=>(
                                    <div key={item.id} className="col-md-4 mb-4">
                                        <div className="display-4 mb-3">
                                            <FontAwesomeIcon icon={item.icon} className="text-warning" />
                                        </div>
                                        <h5 className="mb-4">{item.title}</h5>
                                        <p>{item.description}</p>
                                    </div>
                                ))
                            }

                        </div>
                    </div>
                </section>

                <section className="bg-secondary py-5">
                    <div className="container text-center">
                        <h3 className="mb-5">Our Core Values</h3>
                        <div className="row">
                            {
                                corevalue.map((data)=>(
                                    <div key={data.id} className="col-md-3 mb-4">
                                        <div className="bg-dark shadow rounded h-100 p-3">
                                            <h5 className="mb-4">{data.title}</h5>
                                            <div className="display-4 mb-3">
                                                <FontAwesomeIcon icon={data.icon} className="text-light" />
                                            </div>
                                            <p>{data.description}</p>
                                        </div>
                                    </div>
                                ))
                            }
                        </div>
                    </div>
                </section>

            </main>
        </div>
    )
}

export default AboutUsPage;