// src/pages/Catalogo.tsx
import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import ProductCard from '../components/features/ProductCard';
import { productos } from '../data/productos'; // Importa la lista de productos

const Catalogo: React.FC = () => {
  return (
    <Container className="my-5">
      <h1 className="text-center mb-4">Nuestro Catálogo de Productos</h1>
      <Row xs={1} md={2} lg={3} className="g-4">
        {productos.map(p => (
          // Define el tamaño en diferentes dispositivos
          <Col key={p.id}>
            <ProductCard producto={p} />
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default Catalogo;