import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function LoginPage({ users, onLogin, onRegister }) {
    const navigate = useNavigate();
    const [loginEmail, setLoginEmail] = useState('');
    const [loginPassword, setLoginPassword] = useState('');
    const [loginError, setLoginError] = useState('');
    const [regName, setRegName] = useState('');
    const [regEmail, setRegEmail] = useState('');
    const [regPassword, setRegPassword] = useState('');
    const [regRole, setRegRole] = useState('Cliente');
    const [regError, setRegError] = useState('');

    const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    const handleLoginSubmit = (event) => {
        event.preventDefault();
        setLoginError('');
        if (!loginEmail.trim() || !loginPassword.trim()) {
            setLoginError('El correo y la contraseña son obligatorios.');
            return;
        }
        if (!isValidEmail(loginEmail)) {
            setLoginError('El correo electrónico no tiene un formato válido (ej. usuario@dominio.com).');
            return;
        }
        const foundUser = users.find(
            (user) => user.email.toLowerCase() === loginEmail.trim().toLowerCase()
                && user.password === loginPassword
        );
        if (!foundUser) {
            setLoginError('El correo o la contraseña no son correctos.');
            return;
        }
        onLogin(foundUser);
        navigate(foundUser.role === 'Proveedor' ? '/dashboard' : '/');
    };

    const handleRegisterSubmit = (event) => {
        event.preventDefault();
        setRegError('');
        if (!regName.trim() || !regEmail.trim() || !regPassword.trim()) {
            setRegError('Todos los campos son obligatorios y no pueden contener solo espacios.');
            return;
        }
        if (!isValidEmail(regEmail)) {
            setRegError('Debes ingresar un correo electrónico válido con @.');
            return;
        }
        if (regPassword.length < 6) {
            setRegError('La contraseña debe tener mínimo 6 caracteres.');
            return;
        }
        if (users.some((user) => user.email.toLowerCase() === regEmail.trim().toLowerCase())) {
            setRegError('Ya existe una cuenta con ese correo.');
            return;
        }
        const newUser = {
            id: Date.now(),
            name: regName.trim(),
            email: regEmail.trim(),
            password: regPassword,
            role: regRole
        };
        onRegister(newUser);
        navigate(newUser.role === 'Proveedor' ? '/dashboard' : '/');
    };

    return (
        <div className="auth-layout">
            <div className="surface-card" style={{ backgroundColor: '#E2E8F0' }}>
                <h1 style={{ fontSize: '1.8rem', marginBottom: '1rem' }}>
                    Soluciones para el hogar, a un clic de distancia.
                </h1>
                <p style={{ color: '#334155', lineHeight: '1.5' }}>
                    Regístrate como cliente o proveedor y administra tus servicios y reservas de forma rápida y segura.
                </p>
            </div>
            <form className="surface-card" onSubmit={handleLoginSubmit} noValidate>
                <h2 style={{ marginBottom: '1rem' }}>Iniciar sesión</h2>
                {loginError && <div className="alert alert-error">{loginError}</div>}
                <div className="form-group">
                    <label>Correo electrónico</label>
                    <input type="email" className="form-control" value={loginEmail}
                        onChange={(event) => setLoginEmail(event.target.value)} placeholder="cliente@rental.com" />
                </div>
                <div className="form-group">
                    <label>Contraseña</label>
                    <input type="password" className="form-control" value={loginPassword}
                        onChange={(event) => setLoginPassword(event.target.value)} placeholder="******" />
                </div>
                <button type="submit" className="btn-filled" style={{ width: '100%' }}>Entrar</button>
                <p style={{ fontSize: '0.82rem', color: '#64748B', marginTop: '0.85rem' }}>
                    Usuarios de prueba: <strong>cliente@rental.com</strong> y <strong>proveedor@rental.com</strong>. Clave: <strong>123456</strong>.
                </p>
            </form>
            <form className="surface-card" onSubmit={handleRegisterSubmit} noValidate>
                <h2 style={{ marginBottom: '1rem' }}>Crear cuenta</h2>
                {regError && <div className="alert alert-error">{regError}</div>}
                <div className="form-group">
                    <label>Nombre completo</label>
                    <input type="text" className="form-control" value={regName}
                        onChange={(event) => setRegName(event.target.value)} />
                </div>
                <div className="form-group">
                    <label>Correo electrónico</label>
                    <input type="email" className="form-control" value={regEmail}
                        onChange={(event) => setRegEmail(event.target.value)} />
                </div>
                <div className="form-group">
                    <label>Contraseña (mínimo 6 caracteres)</label>
                    <input type="password" className="form-control" value={regPassword}
                        onChange={(event) => setRegPassword(event.target.value)} />
                </div>
                <div className="form-group">
                    <label>Tipo de cuenta</label>
                    <select className="form-control" value={regRole}
                        onChange={(event) => setRegRole(event.target.value)}>
                        <option value="Cliente">Cliente</option>
                        <option value="Proveedor">Proveedor</option>
                    </select>
                </div>
                <button type="submit" className="btn-filled" style={{ width: '100%' }}>Crear cuenta</button>
            </form>
        </div>
    );
}
