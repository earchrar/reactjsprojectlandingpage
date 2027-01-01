import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import phoneicon from './../assets/img/icon/phoneicon.png'


const Quotation = () => {
    return(
        <div>
            {/*Start Quotation Section*/}
            <section>
                <div className="container">

                    <div className="quotes">

                        <div className="infos">
                            <div className="me-5">
                                <img src={phoneicon} alt="phoneicon" />
                            </div>
                            <div className="text-light">
                                <h5 className="fw-bold text-uppercase">Request A Free Quote</h5>
                                <p>Get answers and advice from people you want it from.</p>
                            </div>
                        </div>

                        <div className="">
                            <a href="" className="btn btn-calls">Call now <FontAwesomeIcon icon={"fa-solid fa-phone-flip"} className="ms-2" /></a>
                        </div>

                    </div>

                </div>
            </section>
            {/*End Quotation Section*/}
        </div>
    )
}

export default Quotation;