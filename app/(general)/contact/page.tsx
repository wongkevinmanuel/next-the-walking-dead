'use client';

import { useState } from 'react';

export default function ContactPage() {

  const [form, setForm] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [status, setStatus] = useState('');

  const handleChange = (e: any) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    try {
      
      setStatus('Mensaje enviado... sobreviviendo 🧟‍♂️');
      setForm({ name: '', email: '', message: '' });

    } catch (error) {
      setStatus('Error... los walkers interceptaron el mensaje 💀');
    }
  };

  return (
    <div className="contact-container">

      <h1 className="title">📡 Contacto del Campamento</h1>
      <p className="subtitle">
        Si sigues con vida… envía tu mensaje.
      </p>

      <form className="form" onSubmit={handleSubmit}>

        <input
          type="text"
          name="name"
          placeholder="Tu nombre"
          value={form.name}
          onChange={handleChange}
          className="input"
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Tu email"
          value={form.email}
          onChange={handleChange}
          className="input"
          required
        />

        <textarea
          name="message"
          placeholder="Escribe tu mensaje..."
          value={form.message}
          onChange={handleChange}
          className="textarea"
          required
        />

        <button type="submit" className="button">
          Enviar señal
        </button>

      </form>

      {status && <p className="status">{status}</p>}

    </div>
  );
}
