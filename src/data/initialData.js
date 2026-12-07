export const INITIAL_USERS = [
    {
        id: 1,
        name: 'Cliente Demo',
        email: 'cliente@rental.com',
        password: '123456',
        role: 'Cliente'
    },
    {
        id: 2,
        name: 'Proveedor Demo',
        email: 'proveedor@rental.com',
        password: '123456',
        role: 'Proveedor'
    }
];

export const INITIAL_SERVICES = [
    {
        id: 1,
        title: 'Aseo profundo para hogar',
        category: 'aseo',
        city: 'Medellín',
        price: 35000,
        description: 'Limpieza profunda de cocina, baños, pisos y ventanas.',
        provider: 'Proveedor Demo',
        rating: 4.9,
        ratingCount: 10,
        icon: '🧹'
    },
    {
        id: 2,
        title: 'Pintura profesional',
        category: 'pintura',
        city: 'Bogotá',
        price: 50000,
        description: 'Pintura interior y exterior con preparación de superficies.',
        provider: 'Proveedor Demo',
        rating: 4.6,
        ratingCount: 8,
        icon: '🎨'
    },
    {
        id: 3,
        title: 'Electricista certificado',
        category: 'electricidad',
        city: 'Cali',
        price: 60000,
        description: 'Instalaciones eléctricas, revisión de tableros y reparación de cortos.',
        provider: 'Proveedor Demo',
        rating: 4.7,
        ratingCount: 12,
        icon: '💡'
    },
    {
        id: 4,
        title: 'Plomería residencial',
        category: 'plomeria',
        city: 'Cali',
        price: 45000,
        description: 'Reparación de fugas, instalación de tuberías y mantenimiento general.',
        provider: 'Proveedor Demo',
        rating: 4.8,
        ratingCount: 15,
        icon: '🔧'
    }
];

export const INITIAL_BOOKINGS = [
    {
        id: 101,
        clientName: 'Cliente Demo',
        serviceId: 4,
        serviceTitle: 'Plomería residencial',
        date: '2026-12-15',
        address: 'Calle 10 #20-30',
        paymentMethod: 'Efectivo',
        price: 45000,
        observations: 'Revisión de llave principal',
        status: 'Solicitud enviada'
    }
];

export const formatPrice = (value) =>
    `$${Number(value).toLocaleString('es-CO')} COP`;

export const normalizeText = (value) => String(value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
