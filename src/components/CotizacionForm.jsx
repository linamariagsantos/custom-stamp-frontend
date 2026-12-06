import React, { useState } from 'react';

/**
 * Componente de formulario controlado mediante useState y eventos onChange/onSubmit.
 */
export function CotizacionForm({ alCrearCotizacion }) {
  const [notas, setNotas] = useState('');
  const [mensaje, setMensaje] = useState('');

  const manejarEnvio = async (e) => {
    e.preventDefault();
    try {
      const respuesta = await fetch('http://localhost:3000/api/cotizaciones', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id_usuario: 1, notas_cliente: notas })
      });
      const data = await respuesta.json();
      if (data.ok) {
        setMensaje('✅ ' + data.mensaje);
        setNotas('');
        alCrearCotizacion();
      }
    } catch (error) {
      setMensaje('❌ Error conectando con la API backend.');
    }
  };

  return (
    <div style={{ backgroundColor: '#F8F9FA', padding: '25px', borderRadius: '8px', maxWidth: '550px', margin: '20px auto', boxShadow: '0 2px 6px rgba(0,0,0,0.1)' }}>
      <h3 style={{ color: '#1B365D', marginTop: 0 }}>Nueva Solicitud de Cotización</h3>
      <form onSubmit={manejarEnvio}>
        <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>Especificaciones del bordado (Prenda, tamaño, colores):</label>
        <textarea
          rows="4"
          required
          value={notas}
          onChange={(e) => setNotas(e.target.value)}
          placeholder="Ej. Camiseta Polo negra con logo empresarial bordado en pecho izquierdo (8x8 cm)..."
          style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #ccc', marginBottom: '15px', boxSizing: 'border-box' }}
        />
        <button type="submit" style={{ backgroundColor: '#2ECC71', color: 'white', border: 'none', padding: '12px 20px', borderRadius: '5px', fontWeight: 'bold', cursor: 'pointer', width: '100%' }}>
          Enviar Solicitud a API REST
        </button>
      </form>
      {mensaje && <p style={{ marginTop: '15px', fontWeight: 'bold', color: '#1E7E34' }}>{mensaje}</p>}
    </div>
  );
}
