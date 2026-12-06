import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { CotizacionForm } from './components/CotizacionForm';
import { PedidosList } from './components/PedidosList';

export default function App() {
  const [vista, setVista] = useState('cotizar');
  const [contador, setContador] = useState(0);

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', minHeight: '100vh', backgroundColor: '#EEF2F5' }}>
      <Navbar vistaActual={vista} cambiarVista={setVista} />
      <main style={{ padding: '20px' }}>
        {vista === 'cotizar' ? (
          <CotizacionForm alCrearCotizacion={() => setContador(contador + 1)} />
        ) : (
          <PedidosList />
        )}
      </main>
    </div>
  );
}
