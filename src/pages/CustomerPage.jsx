import {useState,useEffect,useMemo} from "react";
import { Link } from 'react-router'

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {faSpinner, faTriangleExclamation , faStar , faCircleCheck , faHeart} from '@fortawesome/free-solid-svg-icons'

import {fetchcustomers,toggleFavourite} from './../store/customerSlice.js'
import {useDispatch,useSelector} from 'react-redux';

import bannerCustomer from "../assets/img/banner/bannercustomer.jpg";

const PAGESIZE = 6;

const CustomerPage = () => {

    const {loading,error,datas} = useSelector((state) => state.customers);
    const dispatch = useDispatch();

    const [query,setQuery] = useState('');
    const [page,setPage] = useState(1);

    useEffect(() => {
        dispatch(fetchcustomers({limit:30}));
    }, [dispatch]);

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

        const getqtext = query.trim().toLowerCase();

        if(!getqtext) return datas;

        return datas.filter(data=>
            data.name.toLowerCase().includes(getqtext) || data.company.toLowerCase().includes(getqtext) || data.city.toLowerCase().includes(getqtext)
        )

    },[datas,query]);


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

    const searchHandler = (e) => {
        setQuery(e.target.value);
        setPage(1);
    }

    const handlerToggleFavourite = (id) => {
        dispatch(toggleFavourite(id));
    }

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
                            <h4 className="display-6">Our Customers</h4>
                            <p className="lead">Real feedback from real people. We're proud to earn their trust.</p>

                            {/*search box */}
                                <div className="mx-auto mt-3" style={{maxWidth:"560px"}}>
                                    <input type="text" className="form-control form-control-lg" value={query} onChange={searchHandler} placeholder="Search furniture by name,description or category...." />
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
                                                        <h6 className="opacity-75 mb-1">Total Customers</h6>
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
                                                        <h6 className="opacity-75 mb-1">Verified</h6>
                                                        <div className="display-6 fw-bold"> <FontAwesomeIcon icon={faCircleCheck} className="text-info ms-1" /> {Math.ceil(filtered.length * 0.8)}+</div>
                                                    </div>
                                                </div>

                                            </div>

                                        {/*cards */}
                                            <div className="row g-4">

                                                {
                                                    pageItems.map((pageItem)=>(
                                                        <div className="col-md-4 col-sm-6" key={pageItem.id}>
                                                            <div className="card h-100 border-0">
                                                                <div className="card-body d-flex flex-column">

                                                                    <div className="d-flex align-items-start">
                                                                        <img src={pageItem.avatar} className="rounded-circle border me-3 flex-shrink-0" width="55" height="55" alt={pageItem.avatar} style={{objectFit:"cover"}} />
                                                                        <div>
                                                                            <h6 className="text-dark mb-0">{pageItem.name}</h6>
                                                                            <small className="text-muted">
                                                                                {pageItem.title} @ {pageItem.company}
                                                                            </small>
                                                                            <div className="small text-muted">{pageItem.city}</div>
                                                                        </div>
                                                                        <button className={`btn btn-sm ${pageItem.favourite ? 'btn-danger' : 'btn-outline-danger'} ms-auto`} title={`${pageItem.favourite ? 'Unfavourite' : 'Favourite'}`} onClick={()=>handlerToggleFavourite(pageItem.id)}><FontAwesomeIcon icon={faHeart} /> </button>
                                                                    </div>

                                                                    <p className="text-muted mt-3 mb-2" style={{minHeight:"60px"}}>
                                                                        {pageItem.review}
                                                                    </p>

                                                                    <div className="mt-auto">
                                                                        {
                                                                            [...Array(5)].map((_,idx)=>(
                                                                                <FontAwesomeIcon key={idx} icon={faStar} className={`${idx < pageItem.rating ? 'text-warning me-1' : 'text-secondary me-1'}`} />
                                                                            ))
                                                                        }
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

                                        {/*pagination */}

                                            {
                                                totalPages > 1 && (
                                                    <nav className="mt-4">
                                                        <ul className="pagination justify-content-center">
                                                            <li className={`page-item ${page === 1 ? 'disabled' : ''}`}>
                                                                <button className="page-link" onClick={()=>setPage((currpage)=>Math.max(1,currpage-1))}>Prev</button>
                                                            </li>
                                                            {
                                                                Array.from({length:totalPages}).map((_,idx)=>(
                                                                    <li className={`page-item ${page === idx+1 ? 'active' : ''}`} key={idx}>
                                                                        <button className="page-link" onClick={()=>setPage(idx+1)}>{idx+1}</button>
                                                                    </li>
                                                                ))
                                                            }

                                                            <li className={`page-item ${page === totalPages ? 'disabled' : ''}`}>
                                                                <button className="page-link" onClick={()=>setPage((currpage)=>Math.min(totalPages,currpage+1))}>Next</button>
                                                            </li>
                                                        </ul>
                                                    </nav>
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

export default CustomerPage;