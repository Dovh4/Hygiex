// src/components/layout/Header.tsx
import React from 'react';
// 1. Importamos Nav, Navbar, y Container
import { Navbar, Container, Nav } from 'react-bootstrap';
import styles from './Header.module.css'; 

const logoPath = '../../../public/images/logoBase.png'; 

const Header: React.FC = () => {
  return (
    <Navbar bg="light" expand="lg" className="shadow-sm" sticky="top">
      
      {/* 2. Quitamos "justify-content-center" del Container */}
      <Container>
        
        {/* 3. El Navbar.Brand ahora se alinea a la izquierda por defecto */}
        <Navbar.Brand href="#home">
          <img
            alt="HygieXpress Logo"
            src={logoPath}
            width="30"
            height="30"
            className="d-inline-block align-top me-2"
          />
          <span className={styles.hygieText}>Hygie</span>
          <span className={styles.xpressText}>Xpress</span>
        </Navbar.Brand>
        
        {/* 4. Estos componentes manejan el menú responsive */}
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse 
          id="basic-navbar-nav" 
          // 5. 'justify-content-end' alinea los items del menú a la DERECHA
          className="justify-content-end"
        >
          <Nav>
            {/* AQUÍ ES DONDE PONDRÁS TUS FILTROS EN EL FUTURO
              Ejemplo:
              <NavDropdown title="Filtrar por Categoría" id="basic-nav-dropdown">
                <NavDropdown.Item href="#action/1">Papel Higiénico</NavDropdown.Item>
                <NavDropdown.Item href="#action/2">Desinfección</NavDropdown.Item>
              </NavDropdown>
            */}
          </Nav>
        </Navbar.Collapse>
        
      </Container>
    </Navbar>
  );
};

export default Header;