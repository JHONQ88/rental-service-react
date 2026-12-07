import { useNavigate } from 'react-router-dom';
import { formatPrice } from '../data/initialData';

export default function ServiceCard({ service, onDelete }) {
    const navigate = useNavigate();

    return (
        <article className="surface-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
                <div className="service-banner">{service.icon || '🛠️'}</div>
                <h3 style={{ marginBottom: '0.5rem' }}>{service.title}</h3>
                <p style={{ fontSize: '0.9rem', color: '#475569', marginBottom: '0.75rem' }}>
                    {service.description}
                </p>
                <p style={{ fontSize: '0.85rem', color: '#64748B' }}>
                    👤 {service.provider} &nbsp;|&nbsp; 📍 {service.city}
                </p>
                <p style={{ fontSize: '0.88rem', marginTop: '0.35rem', fontWeight: '600' }}>
                    ⭐ {Number(service.rating).toFixed(1)} / 5
                </p>
            </div>
            <div>
                <div className="service-price">{formatPrice(service.price)}</div>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button
                        type="button"
                        className="btn-filled"
                        style={{ flex: 1 }}
                        onClick={() => navigate(`/reservar?serviceId=${service.id}`)}
                    >
                        Reservar
                    </button>
                    <button type="button" className="btn-outline" onClick={() => onDelete(service.id)}>
                        Eliminar
                    </button>
                </div>
            </div>
        </article>
    );
}
