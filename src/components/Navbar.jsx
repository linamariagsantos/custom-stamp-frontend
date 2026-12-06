import React from 'react';

/**
 * Componente reutilizable de navegación superior para Custom Stamp (SGVCS).
 */
export function Navbar({ vistaActual, cambiarVista }) {
  return (
    <nav style={{ backgroundColor: '#1B365D', color: 'white', padding: '15px 30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <h2 style={{ margin: 0 }}>🧵 Custom Stamp <span style={{ fontSize: '14px', fontWeight: 'normal' }}>| SGVCS</span></h2>
      <div style={{ display: 'flex', gap: '15px' }}>
        <button 
          onClick={() => cambiarVista('cotizar')} 
          style={{ padding: '8px 16px', backgroundColor: vistaActual === 'cotizar' ? '#2ECC71' : 'transparent', color: 'white', border: '1px solid white', borderRadius: '5px', cursor: 'pointer' }}>
          Solicitar Cotización
        </button>
        <button 
          onClick={() => cambiarVista('pedidos')} 
          style={{ padding: '8px 16px', backgroundColor: vistaActual === 'pedidos' ? '#2ECC71' : 'transparent', color: 'white', border: '1px solid white', borderRadius: '5px', cursor: 'pointer' }}>
          Seguimiento de Pedidos (MySQL)
        </button>
      </div>
    </nav>
  );
}
