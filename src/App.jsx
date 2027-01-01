import { BrowserRouter as Router,Routes,Route } from 'react-router'

// Pages
import HomePage from './pages/HomePage.jsx'
import AboutPage from './pages/AboutPage.jsx'
import CustomersPage from './pages/CustomerPage.jsx'
import PropertyPage from './pages/PropertyPage.jsx'
import ServicePage from './pages/ServicePage.jsx'

import FurniturePage from './pages/FurniturePage.jsx'
import FurnitureDetailPage from './pages/FurnitureDetailPage.jsx'
import CartPage from './pages/CartPage.jsx'
import CheckoutPage from './pages/CheckoutPage.jsx'
import OrderSuccess from './pages/OrderSuccess.jsx'

import ContectPage from './pages/ContactPage.jsx'

import Footer from "./components/Footer.jsx";
import Navbar from "./components/Navbar.jsx";
import Breadcrumb from './hooks/Breadcrumb.jsx'

function App() {

  return (
    <div className="App">
        <Router>
            <Navbar />
            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/abouts" element={<AboutPage />} />
                <Route path="/properties" element={<PropertyPage />} />
                <Route path="/services" element={<ServicePage />} />
                <Route path="/customers" element={<CustomersPage />} />

                <Route path="/furnitures" element={<FurniturePage />} />
                <Route path="/furnitures/:id" element={<FurnitureDetailPage />} />
                <Route path="/carts" element={<CartPage />} />
                <Route path="/checkout" element={<CheckoutPage />} />
                <Route path="/order-success" element={<OrderSuccess />} />

                <Route path="/contact" element={<ContectPage />} />
            </Routes>

            <Breadcrumb />

            <Footer />
        </Router>
    </div>
  );
}

export default App
