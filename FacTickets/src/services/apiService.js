const API_BASE_URL = import.meta.env.VITE_API_BACKEND || 'http://localhost:8080';

export const authService = {
  login: async (email, password) => {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    return response.json();
  },

  register: async (name, email, password, role) => {
    const response = await fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password, role })
    });
    return response.json();
  }
};

export const eventService = {
  getAll: async () => {
    const response = await fetch(`${API_BASE_URL}/events`);
    if (!response.ok) throw new Error('Error al cargar eventos');
    return response.json();
  },

  getAllEvents: async () => {
    const response = await fetch(`${API_BASE_URL}/events/all-events`);
    if (!response.ok) throw new Error('Error al cargar todos los eventos');
    return response.json();
  },

  getById: async (eventId) => {
    const response = await fetch(`${API_BASE_URL}/events/${eventId}`);
    if (!response.ok) throw new Error('Error al cargar evento');
    return response.json();
  },

  create: async (eventData) => {
    const response = await fetch(`${API_BASE_URL}/events`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(eventData)
    });
    if (!response.ok) throw new Error('Error al crear evento');
    return response.json();
  },

  update: async (eventId, eventData) => {
    const response = await fetch(`${API_BASE_URL}/events/${eventId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(eventData)
    });
    if (!response.ok) throw new Error('Error al actualizar evento');
    return response.json();
  },

  delete: async (eventId) => {
    const response = await fetch(`${API_BASE_URL}/events/${eventId}`, {
      method: 'DELETE'
    });
    if (!response.ok) throw new Error('Error al eliminar evento');
    return response.json();
  },

  getByOrganizer: async (organizerId) => {
    const response = await fetch(`${API_BASE_URL}/events/organizer/${organizerId}`);
    if (!response.ok) throw new Error('Error al cargar eventos del organizador');
    return response.json();
  },

  getBySpot: async (spotId) => {
    const response = await fetch(`${API_BASE_URL}/events/spot/${spotId}`);
    if (!response.ok) throw new Error('Error al cargar eventos del local');
    return response.json();
  }
};

export const spotService = {
  getAll: async () => {
    const response = await fetch(`${API_BASE_URL}/spots`);
    if (!response.ok) throw new Error('Error al cargar locales');
    return response.json();
  },

  getById: async (spotId) => {
    const response = await fetch(`${API_BASE_URL}/spots/${spotId}`);
    if (!response.ok) throw new Error('Error al cargar local');
    return response.json();
  },

  create: async (spotData) => {
    const response = await fetch(`${API_BASE_URL}/spots`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(spotData)
    });
    if (!response.ok) throw new Error('Error al crear local');
    return response.json();
  },

  getByOwner: async (ownerId) => {
    const response = await fetch(`${API_BASE_URL}/spots/owner/${ownerId}`);
    if (!response.ok) throw new Error('Error al cargar locales del propietario');
    return response.json();
  }
};

export const ticketService = {
  getByUser: async (userId) => {
    const response = await fetch(`${API_BASE_URL}/tickets/user/${userId}`);
    if (!response.ok) throw new Error('Error al cargar tickets del usuario');
    return response.json();
  },

  getByEvent: async (eventId) => {
    const response = await fetch(`${API_BASE_URL}/tickets/event/${eventId}`);
    if (!response.ok) throw new Error('Error al cargar tickets del evento');
    return response.json();
  },

  purchase: async (ticketData) => {
    const response = await fetch(`${API_BASE_URL}/tickets/purchase`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(ticketData)
    });
    if (!response.ok) throw new Error('Error al comprar tickets');
    return response.json();
  },

  validateQR: async (qrData) => {
    const response = await fetch(`${API_BASE_URL}/tickets/validate-qr`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(qrData)
    });
    if (!response.ok) throw new Error('Error al validar QR');
    return response.json();
  }
};

export const userService = {
  getById: async (userId) => {
    const response = await fetch(`${API_BASE_URL}/users/${userId}`);
    if (!response.ok) throw new Error('Error al cargar usuario');
    return response.json();
  }
};
