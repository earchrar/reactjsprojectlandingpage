import {useEffect, useState} from "react";

const Clients = () => {

    const [clientImages,setClientImages] = useState({});

    useEffect(() => {

        try{

            const importimages = async () => {

                const imageModules = await Promise.all([
                    import ('./../assets/img/clients/client1.png'),
                    import ('./../assets/img/clients/client2.png'),
                    import ('./../assets/img/clients/client3.png'),
                    import ('./../assets/img/clients/client4.png'),
                    import ('./../assets/img/clients/client5.png'),
                ]);

                // console.log(imageModules);
                // console.log(imageModules[0].default);

                setClientImages({
                    client1:imageModules[0].default,
                    client2:imageModules[1].default,
                    client3:imageModules[2].default,
                    client4:imageModules[3].default,
                    client5:imageModules[4].default
                })

            };

            importimages();

        }catch(err){
            console.error("Error loading images",err);
        }

    }, []);

    // if(Object.keys(clientImages).length === 0){
    //     return <div className="text-center py-5">Loading Image...</div>
    // }

    if(Object.entries(clientImages).length === 0){
        return <div className="text-center py-5">Loading Image...</div>
    }

    // console.log(Object.entries(clientImages));
    // console.log(Object.keys(clientImages));

    return(
        <div>
            {/*Start Clients Section*/}
            <section className="bg-light p-5">

                <div className="container-fluid">

                    {/*Start Title*/}
                    <div className="row text-center">
                        <div className="col">
                            <h4 className="titles text-uppercase mb-3">Satisfied Clients</h4>
                            <p className="mb-4 paragraphs">Our commitment to excellence and on-time delivery has earned the trust and praise of clients throughout the country.</p>
                        </div>
                    </div>
                    {/*End Title*/}

                    <ul className="clientlists">

                        {/*{*/}
                        {/*    Object.keys(clientImages).map((key,idx)=>(*/}
                        {/*        <li key={idx}>*/}
                        {/*            <img src={clientImages[key]} alt={key} />*/}
                        {/*        </li>*/}
                        {/*    ))*/}
                        {/*}*/}

                        {
                            Object.entries(clientImages).map(([key,src])=>(
                                <li key={key}>
                                    <img src={src} alt={key} />
                                </li>
                            ))
                        }

                    </ul>

                </div>

            </section>
            {/*End Clilents Section*/}
        </div>
    )
}

export default Clients;