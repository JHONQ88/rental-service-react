import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function PublishServicePage({ currentUser, onAddService }) {
    const [title, setTitle] = useState('');
    const [category, setCategory] = useState('');
    const [city, setCity] = useState('');
    const [price, setPrice] = useState('');
    const [description, setDescription] = useState('');
    const [feedback, setFeedback] = useState({ type: '', text: '' });

    if (!currentUser) {
        return (
            <div className="surface-card">
                <h2 style={{ marginBottom: '1rem' }}>Publicar tu servicio domiciliario</h2>
                <div className="alert alert-error">Debes iniciar sesión para publicar un servicio.</div>
                <Link to="/login" className="btn-filled" style={{ textDecoration: 'none', display: 'inline-block' }}>
                    Iniciar sesión
                </Link>
            </div>
        );
    }

    const categoryIcons = {
        aseo: '🧹',
        pintura: '🎨',
        electricidad: '💡',
        plomeria: '🔧'
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        setFeedback({ type: '', text: '' });
        if (!title.trim() || !category || !city.trim() || !price || !description.trim()) {
            setFeedback({ type: 'error', text: 'Todos los campos son obligatorios.' });
            return;
        }
        if (title.trim().length > 100) {
            setFeedback({ type: 'error', text: 'El título no puede superar los 100 caracteres.' });
            return;
        }
        if (Number(price) <= 0 || Number.isNaN(Number(price))) {
            setFeedback({ type: 'error', text: 'El precio debe ser un número mayor a cero.' });
            return;
        }
        onAddService({
            id: Date.now(),
            title: title.trim(),
            category,
            city: city.trim(),
            price: Number(price),
            description: description.trim(),
            provider: currentUser.name,
            rating: 5.0,
            ratingCount: 1,
            icon: categoryIcons[category] || '🛠️'
        });
        setTitle('');
        setCategory('');
        setCity('');
        setPrice('');
        setDescription('');
        setFeedback({ type: 'success', text: 'Servicio publicado correctamente.' });
    };

    return (
        <div className="surface-card">
            <h2 style={{ marginBottom: '0.25rem' }}>Publicar tu servicio domiciliario</h2>
            <p style={{ color: '#64748B', marginBottom: '1.25rem' }}>
                Publicarás como <strong>{currentUser.name}</strong>.
            </p>
            {feedback.text && (
                <div className={`alert ${feedback.type === 'error' ? 'alert-error' : 'alert-success'}`}>
                    {feedback.text}
                </div>
            )}
            <form onSubmit={handleSubmit} noValidate>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                    <div className="form-group">
                        <label>Título del servicio (máx. 100 caracteres)</label>
                        <input type="text" maxLength={100} className="form-control" value={title}
                            onChange={(event) => setTitle(event.target.value)} />
                    </div>
                    <div className="form-group">
                        <label>Categoría</label>
                        <select className="form-control" value={category} onChange={(event) => setCategory(event.target.value)}>
                            <option value="">Selecciona...</option>
                            <option value="aseo">Aseo y jardinería</option>
                            <option value="pintura">Pintura</option>
                            <option value="electricidad">Electricidad</option>
                            <option value="plomeria">Plomería</option>
                        </select>
                    </div>
                    <div className="form-group">
                        <label>Ciudad</label>
                        <input type="text" className="form-control" value={city}
                            onChange={(event) => setCity(event.target.value)} />
                    </div>
                    <div className="form-group">
                        <label>Precio por servicio (COP)</label>
                        <input type="number" className="form-control" value={price}
                            onChange={(event) => setPrice(event.target.value)} />
                    </div>
                </div>
                <div className="form-group">
                    <label>Descripción</label>
                    <textarea rows="4" className="form-control" value={description}
                        onChange={(event) => setDescription(event.target.value)} />
                </div>
                <div style={{ display: 'flex', gap: '0.75rem' }}>
                    <button type="submit" className="btn-filled">Publicar servicio</button>
                    <Link to="/" className="btn-outline" style={{ textDecoration: 'none' }}>Ver servicios</Link>
                </div>
            </form>
        </div>
    );
}
