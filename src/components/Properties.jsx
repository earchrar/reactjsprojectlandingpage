import {useEffect, useState} from 'react'
import './../assets/css/property.css'

// lightbox
import 'lightbox2/dist/css/lightbox.min.css'
import 'lightbox2/dist/js/lightbox.min.js'

// import all images
import image1 from './../assets/img/gallery/image1.jpg'
import image2 from './../assets/img/gallery/image2.jpg'
import image3 from './../assets/img/gallery/image3.jpg'
import image4 from './../assets/img/gallery/image4.jpg'
import image5 from './../assets/img/gallery/image5.jpg'
import image6 from './../assets/img/gallery/image6.jpg'
import image7 from './../assets/img/gallery/image7.jpg'
import image8 from './../assets/img/gallery/image8.jpg'
import image9 from './../assets/img/gallery/image9.jpg'


const Properties = () => {

    const properties = [
        {id:1,image:image1,category:"house",title:"Modern House"},
        {id:2,image:image2,category:"house",title:"Country House"},
        {id:3,image:image3,category:"house",title:"Modern House"},
        {id:4,image:image4,category:"decoration",title:"Living Room"},
        {id:5,image:image5,category:"decoration",title:"BedRoom"},
        {id:6,image:image6,category:"decoration",title:"Kitchen"},
        {id:7,image:image7,category:"furniture",title:"Sofa Set"},
        {id:8,image:image8,category:"furniture",title:"Dining Table"},
        {id:9,image:image9,category:"furniture",title:"Bed Frame"},
        {id:10,image:image1,category:"office",title:"Workspace"},
        {id:11,image:image2,category:"office",title:"Conference Room"},
        {id:12,image:image3,category:"office",title:"Executive Room"},
        {id:13,image:image4,category:"house",title:"Modern House"},
        {id:14,image:image5,category:"house",title:"Country House"},
        {id:15,image:image6,category:"decoration",title:"Living Room"},
        {id:16,image:image7,category:"decoration",title:"BedRoom"},
        {id:17,image:image1,category:"furniture",title:"Sofa Set"},
        {id:18,image:image2,category:"house",title:"Modern House"}
    ];

    const [activeFilter , setActiveFilter] = useState("all");
    const [hasClick,setHasClick] = useState(false);

    const listfilters = ["all","house","decoration","furniture","office"];

    // Filter properties based on active or filter category
    const filterproperties = activeFilter === "all" ? properties : properties.filter((property => property.category === activeFilter));

    const HandleClick = (listfilter) =>{
        setActiveFilter(listfilter);
        setHasClick(true);
    }


    useEffect(() => {

        // $('.titles').css('color','blue');

    }, []);

    return(
        <div>
            {/*Start Property Section*/}
            <section id="property" className="p-5">
                <div className="container-fluid">

                    {/*Start Title*/}
                    <div className="row text-center text-uppercase">
                        <div className="col">
                            <h4 className="titles">Properties</h4>
                        </div>
                    </div>
                    {/*End Title*/}

                    <div className="text-center text-uppercase fw-bold py-3">
                        <ul className="list-inline">

                            {
                                listfilters.map((listfilter,idx)=>(
                                  <li key={idx} className={`list-inline-item propertylists ${activeFilter === listfilter ? 'activeitems' : ''}`} onClick={()=>HandleClick(listfilter)} >
                                      {listfilter}
                                      {listfilter !== 'office' && <span className="mx-3 mx-md-5">/</span> }
                                  </li>
                                ))
                            }

                        </ul>
                    </div>

                    <div className="container-fluid">
                        <div key={activeFilter} className="d-flex flex-wrap justify-content-center">

                            {
                                filterproperties.map(property =>(
                                    <div key={property.id} className={`filters ${property.category}`}>
                                        <div className="slide-wrap">
                                            <div className={`${hasClick ? 'slide-inner' : ''}`}>
                                                <a href={property.image} data-lightbox={property.image} data-title={property.title}>
                                                    <img src={property.image} className="mx-3 mb-3" width="200" alt={property.title} />
                                                </a>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            }

                        </div>
                    </div>


                </div>
            </section>
            {/*End Property Section*/}
        </div>
    )
}

export default Properties;