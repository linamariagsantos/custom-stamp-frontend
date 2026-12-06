import React, { useState, useEffect } from 'react';

/**
 * Componente que consulta y renderiza los pedidos persistidos en MySQL vía API REST.
 */
export function PedidosList() {
  const [pedidos, setPedidos] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    fetch('http://localhost:3000/api/pedidos')
      .then(res => res.json())
      .then(resultado => {
        if (resultado.ok) setPedidos(resultado.data);
        setCargando(false);
      })
      .catch(() => setCargando(false));
  }, []);

  return (
    <div style={{ maxWidth: '700px', margin: '20px auto', padding: '20px' }}>
      <h3 style={{ color: '#1B365D' }}>Trazabilidad de Pedidos Activos (Conectado a MySQL)</h3>
      {cargando ? <p>Cargando pedidos...</p> : (
        <table style={{ width: '100%', borderCollapse: 'collapse', backgroundColor: 'white', boxShadow: '0 2px 6px rgba(0,0,0,0.1)' }}>
          <thead>
            <tr style={{ backgroundColor: '#1B365D', color: 'white', textAlign: 'left' }}>
              <th style={{ padding: '12px' }}>ID Pedido</th>
              <th style={{ padding: '12px' }}>ID Usuario</th>
              <th style={{ padding: '12px' }}>Estado Actual</th>
              <th style={{ padding: '12px' }}>Costo Total</th>
            </tr>
          </thead>
          <tbody>
            {pedidos.map((p) => (
              <tr key={p.id_pedido} style={{ borderBottom: '1px solid #eee' }}>
                <td style={{ padding: '12px' }}>#{p.id_pedido}</td>
                <td style={{ padding: '12px' }}>{p.id_usuario}</td>
                <td style={{ padding: '12px' }}><span style={{ backgroundColor: '#3498DB', color: 'white', padding: '4px 10px', borderRadius: '12px', fontSize: '13px' }}>{p.estado_pedido}</span></td>
                <td style={{ padding: '12px', fontWeight: 'bold' }}>${p.costo_total}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
