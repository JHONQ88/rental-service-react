import { Link, useLocation } from 'react-router-dom';

export default function Navbar({ currentUser, onLogout }) {
    const location = useLocation();
    const isActive = (path) => (location.pathname === path ? 'nav-link active' : 'nav-link');

    return (
        <header className="navbar">
            <Link to="/" className="navbar-brand">Rental Service Marketplace</Link>
            <nav className="navbar-links">
                <Link to="/" className={isActive('/')}>Buscar servicios</Link>
                <Link to="/publicar" className={isActive('/publicar')}>Publicar servicio</Link>
                <Link to="/reservar" className={isActive('/reservar')}>Reservar</Link>
                <Link to="/dashboard" className={isActive('/dashboard')}>Dashboard</Link>
                <Link to="/calificacion" className={isActive('/calificacion')}>Calificación</Link>
                {currentUser ? (
                    <>
                        <span className="user-badge">
                            Bienvenido, {currentUser.name} ({currentUser.role})
                        </span>
                        <button type="button" className="btn-outline" onClick={onLogout}>
                            Cerrar sesión
                        </button>
                    </>
                ) : (
                    <Link to="/login" className={isActive('/login')}>Iniciar sesión</Link>
                )}
            </nav>
        </header>
    );
}
