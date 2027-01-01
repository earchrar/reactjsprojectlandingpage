import staffgirl from './../assets/img/users/staffgirl1.png'

const AboutUs = () => {
    return(
        <div>
            {/*Start About Us Section*/}
            <div id="about" className="py-3 aboutss">
                <div className="container">

                    <div className="row">

                        <div className="col-sm-6">
                            <img src={staffgirl} className="buildings d-none d-sm-inline" alt="staffgirl1" />
                        </div>

                        <div className="col-sm-6">

                            <div className="col-md-12">
                                <h3 className="text-light text-uppercase">Who are We !!!</h3>
                                <div className="line"></div>
                                <div className="line"></div>
                                <div className="line"></div>
                            </div>
                            <h5><i>"Great design is not just about how a room looks, it is about how it makes you feel every single day."</i></h5>
                            <p>At Plannco, we believe your home should be a true reflection of your personality and lifestyle. Our dedicated team works closely with you to balance beauty, comfort, and functionality—turning every corner into a space you genuinely love coming home to.</p>
                            <a href="javascript:void(0);" className="btn btn-danger rounded-0">Read Me</a>

                        </div>

                    </div>

                </div>
            </div>
            {/*End About Us Section*/}
        </div>
    )
}

export default AboutUs;