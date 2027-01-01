import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

// import images
import user1 from './../assets/img/users/user1.jpg';
import user2 from './../assets/img/users/user2.jpg';
import user3 from './../assets/img/users/user3.jpg';

const images = [
    {
        id: 1,
        picture: user1,
        username: "ms.su",
        review: "Plannco completely transformed our living room! Their attention to detail, creative ideas, and professional team made the entire renovation process smooth and stress-free."
    },
    {
        id: 2,
        picture: user2,
        username: "mr.aung",
        review: "Outstanding quality and on-time delivery. They listened closely to what we wanted for our office interior and delivered a modern space that exceeded our expectations."
    },
    {
        id: 3,
        picture: user3,
        username: "ms.kyaw",
        review: "From the initial 3D design concept to the final furniture installation, everything was handled with great care. I highly recommend Plannco for anyone looking to upgrade their home."
    },
];

const Customers = () => {
    return (
        <div>
            {/*Start Customers Section*/}
            <section id="customers" className="customers p-5">
                <div className="container-fluid">

                    {/*Start Title*/}
                    <div className="row text-center text-light">
                        <div className="col">
                            <h4 className="titles text-uppercase mb-3">What Customers Say?</h4>
                            <p className="mb-4 paragraphs">Hear directly from homeowners and businesses across Myanmar who trusted Plannco with their spaces.</p>
                        </div>
                    </div>
                    {/*End Title*/}

                    <div className="row">

                        <div className="col-md-6 mx-auto">

                            <div id="carouselcustomers" className="carousel carousel-fade" data-bs-ride="carousel">

                                <ol className="carousel-indicators">
                                    {
                                        images.map((image, idx) => (
                                            <li
                                                key={image.id}
                                                className={idx === 0 ? "active" : ""}
                                                data-bs-target="#carouselcustomers"
                                                data-bs-slide-to={idx}
                                                aria-current={idx === 0 ? "true" : undefined}
                                                aria-label={`Slide ${idx + 1}`}
                                            ></li>
                                        ))
                                    }
                                </ol>

                                <div className="carousel-inner">

                                    {
                                        images.map((image, idx) => (
                                            <div key={image.id} className={`carousel-item text-center mb-5 ${idx === 0 ? 'active' : ''}`} data-bs-interval="3000">
                                                <img src={image.picture} className="rounded-circle mb-5" width="150" alt={image.username} />
                                                <blockquote className="mt-9">
                                                    <p className="text-white">{image.review}</p>
                                                </blockquote>
                                                <h5 className="text-light text-uppercase fw-bold mb-3">{image.username}</h5>
                                                <ul className="list-inline mb-5">

                                                    {
                                                        [...Array(3)].map((_, x) => (
                                                            <li key={x} className="list-inline-item">
                                                                <FontAwesomeIcon icon="fa-solid fa-circle" className="text-warning" />
                                                            </li>
                                                        ))
                                                    }

                                                    {
                                                        [...Array(2)].map((_, x) => (
                                                            <li key={x} className="list-inline-item">
                                                                <FontAwesomeIcon icon="fa-solid fa-star" className="text-warning" />
                                                            </li>
                                                        ))
                                                    }

                                                </ul>
                                            </div>
                                        ))
                                    }

                                    <div>

                                        <button type="button" className="carousel-control-prev prevs" data-bs-target="#carouselcustomers" data-bs-slide="prev">
                                            <span className="carousel-control-prev-icon"></span>
                                        </button>

                                        <button type="button" className="carousel-control-next nexts" data-bs-target="#carouselcustomers" data-bs-slide="next">
                                            <span className="carousel-control-next-icon"></span>
                                        </button>

                                    </div>

                                </div>

                            </div>

                        </div>

                    </div>

                </div>
            </section>
            {/*End Customers Section*/}
        </div>
    )
}

export default Customers;
