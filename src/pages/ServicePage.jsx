import {useState,useEffect,useMemo} from "react";
import { Link } from 'react-router'

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faSpinner, faTriangleExclamation, faCogs, faSearch, faFilter, faRocket, faShieldAlt , faHeadset , faMoneyBillWave , faCode , faPalette , faCloud , faDiamond , faChartLine , faCalendarCheck , faStar , faClock , faUsers , faCheckCircle , faExclamation} from '@fortawesome/free-solid-svg-icons'

import {fetchServices,fetchBookServices,setFilters,clearFilters,clearError} from './../store/serviceSlice.js'
import {useDispatch,useSelector} from 'react-redux';

import bannerService from "../assets/img/banner/bannerservice.jpg";

const ServicePage = () => {

    const {datas,loading,error,bookingLoading,bookingError,bookings,filters} = useSelector((state) => state.services);

    const [query,setQuery] = useState('');
    const [selectedServices, setSelectedServices] = useState(null);
    const [showBokingModal, setShowBookingModal] = useState(false);
    const [bookingForm,setBookingForm] = useState({
      name:"",
      email:"",
      company:"",
      timeline:"",
      budget:"",
      requirements:""
    });

    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(fetchServices());
    }, [dispatch]);

    const bookingServiceHandler = (service) => {
      setSelectedServices(service);
      setShowBookingModal(true);
    };

    const bookingSubmitHandler = (e) => {
        e.preventDefault();

        dispatch(fetchBookServices({
            serviceID: selectedServices.id,
            bookingData: bookingForm
        })).then(result=>{

            console.log(result);

            if(result.meta.requestStatus === "fulfilled"){
                setShowBookingModal(false);
                setBookingForm({
                    name:"",
                    email:"",
                    company:"",
                    timeline:"",
                    budget:"",
                    requirements:""
                });

                alert("Booking Confirmed We will contact you soon.");
            }


        });
    }

    // const { min, max } = filters.priceRange;
    //
    // const filteredServices = datas.filter(service => {
    //     if (filters.category !== "all" && filters.category !== service.category) return false;
    //     if (min !== "" && service.price < min) return false;
    //     if (max !== "" && service.price > max) return false;
    //     if (service.rating < filters.rating) return false;
    //
    //     const keyword = query.trim().toLowerCase();
    //     return (
    //         service.name.toLowerCase().includes(keyword) ||
    //         service.description.toLowerCase().includes(keyword)
    //     );
    // });

    // method 1 : basic filtering

    const filteredServices = datas.filter(service => {

       if(filters.category !== "all" && filters.category !== service.category) return false;
       if(service.price < filters.priceRange.min || service.price > filters.priceRange.max) return false;
       if(service.rating < filters.rating) return false;

       if(query && !service.name.toLowerCase().includes(query.toLowerCase()) && !service.description.toLowerCase().includes(query.toLowerCase())) return false;

       return true;

    });

    // method 2 ( useMemo for performance )

    // const filteredServices = useMemo(()=>{
    //
    //     const qry = query.trim().toLowerCase();
    //
    //     const category = filters?.category || "all";
    //     const min = Number.isFinite(filters?.priceRange.min) ? filters.priceRange.min : 0; // safe number (avoid NAN ) , Number.isFinite(value) valid number is true
    //     const max = Number.isFinite(filters?.priceRange.max) ? filters.priceRange.max : 10000;
    //     const minRating = Number.isFinite(filters?.rating) ? filters.rating : 0;
    //
    //     return datas.filter(data=>{
    //
    //         const name = data?.name.toLowerCase();
    //         const description = data?.description.toLowerCase();
    //
    //         const matchesCategory = category === "all" || data.category === category;
    //         const matchesPrice = (data.price ?? 0) >= min && (data.price <= max);
    //         const matchesRating = (data.rating ?? 0) >= minRating;
    //
    //         const matchesQuery = !qry || name.includes(qry) || description.includes(qry);
    //
    //         return matchesQuery && matchesCategory && matchesPrice && matchesRating;
    //
    //     })
    //
    // },[datas,filters,query]);

    const ServiceCard = ({service}) => (
        <div className="col-md-4 col-sm-6">
            <div className="card h-100 border-0 shadow-sm rounded-4 overflow-hidden">

                {/* Image */}
                <div className="position-relative bg-light" style={{ height: "170px" }}>
                    <img src={service.image} className="w-100 h-100" style={{objectFit:"cover"}} alt={service.name} />
                    <span className="badge rounded-pill bg-warning text-dark position-absolute top-0 start-0 m-3">
                    <FontAwesomeIcon icon={faStar} className="me-1" />
                        {service.rating}
                </span>
                    <span className="badge rounded-pill bg-primary text-capitalize position-absolute top-0 end-0 m-3">
                    {service.category}
                </span>
                </div>

                <div className="card-body d-flex flex-column p-3">

                    <h6 className="card-title fw-bold text-dark text-truncate mb-2" title={service.name}>{service.name}</h6>

                    <p className="card-text small text-muted mb-3" style={{
                            display:"-webkit-box",
                            WebkitLineClamp:2,
                            WebkitBoxOrient:"vertical",
                            overflow:"hidden",
                            lineHeight:"1.5",
                            minHeight:"3em"
                        }}
                    >
                        {service.description}
                    </p>

                    <div className="mt-auto">

                        {/* Details */}
                        <div className="row g-0 text-center small text-muted bg-light rounded-3 py-2 mb-3">
                            <div className="col-4 px-1">
                                <FontAwesomeIcon icon={faClock} className="d-block mx-auto mb-1 text-primary" />
                                <div className="text-truncate" title={service.duration}>{service.duration}</div>
                            </div>
                            <div className="col-4 px-1 border-start border-end">
                                <FontAwesomeIcon icon={faUsers} className="d-block mx-auto mb-1 text-primary" />
                                <div className="text-truncate">{service.review}</div>
                            </div>
                            <div className="col-4 px-1">
                                <FontAwesomeIcon icon={faCheckCircle} className="d-block mx-auto mb-1 text-success" />
                                <div className="text-truncate" title={service.support}>{service.support}</div>
                            </div>
                        </div>

                        {/* Price + Button */}
                        <div className="d-flex justify-content-between align-items-center border-top pt-3">
                            <span className="fs-5 fw-bold text-primary">${service.price.toLocaleString()}</span>
                            <button type="button" className="btn btn-primary btn-sm rounded-pill px-3 text-nowrap" onClick={()=>bookingServiceHandler(service)}>
                                Book Now
                            </button>
                        </div>

                    </div>

                </div>

            </div>
        </div>
    );

    const FilterSideBar = () => {
        return(
            <div className="card border-0 shadow-sm rounded-4 overflow-hidden text-dark mb-4">
                <div className="card-header bg-primary text-white border-0 px-3 py-3">
                    <h6 className="fw-bold mb-0">
                        <FontAwesomeIcon icon={faFilter} className="me-2" /> Filter Services
                    </h6>
                </div>

                <div className="card-body p-3">

                    <div className="mb-3">
                        <label className="form-label small fw-semibold">Categories</label>
                        <select className="form-select" value={filters.category} onChange={(e)=>dispatch(setFilters({category:e.target.value}))}>
                            <option value="all">All Categories</option>
                            <option value="technology">Technology</option>
                            <option value="design">Design</option>
                            <option value="marketing">Marketing</option>
                        </select>
                    </div>

                    <div className="mb-3">
                        <label className="form-label small fw-semibold">Price Range ($)</label>
                        <div className="row g-2">
                            <div className="col-6">
                                <input type="number" min="0" className="form-control" placeholder="Min" aria-label="Minimum price" value={filters.priceRange.min} onChange={(e)=>dispatch(setFilters({
                                    priceRange:{
                                        ...filters.priceRange,
                                        min: e.target.value === "" ? "" : Number(e.target.value)
                                    }
                                }))} />
                            </div>
                            <div className="col-6">
                                <input type="number" min="0" className="form-control" placeholder="Max" aria-label="Maximum price" value={filters.priceRange.max} onChange={(e)=>dispatch(setFilters({
                                    priceRange:{
                                        ...filters.priceRange,
                                        max: e.target.value === "" ? "" : Number(e.target.value)
                                    }
                                }))} />
                            </div>
                        </div>
                    </div>

                    <div className="mb-4">
                        <label className="form-label small fw-semibold">Minimum Rating</label>
                        <select className="form-select" value={filters.rating} onChange={(e)=>dispatch(setFilters({rating:Number(e.target.value)}))}>
                            <option value={0}>All Ratings</option>
                            <option value={4.9}>4.9+ Stars</option>
                            <option value={4.8}>4.8+ Stars</option>
                            <option value={4.5}>4.5+ Stars</option>
                        </select>
                    </div>

                    <button type="button" className="btn btn-outline-primary rounded-pill w-100" onClick={()=>dispatch(clearFilters())}>
                        Clear Filters
                    </button>

                </div>
            </div>
        )
    }

    const ServiceCategories = () => (
        <div className="row text-dark text-center mb-3">

            <div className="col-md-2 col-4 mb-3">
                <FontAwesomeIcon icon={faCode} size="2x" className="text-primary mb-2" />
                <h6>Development</h6>
            </div>

            <div className="col-md-2 col-4 mb-3">
                <FontAwesomeIcon icon={faPalette} size="2x" className="text-primary mb-2" />
                <h6>Design</h6>
            </div>

            <div className="col-md-2 col-4 mb-3">
                <FontAwesomeIcon icon={faChartLine} size="2x" className="text-primary mb-2" />
                <h6>Marketing</h6>
            </div>

            <div className="col-md-2 col-4 mb-3">
                <FontAwesomeIcon icon={faCloud} size="2x" className="text-primary mb-2" />
                <h6>Cloud</h6>
            </div>

            <div className="col-md-2 col-4 mb-3">
                <FontAwesomeIcon icon={faDiamond} size="2x" className="text-primary mb-2" />
                <h6>Branding</h6>
            </div>

            <div className="col-md-2 col-4 mb-3">
                <FontAwesomeIcon icon={faRocket} size="2x" className="text-primary mb-2" />
                <h6>Consulting</h6>
            </div>

        </div>
    )

    return(
        <div>
            <main className="bg-dark text-light">

                {/*Start Banner Section */}
                <section className="text-center d-flex justify-content-center align-items-center" style={{
                    minHeight:'70vh',
                    backgroundImage: `url(${bannerService})`,
                    backgroundSize:'cover',
                    backgroundPosition:'center',
                    backgroundRepeat:'no-repeat',
                }}>
                    <div className="container bg-dark bg-opacity-50 rounded" style={{
                        padding:"30px 40px"
                    }}>
                        <h4 className="display-6"><FontAwesomeIcon icon={faCogs} /> Our Professional Services</h4>
                        <p className="lead">Real feedback from real people. We're proud to earn their trust.</p>

                        {/*search box */}
                        <div className="row justify-content-center mt-4">
                            <div className="col-md-8">

                                <form onSubmit={(e)=>e.preventDefault()}>
                                    <div className="input-group input-group-lg">
                                        <input type="text" name="query" className="form-control" value={query} onChange={(e)=>setQuery(e.target.value)} placeholder="Search services" />
                                        <button type="submit" className="btn btn-primary" onClick={()=>dispatch(clearFilters())}><FontAwesomeIcon icon={faSearch} className="me-2" /> Search</button>
                                    </div>
                                </form>

                            </div>

                        </div>

                    </div>
                </section>
                {/*End Banner Section */}

                <section className="text-light py-5">
                    <div className="container">

                        {/*products card */}
                        {
                            <div className="row">
                                {/* sidebar with filters */}
                                <div className="col-md-3">
                                    {
                                        FilterSideBar()
                                    }
                                </div>
                                {/*services grid */}
                                <div className="col-md-9">
                                    <div className="row g-4">

                                        {/* Result Header */}
                                        <div className="">
                                            <h3 className="mb-1">Available Services</h3>
                                            <p className="mb-0">{filteredServices.length} services found.</p>
                                        </div>

                                        {/* Loading State */}
                                        {
                                            loading && (
                                                <div className="text-center py-5">
                                                    <FontAwesomeIcon icon={faSpinner} spin size="2xl" className="text-primary mb-3" />
                                                    <p>Loading services...</p>
                                                </div>
                                            )
                                        }

                                        {/* Error State */}
                                        {
                                            error && (
                                                <div className="alert alert-danger text-center">
                                                    <FontAwesomeIcon icon={faExclamation} spin size="3xl" className="me-2" />
                                                    {error}
                                                </div>
                                            )
                                        }

                                        {/* Service Grid */}
                                        {
                                            !loading && !error && filteredServices.map(service => (
                                                <ServiceCard key={service.id} service={service} />
                                            ))
                                        }

                                        {/* Empty State */}
                                        {
                                            !loading && !error && filteredServices.length === 0 && (
                                                <div className="text-center py-5">
                                                    <FontAwesomeIcon icon={faCogs} size="3x" className="text-muted mb-3" />
                                                    <h4>No Service Found</h4>
                                                    <p>Try adjusting your filters or search criteria</p>
                                                    {/*<button className="btn btn-primary" onClick={()=>dispatch(clearFilters())}>Clear All Filters</button>*/}
                                                </div>
                                            )
                                        }

                                    </div>
                                </div>

                            </div>
                        }

                    </div>
                </section>

                {/* Why Choose Us */}
                <section className="bg-primary text-white py-5">
                    <div className="container">
                        <div className="text-center mb-5">
                            <h4>Why Choose Our Services ?</h4>
                        </div>
                        <div className="row text-center">

                            <div className="col-md-3 mb-3">
                                <FontAwesomeIcon icon={faRocket} size="3x" className="mb-3" />
                                <h5 className="">Fast Delivery</h5>
                                <p>Quick dispatch and reliable tracking across every order, keeping timelines tight</p>
                            </div>

                            <div className="col-md-3 mb-3">
                                <FontAwesomeIcon icon={faShieldAlt} size="3x" className="mb-3" />
                                <h5 className="">Quality Guarantee</h5>
                                <p>Strict checks and vetted standards ensure every deliverable meets high expectations</p>
                            </div>

                            <div className="col-md-3 mb-3">
                                <FontAwesomeIcon icon={faHeadset} size="3x" className="mb-3" />
                                <h5 className="">24/7 Support</h5>
                                <p>Round-the-clock human assistance resolves issues fast without waiting for queues</p>
                            </div>

                            <div className="col-md-3 mb-3">
                                <FontAwesomeIcon icon={faMoneyBillWave} size="3x" className="mb-3" />
                                <h5 className="">Competitive Pricing</h5>
                                <p>Transparent tiers and fair rates deliver clear value without surprise fees</p>
                            </div>

                        </div>
                    </div>
                </section>

                {/* Service Categories */}
                <section className="bg-light py-5">
                    <div className="container">

                        <div className="text-dark text-center mb-5">
                            <h4 className="mb-3">Service Categories</h4>
                            <p className="text-muted">Real feedback from real people. We're proud to earn their trust. </p>
                        </div>

                        <ServiceCategories />

                    </div>
                </section>

                {/* Booking Modal */}
                {
                    showBokingModal && selectedServices && (
                        <div className="modal show d-block text-dark" tabIndex="-1" style={{ backgroundColor: "rgba(0,0,0,.6)", overflowY: "auto" }}>
                            <div className="modal-dialog modal-lg modal-dialog-centered">
                                <div className="modal-content border-0 rounded-4 shadow-lg overflow-hidden">

                                    {/* Header */}
                                    <div className="modal-header bg-primary text-white border-0 px-4 py-3">
                                        <div>
                                            <h5 className="modal-title fw-bold mb-1">Book Service</h5>
                                            <small className="opacity-75">{selectedServices.name}</small>
                                        </div>
                                        <button type="button" className="btn-close btn-close-white" aria-label="Close" onClick={()=>setShowBookingModal(false)}></button>
                                    </div>

                                    <form onSubmit={bookingSubmitHandler}>

                                        {/* Body */}
                                        <div className="modal-body p-4">
                                            <div className="row g-3">

                                                <div className="col-md-6">
                                                    <label className="form-label small fw-semibold">Full Name *</label>
                                                    <input type="text" className="form-control" placeholder="Your full name" value={bookingForm.name} onChange={(e)=>setBookingForm({...bookingForm,name:e.target.value})} required />
                                                </div>

                                                <div className="col-md-6">
                                                    <label className="form-label small fw-semibold">Email *</label>
                                                    <input type="email" className="form-control" placeholder="you@example.com" value={bookingForm.email} onChange={(e)=>setBookingForm({...bookingForm,email:e.target.value})} required />
                                                </div>

                                                <div className="col-md-6">
                                                    <label className="form-label small fw-semibold">Company *</label>
                                                    <input type="text" className="form-control" placeholder="Company name" value={bookingForm.company} onChange={(e)=>setBookingForm({...bookingForm,company:e.target.value})} required />
                                                </div>

                                                <div className="col-md-6">
                                                    <label className="form-label small fw-semibold">Timeline *</label>
                                                    <select className="form-select" value={bookingForm.timeline} onChange={(e)=>setBookingForm({...bookingForm,timeline:e.target.value})} required>
                                                        <option value="">Select timeline</option>
                                                        <option value="urgent">Urgent (1-2 weeks)</option>
                                                        <option value="standard">Standard (3-4 weeks)</option>
                                                        <option value="flexible">Flexible (1-2 months)</option>
                                                    </select>
                                                </div>

                                                <div className="col-12">
                                                    <label className="form-label small fw-semibold">Budget Range</label>
                                                    <select className="form-select" value={bookingForm.budget} onChange={(e)=>setBookingForm({...bookingForm,budget:e.target.value})}>
                                                        <option value="">Select budget</option>
                                                        <option value="1000-5000">$1,000 - $5,000</option>
                                                        <option value="5000-10000">$5,000 - $10,000</option>
                                                        <option value="10000-25000">$10,000 - $25,000</option>
                                                        <option value="25000+">$25,000+</option>
                                                    </select>
                                                </div>

                                                <div className="col-12">
                                                    <label className="form-label small fw-semibold">Project Requirements *</label>
                                                    <textarea className="form-control" rows="4" placeholder="Describe your project requirements in detail..." value={bookingForm.requirements} onChange={(e)=>setBookingForm({...bookingForm,requirements:e.target.value})} required></textarea>
                                                </div>

                                                <div className="mt-4">
                                                    <h6>Service Summary : </h6>
                                                    <div className="card bg-light">
                                                        <div className="card-body">
                                                            <div className="row">
                                                                <div className="col-6">
                                                                    <strong className="fw-semibold">Services : </strong> {selectedServices.name}
                                                                </div>
                                                                <div className="col-6">
                                                                    <strong className="fw-semibold">Duration : </strong> {selectedServices.duration}
                                                                </div>
                                                                <div className="col-6">
                                                                    <strong className="fw-semibold">Support : </strong> {selectedServices.support}
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>

                                            </div>
                                        </div>

                                        {/* Footer */}
                                        <div className="modal-footer bg-light px-4 py-3">
                                            <button type="button" className="btn btn-outline-secondary rounded-pill px-4" onClick={()=>setShowBookingModal(false)}>
                                                Cancel
                                            </button>
                                            <button type="submit" className="btn btn-primary rounded-pill px-4" disabled={bookingLoading}>
                                                <FontAwesomeIcon icon={bookingLoading ? faSpinner : faCalendarCheck} spin={bookingLoading} className="me-2" />
                                                {bookingLoading ? "Processing..." : "Confirm Booking"}
                                            </button>
                                        </div>

                                    </form>

                                </div>
                            </div>
                        </div>
                    )
                }


            </main>
        </div>
    )
}

export default ServicePage;