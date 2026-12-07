import { useState } from 'react';
import { Link } from 'react-router-dom';
import ServiceCard from './ServiceCard';
import { normalizeText } from '../data/initialData';

export default function CatalogPage({ services, onDeleteService }) {
    const [searchText, setSearchText] = useState('');
    const [category, setCategory] = useState('');
    const [city, setCity] = useState('');
    const [maxPrice, setMaxPrice] = useState('');
    const [minRating, setMinRating] = useState('');

    const filteredServices = services.filter((service) => {
        const query = normalizeText(searchText);
        const matchesText = !query
            || normalizeText(service.title).includes(query)
            || normalizeText(service.description).includes(query)
            || normalizeText(service.category).includes(query);
        const matchesCategory = !category || service.category === category;
        const matchesCity = !city || service.city === city;
        const matchesPrice = !maxPrice || service.price <= Number(maxPrice);
        const matchesRating = !minRating || service.rating >= Number(minRating);
        return matchesText && matchesCategory && matchesCity && matchesPrice && matchesRating;
    });

    const handleClearFilters = () => {
        setSearchText('');
        setCategory('');
        setCity('');
        setMaxPrice('');
        setMinRating('');
    };

    return (
        <div>
            <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
                <h1 style={{ fontSize: '1.9rem', marginBottom: '0.4rem' }}>
                    Encuentra el profesional ideal para tu hogar
                </h1>
                <p style={{ color: '#64748B' }}>Filtra por texto, categoría, ciudad, precio y calificación.</p>
            </div>
            <section className="surface-card" style={{ marginBottom: '2rem' }}>
                <h3 style={{ marginBottom: '1rem' }}>Filtros de búsqueda</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem' }}>
                    <div className="form-group">
                        <label>Buscar</label>
                        <input type="text" className="form-control" placeholder="Ej. plomeria"
                            value={searchText} onChange={(event) => setSearchText(event.target.value)} />
                    </div>
                    <div className="form-group">
                        <label>Categoría</label>
                        <select className="form-control" value={category} onChange={(event) => setCategory(event.target.value)}>
                            <option value="">Todas las categorías</option>
                            <option value="aseo">Aseo y jardinería</option>
                            <option value="pintura">Pintura</option>
                            <option value="electricidad">Electricidad</option>
                            <option value="plomeria">Plomería</option>
                        </select>
                    </div>
                    <div className="form-group">
                        <label>Ciudad</label>
                        <select className="form-control" value={city} onChange={(event) => setCity(event.target.value)}>
                            <option value="">Todas las ciudades</option>
                            <option value="Bogotá">Bogotá</option>
                            <option value="Medellín">Medellín</option>
                            <option value="Cali">Cali</option>
                        </select>
                    </div>
                    <div className="form-group">
                        <label>Precio máximo</label>
                        <input type="number" className="form-control" placeholder="Ej. 40000"
                            value={maxPrice} onChange={(event) => setMaxPrice(event.target.value)} />
                    </div>
                    <div className="form-group">
                        <label>Calificación mínima</label>
                        <input type="number" step="0.1" min="1" max="5" className="form-control" placeholder="Ej. 4.5"
                            value={minRating} onChange={(event) => setMinRating(event.target.value)} />
                    </div>
                </div>
                <button type="button" className="btn-outline" onClick={handleClearFilters}>Limpiar filtros</button>
            </section>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h2>Servicios disponibles ({filteredServices.length})</h2>
                <Link to="/publicar" style={{ color: '#3B82F6', fontWeight: '600', textDecoration: 'none' }}>
                    + Publicar servicio
                </Link>
            </div>
            {filteredServices.length === 0 ? (
                <div className="surface-card" style={{ marginTop: '1rem', textAlign: 'center', color: '#64748B' }}>
                    No encontramos servicios con esos criterios. Cambia la búsqueda o limpia los filtros.
                </div>
            ) : (
                <div className="services-grid">
                    {filteredServices.map((service) => (
                        <ServiceCard key={service.id} service={service} onDelete={onDeleteService} />
                    ))}
                </div>
            )}
        </div>
    );
}
