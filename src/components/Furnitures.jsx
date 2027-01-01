import services1 from './.././assets/img/icon/services1.png';
import services2 from './.././assets/img/icon/services2.png';
import services3 from './.././assets/img/icon/services3.png';
import services4 from './.././assets/img/icon/services4.png';
import services5 from './.././assets/img/icon/services5.png';
import services6 from './.././assets/img/icon/services6.png';


const Furnitures = () => {

    const services = [
        {
            id: 1,
            image: services1,
            title: "Fast Services",
            description: "Clear project timelines and efficient coordination so your home makeover stays on schedule without unnecessary delays."
        },
        {
            id: 2,
            image: services2,
            title: "Secure payments",
            description: "Transparent billing milestones and safe payment options that keep every stage of your renovation protected."
        },
        {
            id: 3,
            image: services3,
            title: "Expert team",
            description: "Experienced designers and skilled local craftsmen who turn layout concepts into clean, reliable finishes."
        },
        {
            id: 4,
            image: services4,
            title: "Affordable services",
            description: "Thoughtful material choices and flexible packages designed to deliver strong value within your budget."
        },
        {
            id: 5,
            image: services5,
            title: "90 Days warranty",
            description: "Post-handover support and a 90-day workmanship warranty for added peace of mind after installation."
        },
        {
            id: 6,
            image: services6,
            title: "Award winning",
            description: "Recognized interior styling and dependable execution trusted by homeowners and businesses across Myanmar."
        },
    ];


    return(
        <div>
            {/*Start Furniture Section*/}
            <section id="furniture" className="p-5">
                <div className="container">

                    {/*Start Title*/}
                    <div className="row text-center text-light">
                        <div className="col text-dark">
                            <h4 className="titles text-uppercase mb-3">Furniture Services</h4>
                            <p className="mb-4 paragraphs mb-5">Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
                        </div>
                    </div>
                    {/*End Title*/}

                    <div className="row favicons">

                        {
                            services.map((service)=>(
                                <div key={service.id} className="col-md-4 col-sm-6 text-center mb-3 mb-md-3">
                                    <img src={service.image} width="80" className="mb-2" alt="services1" />
                                    <h5>{service.title}</h5>
                                    <p>{service.description}</p>
                                </div>
                            ))
                        }

                    </div>

                </div>
            </section>
            {/*End Furniture Section*/}
        </div>
    )
}

export default Furnitures;