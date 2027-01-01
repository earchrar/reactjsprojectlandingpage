import AboutUs from '../components/AboutUs.jsx'
import Adv from '../components/Adv.jsx'
import BackToTop from '../components/BackToTop.jsx'
import Customers from '../components/Customers.jsx'
import Contect from '../components/Contact.jsx'
import Clients from '../components/Clients.jsx'
import Furnitures from '../components/Furnitures.jsx'
import Header from '../components/Header.jsx'
import Properties from '../components/Properties.jsx'
import Quotation from '../components/Quotation.jsx'
import Services from '../components/Services.jsx'

const HomePage = () => {
    return(
        <div>
            <Header />
            <AboutUs />
            <Properties />
            <Adv />

            <Services />
            <Clients />
            <Customers />

            <Quotation />
            <Furnitures />
            <Contect />

            <BackToTop />
        </div>
    )
}

export default HomePage;