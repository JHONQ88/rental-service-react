import { Link } from 'react-router-dom';
import { formatPrice } from '../data/initialData';

export default function DashboardPage({ bookings, onDeleteBooking }) {
    const totalIncome = bookings.reduce((sum, item) => sum + Number(item.price), 0);

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h1>Dashboard de reservas</h1>
                <Link to="/reservar" className="btn-filled" style={{ textDecoration: 'none' }}>+ Nueva reserva</Link>
            </div>
            <div className="metrics-grid">
                <div className="surface-card">
                    <p style={{ color: '#64748B', fontSize: '0.9rem' }}>Total de reservas</p>
                    <h2 style={{ fontSize: '1.8rem', margin: '0.4rem 0' }}>{bookings.length}</h2>
                    <span className="status-pill">Registradas</span>
                </div>
                <div className="surface-card">
                    <p style={{ color: '#64748B', fontSize: '0.9rem' }}>Solicitudes pendientes</p>
                    <h2 style={{ fontSize: '1.8rem', margin: '0.4rem 0' }}>{bookings.length}</h2>
                    <span className="status-pill" style={{ backgroundColor: '#FEF3C7', color: '#B45309' }}>Por atender</span>
                </div>
                <div className="surface-card">
                    <p style={{ color: '#64748B', fontSize: '0.9rem' }}>Ingresos estimados</p>
                    <h2 style={{ fontSize: '1.8rem', margin: '0.4rem 0' }}>{formatPrice(totalIncome)}</h2>
                    <span className="status-pill" style={{ backgroundColor: '#DCFCE7', color: '#15803D' }}>Valor de servicios</span>
                </div>
            </div>
            <div className="surface-card table-wrapper">
                <table>
                    <thead>
                        <tr>
                            <th>Cliente</th><th>Servicio</th><th>Fecha</th><th>Dirección</th>
                            <th>Pago</th><th>Precio</th><th>Estado</th><th>Acción</th>
                        </tr>
                    </thead>
                    <tbody>
                        {bookings.length === 0 ? (
                            <tr>
                                <td colSpan="8" style={{ textAlign: 'center', color: '#64748B' }}>
                                    No hay reservas registradas todavía.
                                </td>
                            </tr>
                        ) : (
                            bookings.map((booking) => (
                                <tr key={booking.id}>
                                    <td>{booking.clientName}</td>
                                    <td>{booking.serviceTitle}</td>
                                    <td>{booking.date}</td>
                                    <td>{booking.address}</td>
                                    <td>{booking.paymentMethod}</td>
                                    <td>{formatPrice(booking.price)}</td>
                                    <td><span className="status-pill">{booking.status}</span></td>
                                    <td>
                                        <button type="button" className="btn-outline"
                                            onClick={() => onDeleteBooking(booking.id)}>Eliminar</button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
