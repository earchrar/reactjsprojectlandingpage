import {useState,useEffect} from "react";
import { Link } from 'react-router'

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {faSpinner, faTag, faTriangleExclamation, faSearch , faTimes} from '@fortawesome/free-solid-svg-icons'

import {fetchFurnitures} from './../store/furnitureSlice.js'
import {useDispatch,useSelector} from 'react-redux';

import bannerfurniture from "../assets/img/banner/bannerfurniture.jpg";

const FurniturePage = () => {

    const {loading,error,datas} = useSelector((state) => state.furnitures);
    const dispatch = useDispatch();

    const [searchItem,setSearchItem] = useState("");
    const [filterDatas,setFilterDatas] = useState([]);

    useEffect(() => {

        dispatch(fetchFurnitures());

    }, [dispatch]);

    useEffect(() => {

        // console.log(datas);

        if(datas && datas.length > 0){

            const filtered = datas.filter(data=>
                data.title.toLowerCase().includes(searchItem.toLowerCase()) ||
                data.description.toLowerCase().includes(searchItem.toLowerCase()) ||
                data.category.toLowerCase().includes(searchItem.toLowerCase())
            );

            setFilterDatas(filtered);

        }


    }, [searchItem,datas]);

    const searchHandler = (e) => {
        setSearchItem(e.target.value);
    }

    const clearHandler = () => {
        setSearchItem("");
    }

    const displaydatas = searchItem ? filterDatas : datas;

    return(
        <div>
            <main className="bg-dark text-light">

                {/*Start Banner Section */}
                    <section className="text-center d-flex justify-content-center align-items-center" style={{
                        minHeight:'70vh',
                        backgroundImage: `url(${bannerfurniture})`,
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

                <section className="text-light py-5">
                    <div className="container">

                        <div className="text-center mb-5">
                            <h3 className="fw-bold mb-4">Available Products</h3>
                        </div>

                        {/*search box */}
                            <div className="row justify-content-center mb-5">
                                <div className="col-md-6">

                                    <div className="input-group">
                                        <span className="input-group-text"><FontAwesomeIcon icon={faSearch} /></span>
                                        <input type="text" className="form-control" value={searchItem} onChange={searchHandler} style={{outline:"none",boxShadow:"none"}} placeholder="Search furniture by name,description or category...." />
                                        {searchItem && (<button type="button" className="input-group-text" onClick={clearHandler}><FontAwesomeIcon icon={faTimes} /></button>)}
                                    </div>

                                    {/*search results count */}
                                        {
                                            searchItem && (
                                                <div className="text-light text-center small mt-3">Found {filterDatas.length} product{filterDatas.length !== 1 ? 's' : '' } {searchItem && ` for \"${searchItem}\"`}</div>
                                            )
                                        }

                                </div>
                            </div>

                        {/*loading */}
                            {loading && (
                                <div className="text-center">
                                    <FontAwesomeIcon icon={faSpinner} spinPulse size="2xl" className="text-warning" />
                                    <p className="mt-2">Loading Furniture...</p>
                                </div>
                            )}

                        {/*error */}
                            {error && (
                                <div className="alert alert-danger text-center">
                                    <FontAwesomeIcon icon={faTriangleExclamation} className="me-2" />
                                </div>
                            )}

                        {/*products card */}

                            <div className="row g-4">

                                {
                                    !loading && !error &&
                                    displaydatas.map((data)=>(
                                        <div className="col-lg-3 col-md-4" key={data.id}>
                                            <div className="card h-100">
                                                <img src={data.thumbnail || data.images?.[0]} className="card-img-top p-3" alt={data.title} style={{height:"200px",objectFit:"contain"}} />
                                                <div className="card-body d-flex flex-column">
                                                    <h5 className="card-title fw-bold">{data.title}</h5>
                                                    <p className="card-title text-muted small">{data.description.substring(0,80)}...</p>
                                                    <div className="d-flex justify-content-between align-items-center mt-auto">
                                                        <span className="fw-bold text-success">
                                                            <FontAwesomeIcon icon={faTag} className="me-1" />
                                                            {data.price}
                                                        </span>
                                                        <Link to={`/furnitures/${data.id}`} className="btn btn-sm btn-dark">View</Link>
                                                    </div>
                                                </div>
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

export default FurniturePage;