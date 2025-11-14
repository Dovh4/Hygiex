import React from 'react';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import Catalogo from './pages/Catalogo';
import './App.css'; // Archivo CSS global si lo necesitas

const App: React.FC = () => {
  return (
    <div className="App d-flex flex-column min-vh-100">
      <Header />
      
      {/* 'flex-grow-1' hace que el contenido principal ocupe el espacio disponible */}
      <main className="flex-grow-1">
        <Catalogo />
      </main>
      
      <Footer />
    </div>
  );
};

export default App;