import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function RatingPage({ currentUser, services, onRateService }) {
    const [serviceId, setServiceId] = useState('');
    const [score, setScore] = useState(5);
    const [comment, setComment] = useState('');
    const [feedback, setFeedback] = useState({ type: '', text: '' });

    if (!currentUser) {
        return (
            <div className="surface-card">
                <h2 style={{ marginBottom: '1rem' }}>Calificar un servicio</h2>
                <div className="alert alert-error">Debes iniciar sesión para calificar un servicio.</div>
                <Link to="/login" className="btn-filled" style={{ textDecoration: 'none', display: 'inline-block' }}>
                    Iniciar sesión
                </Link>
            </div>
        );
    }

    const handleSubmit = (event) => {
        event.preventDefault();
        setFeedback({ type: '', text: '' });
        if (!serviceId) {
            setFeedback({ type: 'error', text: 'Selecciona un servicio.' });
            return;
        }
        if (comment.length > 500) {
            setFeedback({ type: 'error', text: 'El comentario no puede superar los 500 caracteres.' });
            return;
        }
        onRateService(Number(serviceId), Number(score));
        setComment('');
        setFeedback({ type: 'success', text: 'Calificación guardada. El promedio del servicio fue actualizado.' });
    };

    return (
        <div className="surface-card" style={{ maxWidth: '650px', margin: '0 auto' }}>
            <h2 style={{ marginBottom: '0.25rem' }}>Calificar un servicio</h2>
            <p style={{ color: '#64748B', marginBottom: '1.25rem' }}>
                Tu calificación actualiza automáticamente el promedio en el catálogo.
            </p>
            {feedback.text && (
                <div className={`alert ${feedback.type === 'error' ? 'alert-error' : 'alert-success'}`}>
                    {feedback.text}
                </div>
            )}
            <form onSubmit={handleSubmit} noValidate>
                <div className="form-group">
                    <label>Servicio</label>
                    <select className="form-control" value={serviceId} onChange={(event) => setServiceId(event.target.value)}>
                        <option value="">Selecciona un servicio...</option>
                        {services.map((service) => (
                            <option key={service.id} value={service.id}>{service.title} - {service.provider}</option>
                        ))}
                    </select>
                </div>
                <div className="form-group">
                    <label>Puntuación</label>
                    {[
                        { val: 5, label: '5 - Excelente' },
                        { val: 4, label: '4 - Muy bueno' },
                        { val: 3, label: '3 - Bueno' },
                        { val: 2, label: '2 - Regular' },
                        { val: 1, label: '1 - Malo' }
                    ].map((option) => (
                        <label key={option.val} style={{ fontWeight: '400', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                            <input type="radio" name="ratingScore" value={option.val}
                                checked={score === option.val} onChange={() => setScore(option.val)} />
                            {option.label}
                        </label>
                    ))}
                </div>
                <div className="form-group">
                    <label>Comentario (máx. 500 caracteres)</label>
                    <textarea rows="3" maxLength={500} className="form-control" value={comment}
                        onChange={(event) => setComment(event.target.value)} />
                </div>
                <div style={{ display: 'flex', gap: '0.75rem' }}>
                    <button type="submit" className="btn-filled">Guardar calificación</button>
                    <Link to="/" className="btn-outline" style={{ textDecoration: 'none' }}>Volver al buscador</Link>
                </div>
            </form>
        </div>
    );
}
