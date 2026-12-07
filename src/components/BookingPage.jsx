import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';

export default function BookingPage({ currentUser, services, onAddBooking }) {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const initialServiceId = searchParams.get('serviceId') || '';
    const [serviceId, setServiceId] = useState(initialServiceId);
    const [date, setDate] = useState('');
    const [paymentMethod, setPaymentMethod] = useState('Efectivo');
    const [address, setAddress] = useState('');
    const [observations, setObservations] = useState('');
    const [error, setError] = useState('');
    const [todayStr] = useState(() => new Date().toISOString().split('T')[0]);

    if (!currentUser) {
        return (
            <div className="surface-card">
                <h2 style={{ marginBottom: '1rem' }}>Solicitar una reserva</h2>
                <div className="alert alert-error">Debes iniciar sesión para solicitar una reserva.</div>
                <Link to="/login" className="btn-filled" style={{ textDecoration: 'none', display: 'inline-block' }}>
                    Iniciar sesión
                </Link>
            </div>
        );
    }

    const handleSubmit = (event) => {
        event.preventDefault();
        setError('');
        if (!serviceId) {
            setError('Selecciona un servicio.');
            return;
        }
        if (!date) {
            setError('Selecciona una fecha.');
            return;
        }
        if (date < todayStr) {
            setError('La fecha de la reserva no puede ser anterior a hoy.');
            return;
        }
        if (!address.trim()) {
            setError('La dirección es obligatoria.');
            return;
        }
        if (observations.length > 500) {
            setError('Las observaciones no pueden superar los 500 caracteres.');
            return;
        }
        const selectedService = services.find((service) => String(service.id) === String(serviceId));
        if (!selectedService) {
            setError('El servicio seleccionado ya no está disponible.');
            return;
        }
        onAddBooking({
            id: Date.now(),
            clientName: currentUser.name,
            serviceId: selectedService.id,
            serviceTitle: selectedService.title,
            date,
            address: address.trim(),
            paymentMethod,
            price: selectedService.price,
            observations: observations.trim(),
            status: 'Solicitud enviada'
        });
        navigate('/dashboard');
    };

    return (
        <div className="surface-card">
            <h2 style={{ marginBottom: '0.25rem' }}>Solicitar una reserva</h2>
            <p style={{ color: '#64748B', marginBottom: '1.25rem' }}>
                Cliente: <strong>{currentUser.name}</strong>
            </p>
            {error && <div className="alert alert-error">{error}</div>}
            <form onSubmit={handleSubmit} noValidate>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '1rem' }}>
                    <div className="form-group">
                        <label>Servicio</label>
                        <select className="form-control" value={serviceId} onChange={(event) => setServiceId(event.target.value)}>
                            <option value="">Selecciona un servicio...</option>
                            {services.map((service) => (
                                <option key={service.id} value={service.id}>{service.title} - {service.city}</option>
                            ))}
                        </select>
                    </div>
                    <div className="form-group">
                        <label>Fecha del servicio</label>
                        <input type="date" min={todayStr} className="form-control" value={date}
                            onChange={(event) => setDate(event.target.value)} />
                    </div>
                    <div className="form-group">
                        <label>Método de pago</label>
                        <select className="form-control" value={paymentMethod}
                            onChange={(event) => setPaymentMethod(event.target.value)}>
                            <option value="Efectivo">Efectivo</option>
                            <option value="Transferencia">Transferencia</option>
                        </select>
                    </div>
                    <div className="form-group">
                        <label>Dirección del servicio</label>
                        <input type="text" className="form-control" placeholder="Ej. Calle 10 #5-20"
                            value={address} onChange={(event) => setAddress(event.target.value)} />
                    </div>
                </div>
                <div className="form-group">
                    <label>Observaciones (máx. 500 caracteres)</label>
                    <textarea rows="3" maxLength={500} className="form-control" value={observations}
                        onChange={(event) => setObservations(event.target.value)} />
                </div>
                <div style={{ display: 'flex', gap: '0.75rem' }}>
                    <button type="submit" className="btn-filled">Enviar solicitud</button>
                    <Link to="/" className="btn-outline" style={{ textDecoration: 'none' }}>Volver al buscador</Link>
                </div>
            </form>
        </div>
    );
}
