import {useEffect, useState} from "react";

const Services = () => {

    const [images,setImages] = useState({});

    useEffect(() => {

        try{

            const importimages = async () => {

                const imageModules = await Promise.all([
                    import ('./../assets/img/gallery/image1.jpg'),
                    import ('./../assets/img/gallery/image2.jpg'),
                    import ('./../assets/img/gallery/image3.jpg'),
                    import ('./../assets/img/gallery/image4.jpg'),
                    import ('./../assets/img/gallery/image5.jpg'),
                    import ('./../assets/img/gallery/image6.jpg')
                ]);

                // console.log(imageModules);
                // console.log(imageModules[0].default);

                setImages({
                    image1:imageModules[0].default,
                    image2:imageModules[1].default,
                    image3:imageModules[2].default,
                    image4:imageModules[3].default,
                    image5:imageModules[4].default,
                    image6:imageModules[5].default
                })

            };

            importimages();

        }catch(err){
            console.error("Error loading images",err);
        }

    }, []);

    const imagerooms = [
        {
            imgname:"image1",
            roomname:"Living Room"
        },
        {
            imgname:"image2",
            roomname:"Mini Room"
        },
        {
            imgname:"image3",
            roomname:"Dining Room"
        },
        {
            imgname:"image4",
            roomname:"Metting Room"
        },
        {
            imgname:"image5",
            roomname:"Bed Room"
        },
        {
            imgname:"image6",
            roomname:"Pentry Room"
        },
    ];

    // console.log(imagerooms);
    // console.log(Object.keys(images));

    if(Object.keys(images).length === 0){
        return <div className="text-center py-5">Loading Image...</div>
    }

    return(
        <div>
            {/*Start Services Section*/}
            <section id="service" className="p-5 services">
                <div className="container-fluid">

                    {/*Start Title*/}
                    <div className="row text-center text-light">
                        <div className="col">
                            <h4 className="titles mb-3">Our Services</h4>
                            <p className="paragraphs">We provide a complete range of residential and commercial decoration services, combining creative innovation with fine craftsmanship to deliver spaces that are both stylish and functional.</p>
                        </div>
                    </div>
                    {/*End Title*/}

                    <div className="row mt-4">

                        {
                            imagerooms.map((imageroom,idx)=>(
                                <div key={idx} className="col-md-4 col-sm-6 mb-3 mx-auto">
                                    <div className="border-0 servicecards">
                                        <img src={images[imageroom.imgname]} alt={imageroom.imgname} />
                                        <h5 className="text-uppercase fw-bold p-2 headings">{imageroom.roomname}</h5>
                                    </div>
                                </div>
                            ))
                        }

                    </div>


                </div>
            </section>
            {/*End Services Section*/}
        </div>
    )
}

export default Services;