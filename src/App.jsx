import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import LoginPage from './components/LoginPage';
import CatalogPage from './components/CatalogPage';
import PublishServicePage from './components/PublishServicePage';
import BookingPage from './components/BookingPage';
import DashboardPage from './components/DashboardPage';
import RatingPage from './components/RatingPage';
import { INITIAL_USERS, INITIAL_SERVICES, INITIAL_BOOKINGS } from './data/initialData';

export default function App() {
    const [users, setUsers] = useState(INITIAL_USERS);
    const [currentUser, setCurrentUser] = useState(null);
    const [services, setServices] = useState(INITIAL_SERVICES);
    const [bookings, setBookings] = useState(INITIAL_BOOKINGS);

    const handleRegister = (newUser) => {
        setUsers([...users, newUser]);
        setCurrentUser(newUser);
    };

    const handleAddService = (newService) => {
        setServices([newService, ...services]);
    };

    const handleDeleteService = (id) => {
        setServices(services.filter((service) => service.id !== id));
    };

    const handleAddBooking = (newBooking) => {
        setBookings([newBooking, ...bookings]);
    };

    const handleDeleteBooking = (id) => {
        setBookings(bookings.filter((booking) => booking.id !== id));
    };

    const handleRateService = (serviceId, score) => {
        setServices(
            services.map((service) => {
                if (service.id !== serviceId) return service;
                const newCount = service.ratingCount + 1;
                const newAverage = (service.rating * service.ratingCount + score) / newCount;
                return { ...service, rating: newAverage, ratingCount: newCount };
            })
        );
    };

    return (
        <BrowserRouter>
            <div className="app-container">
                <Navbar currentUser={currentUser} onLogout={() => setCurrentUser(null)} />
                <main className="main-content">
                    <Routes>
                        <Route path="/" element={<CatalogPage services={services} onDeleteService={handleDeleteService} />} />
                        <Route path="/login" element={<LoginPage users={users} onLogin={setCurrentUser} onRegister={handleRegister} />} />
                        <Route path="/publicar" element={<PublishServicePage currentUser={currentUser} onAddService={handleAddService} />} />
                        <Route path="/reservar" element={<BookingPage currentUser={currentUser} services={services} onAddBooking={handleAddBooking} />} />
                        <Route path="/dashboard" element={<DashboardPage bookings={bookings} onDeleteBooking={handleDeleteBooking} />} />
                        <Route path="/calificacion" element={<RatingPage currentUser={currentUser} services={services} onRateService={handleRateService} />} />
                    </Routes>
                </main>
                <Footer />
            </div>
        </BrowserRouter>
    );
}
