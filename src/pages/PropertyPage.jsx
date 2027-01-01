import {useState,useEffect,useMemo} from "react";
import { Link } from 'react-router'

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {faSpinner, faTriangleExclamation , faStar , faCircleCheck , faMapMarkerAlt ,faBed , faBath , faRulerCombined} from '@fortawesome/free-solid-svg-icons'

import {fetchProperties,setFilters,clearFilters} from './../store/propertySlice.js'
import {useDispatch,useSelector} from 'react-redux';

import bannerCustomer from "../assets/img/banner/banner4.jpeg";

const PAGESIZE = 16;

const PropertyPage = () => {

    const {loading,error,datas,filters} = useSelector((state) => state.properties);
    const dispatch = useDispatch();

    const [page,setPage] = useState(1);

    useEffect(() => {
        dispatch(fetchProperties({limit:60}));
    }, [dispatch]);

    // method 1
    // const cities = ["all","Yangon","Mandalay","PyiOoLwin","Taunggyi","Bago","Myawlawyine"];
    // const statuses = ["all","For Sale","For Rent","Sold Out"];

    // method 2
    const cities = ["all",...Array.from(new Set(datas.map(data=>data.city)))];
    const statuses = ["all",...Array.from(new Set(datas.map(data=>data.status)))];

    const formatUSD = (price)=>
        new Intl.NumberFormat("en-Us",{
            style:"currency",
            currency:"USD" // USD usd MMK mmk THB thb
        }).format(price || 0);

    // console.log(formatUSD(1000));

    // Method 1
    // const getFilteredCustomers = () => {
    //
    //     const getqtext = query.trim().toLowerCase();
    //
    //     if(!getqtext) return datas;
    //
    //     return datas.filter(data=>
    //         data.name.toLowerCase().includes(getqtext) || data.company.toLowerCase().includes(getqtext) || data.city.toLowerCase().includes(getqtext)
    //     )
    //
    // }

    // const filtered = getFilteredCustomers(); // 30/6 = 5 pages
    // console.log(filtered.length);

    // method 2 ( for speedup ui = useMemo())

    const filtered = useMemo(()=>{

        const getqtext = filters.query.trim().toLowerCase();
        const getmin = filters.minprice ? parseFloat(filters.minprice) : null; // **
        const getmax = filters.maxprice ? parseFloat(filters.maxprice) : null; // **

        // console.log(!getqtext); // true
        // console.log(getqtext);//

        // const numbers = [1,2,2,3,3,3,4];
        // const uniquenums = new Set(numbers);
        // console.log(uniquenums);// Set(4) {1, 2, 3, 4}
        // console.log(...uniquenums);// 1 2 3 4
        // console.log([...uniquenums]);// (4) [1, 2, 3, 4]

        return datas.filter((data)=>{

            const matchesQuery = !getqtext || data.title.toLowerCase().includes(getqtext) || data.city.toLowerCase().includes(getqtext) || data.description.toLowerCase().includes(getqtext)
            const matchesCity = filters.city === "all" || data.city === filters.city;
            const matchesStatus = filters.status === "all" || data.status === filters.status;
            const matchesMin = getmin === null || data.price >= getmin;
            const matchesMax = getmax === null || data.price <= getmax;

            return matchesQuery && matchesCity && matchesStatus && matchesMin && matchesMax;



        });

    },[datas,filters]);

    const onChangeHandler = (e) => {
        dispatch(setFilters({
            [e.target.name]:e.target.value
        }))
    }


    const totalPages = Math.max(1,Math.ceil(filtered.length/PAGESIZE)); // at least 1 page
    const pageItems = filtered.slice((page-1) * PAGESIZE,page * PAGESIZE);

    // console.log(totalPages); // 5

    // [a,b,c,d,e,f,g,h,i,g,k,l] // page 1
    // [0,1,2,3,4,5,6,7,8,9,10,11]

    // page 1 = 0 to 5  a to f
    // page 2 = 6 to 11 g to l

    // slice(0,6) = 0,1,2,3,4,5
    // slice(6,12) = 6,7,8,9,10,11

    // 1 - 1 * 6 , 1 * 6
    // 0 , 6

    // 2 - 1 * 6 , 2 * 6
    // 6 , 12

    return(
        <div>
            <main className="bg-dark text-light">

                {/*Start Banner Section */}
                <section className="text-center d-flex justify-content-center align-items-center" style={{
                    minHeight:'70vh',
                    backgroundImage: `url(${bannerCustomer})`,
                    backgroundSize:'cover',
                    backgroundPosition:'center',
                    backgroundRepeat:'no-repeat',
                }}>
                    <div className="container bg-dark bg-opacity-50 rounded" style={{
                        padding:"30px 40px"
                    }}>
                        <h4 className="display-6">Find Your Next Home</h4>
                        <p className="lead">Real feedback from real people. We're proud to earn their trust.</p>

                        {/*search box */}
                        <div className="mx-auto mt-3" style={{maxWidth:880}}>
                            <div className="row g-2">

                                <div className="col-md-5">
                                    <input type="text" name="query" className="form-control form-control-md" value={filters.query} onChange={onChangeHandler} placeholder="Search by title,city description...." />
                                </div>

                                <div className="col-md-2">
                                    <select name="city" className="form-select form-select-md" value={filters.city} onChange={onChangeHandler}>
                                        {
                                            cities.map((city,idx)=>(
                                                <option key={idx} value={city}>{city === "all" ? 'All Cities' : city}</option>
                                            ))
                                        }
                                    </select>
                                </div>

                                <div className="col-md-2">
                                    <select name="status" className="form-select form-select-md" value={filters.status} onChange={onChangeHandler}>
                                        {
                                            statuses.map((status,idx)=>(
                                                <option key={idx} value={status}>{status === "all" ? 'All Status' : status}</option>
                                            ))
                                        }
                                    </select>
                                </div>

                                <div className="col-md-3 d-flex gap-2 mb-2">
                                    <input type="number" name="minprice" className="form-control form-control-md" min="0" placeholder="Min $" value={filters.minprice} onChange={onChangeHandler} />
                                    <input type="number" name="maxprice" className="form-control form-control-md" max="0" placeholder="Max $" value={filters.maxprice} onChange={onChangeHandler} />
                                </div>

                                <div className="text-end mt-2">
                                    <button className="btn btn-outline-light btn-md" onClick={()=>dispatch(clearFilters())}>Reset Filter</button>
                                </div>

                            </div>

                        </div>

                    </div>
                </section>
                {/*End Banner Section */}

                <section className="text-light py-5">
                    <div className="container">

                        {/*loading */}
                        {loading && (
                            <div className="text-center">
                                <FontAwesomeIcon icon={faSpinner} spinPulse size="2xl" className="text-warning" />
                                <p className="mt-2">Loading Customers...</p>
                            </div>
                        )}

                        {/*error */}
                        {error && (
                            <div className="alert alert-danger text-center">
                                <FontAwesomeIcon icon={faTriangleExclamation} className="me-2" />
                            </div>
                        )}

                        {/*products card */}
                        {
                            !loading && !error && (
                                <>
                                    {/*status cards */}
                                    <div className="row g-3 mb-3">

                                        <div className="col-md-4">
                                            <div className="h-100 bg-secondary text-center p-3">
                                                <h6 className="opacity-75 mb-1">Matching Properties</h6>
                                                <div className="display-6 fw-bold">{filtered.length}</div>
                                            </div>
                                        </div>

                                        <div className="col-md-4">
                                            <div className="h-100 bg-secondary text-center p-3">
                                                <h6 className="opacity-75 mb-1">Aug. Rating</h6>
                                                <div className="display-6 fw-bold">{(filtered.reduce((sum, item) => sum + item.rating, 0) / (filtered.length || 1)).toFixed(1)} <FontAwesomeIcon icon={faStar} className="text-warning ms-1" /></div>
                                            </div>
                                        </div>

                                        <div className="col-md-4">
                                            <div className="h-100 bg-secondary text-center p-3">
                                                <h6 className="opacity-75 mb-1">Cities Covered</h6>
                                                <div className="display-6 fw-bold"> <FontAwesomeIcon icon={faCircleCheck} className="text-info ms-1" /> {new Set(filtered.map((filter) => filter.city)).size}</div>
                                            </div>
                                        </div>

                                    </div>

                                    {/*cards */}
                                    <div className="row g-4">

                                        {
                                            pageItems.map((pageItem)=>(
                                                <div className="col-md-3 col-sm-6" key={pageItem.id}>
                                                    <div className="card h-100 border-0 shadow-sm overflow-hidden">

                                                        <div className="position-relative d-flex justify-content-center align-items-center bg-light overflow-hidden" style={{ height: "150px" }}>
                                                            <img src={pageItem.thumbnail} className="mw-100 mh-100 d-block" style={{objectFit:"contain",objectPosition:"center"}} alt={pageItem.name} />
                                                            <span className={`badge ${pageItem.status === "For Sale" ? 'bg-success' : pageItem.status === "For Rent" ? 'bg-info' : 'bg-danger'} position-absolute start-0 top-0 m-2`}>{pageItem.status}</span>
                                                            <span className="badge bg-dark position-absolute bottom-0 end-0 m-2"> {formatUSD(pageItem.price)}</span>
                                                        </div>

                                                        <div className="card-body d-flex flex-column">

                                                            <h6 className="text-dark fw-semibold mb-1 text-truncate">{pageItem.title}</h6>

                                                            <div className="d-flex align-items-start mb-2">
                                                                <small className="text-muted text-truncate">
                                                                    <FontAwesomeIcon icon={faMapMarkerAlt} className="me-1" />
                                                                    {pageItem.city}
                                                                </small>
                                                            </div>

                                                            <div className="d-flex flex-wrap gap-3 small text-muted mt-auto pt-2 border-top">
                                                                <span className="d-inline-flex align-items-center"><FontAwesomeIcon icon={faBed} className="me-1" />{pageItem.beds} bd</span>
                                                                <span className="d-inline-flex align-items-center"><FontAwesomeIcon icon={faBath} className="me-1" />{pageItem.baths} ba</span>
                                                                <span className="d-inline-flex align-items-center"><FontAwesomeIcon icon={faRulerCombined} className="me-1" />{pageItem.area} sqft</span>
                                                            </div>

                                                        </div>
                                                    </div>
                                                </div>
                                            ))
                                        }

                                        {
                                            !pageItems.length && (<div className="text-center py-5">No customers found.</div>)
                                        }

                                    </div>

                                    {/* Pagination buttons */}

                                    {

                                        filtered.length > 0 && (
                                            <div className="d-flex flex-column flex-md-row justify-content-between align-items-center px-3 py-2 border-top small mt-4">

                                                {/* Left Side Bar */}
                                                <div className="mb-2 mb-md-0">
                                                    Page <strong className="fw-bold">{page}</strong> of <strong className="fw-bold">{totalPages}</strong> Total <strong className="fw-bold">{filtered.length}</strong> properties
                                                </div>

                                                {/* Pagination btn */}
                                                <nav className="mt-4">
                                                    <ul className="pagination pagination-sm mb-0">
                                                        <li className={`page-item ${page === 1 ? 'disabled' : ''}`}>
                                                            <button className="page-link" onClick={()=>setPage((currpage)=>Math.max(1,currpage-1))}>Prev</button>
                                                        </li>

                                                        {/* page indicator */}
                                                        <li className="page-item disabled">
                                                            <span className="page-link">{page} / {totalPages}</span>
                                                        </li>

                                                        <li className={`page-item ${page === totalPages ? 'disabled' : ''}`}>
                                                            <button className="page-link" onClick={()=>setPage((currpage)=>Math.min(totalPages,currpage+1))}>Next</button>
                                                        </li>
                                                    </ul>
                                                </nav>

                                            </div>
                                        )

                                    }


                                </>
                            )
                        }

                    </div>
                </section>

            </main>
        </div>
    )
}

export default PropertyPage;