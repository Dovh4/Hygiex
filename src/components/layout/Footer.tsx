// src/components/layout/Footer.tsx
import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { CONTACT_INFO, OTHER_INFO } from '../../data/contactInfo';

const Footer: React.FC = () => {
  return (
    // bg-dark:       Fondo oscuro
    // text-white:    Texto blanco
    // mt-5:          Margen superior
    // p-4:           Relleno (padding)
    <footer className="bg-dark text-white mt-5 p-4">
      
      {/* Container: Centra y limita el ancho del contenido */}
      <Container>
        
        {/* Row: Contenedor para las columnas (grid) */}
        <Row>
          
          {CONTACT_INFO.map((person) => (
            
            <Col 
              key={person.id}
              
              // md={6}: En pantallas medianas (tablets), ocupa 6 de 12 columnas (50%)
              md={6} 
              
              // lg={4}: En pantallas grandes (desktop), ocupa 4 de 12 columnas (33%)
              lg={4} 
              
              // mb-3: Margen inferior
              className="mb-3"
            >
              <h5>{person.nombre}</h5>
              
              {/* list-unstyled: Quita los bullets de la lista */}
              <ul className="list-unstyled">
                <li>
                  <a 
                    href={`tel:${person.telefonoHref}`} 
                    // text-decoration-none: Quita el subrayado del enlace
                    className="text-white text-decoration-none"
                  >
                    +56 {person.telefonoDisplay}
                  </a>
                </li>
                <li>
                  <a 
                    href={`mailto:${person.email}`} 
                    className="text-white text-decoration-none"
                  >
                    {person.email}
                  </a>
                </li>
              </ul>
            </Col>
          ))}
          
          <Col lg={4} className="mb-3">
            {/* text-muted: Texto con color gris suave */}
            <p className="text-muted">
              {OTHER_INFO.dispatchNote}
            </p>
          </Col>
        </Row>
        
        {/* hr: Línea horizontal divisoria */}
        <hr />
        
        {/* text-center: Texto centrado
            small:       Texto pequeño */}
        <p className="text-center text-muted small">
          HygieXpress {new Date().getFullYear()}
        </p>
      </Container>
    </footer>
  );
};

export default Footer;