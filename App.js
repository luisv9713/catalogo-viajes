import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [packages, setPackages] = useState([]);
  const [selectedPackage, setSelectedPackage] = useState(null);

  // Petición HTTP al servidor Node.js al cargar la app
  useEffect(() => {
    fetch('http://localhost:3001/api/packages')
      .then(response => response.json())
      .then(data => setPackages(data))
      .catch(error => console.error("Error obteniendo los paquetes: ", error));
  }, []);

  return (
    <div className="App">
      <header className="header">
        <h1>Agencia de Viajes: Fun Travel</h1>
      </header>
      <main className="catalog">
        {packages.map(pkg => (
          <div key={pkg.id} className="card">
            <h2>{pkg.title}</h2>
            <p className="price">Precio: <strong>{pkg.price}</strong></p>
            <button onClick={() => setSelectedPackage(pkg)}>Ver detalles</button>
          </div>
        ))}
      </main>
      {selectedPackage && (
        <div className="modal-overlay" onClick={() => setSelectedPackage(null)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <h2>{selectedPackage.title}</h2>
            <p className="duration"><strong>Duración:</strong> {selectedPackage.duration}</p>
            <p className="desc">{selectedPackage.description}</p>
            <button className="close-btn" onClick={() => setSelectedPackage(null)}>Cerrar</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
