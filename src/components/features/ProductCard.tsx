// src/components/features/ProductCard.tsx
import React from 'react';
import { Card } from 'react-bootstrap';
import type { Producto } from '../../data/productos';
import styles from './ProductCard.module.css'; 

interface ProductCardProps {
    producto: Producto;
}

const ProductCard: React.FC<ProductCardProps> = ({ producto }) => {
 
  const fallbackImage = "/images/product-placeholder.jpg";

  // --- PRECIO Y CÁLCULO DE IVA ---

  // 1. Función para calcular el IVA (19% en Chile)
  // La puedes usar si prefieres mostrar el precio final
  const calcularPrecioConIVA = (precioSinIVA: number): number => {
    return precioSinIVA * 1.19;
  };

  // 2. Formateamos el precio BASE (sin IVA) para mostrarlo
  const precioFormateado = producto.precio.toLocaleString('es-ES');
  
  // --- Opcional: Si quieres mostrar el precio CON IVA ---
  /*
  const precioConIVA = calcularPrecioConIVA(producto.precio);
  const precioConIVAFormateado = precioConIVA.toLocaleString('es-ES', { maximumFractionDigits: 0 });
  */

  // --- FUTURO (FASE 2) ---
  /*
  const productDetailUrl = `/producto/${producto.id}/${producto.slug}`;
  */

  return (
    <Card className="h-100 shadow-sm">
      
      {/* --- CÓDIGO ACTIVO (FASE 1) --- */}
      <Card.Img 
        variant="top" 
        src={producto.image || fallbackImage}
        alt={producto.nombre}
        onError={(e) => {
          const img = e.target as HTMLImageElement;
          img.src = fallbackImage;
        }}
        className={styles.cardImage} 
      />
      
      {/* --- FUTURO (FASE 2) --- */}
      {/* ... (código de enlace comentado) ... */}

      <Card.Body className="d-flex flex-column">
        
        {/* --- CÓDIGO ACTIVO (FASE 1) --- */}
        <Card.Title>
          {producto.nombre}
        </Card.Title>

        {/* --- FUTURO (FASE 2) --- */}
        {/* ... (código de enlace comentado) ... */}
        
        <Card.Text className="text-muted">
          {producto.marca}
        </Card.Text>

        {/* --- SECCIÓN DE PRECIO MODIFICADA --- */}
        <div className="mt-auto pt-3"> 
          
          {/* 1. Muestra la cantidad mínima (SI EXISTE) */}
          {producto.minQuantity && producto.unitName && (
            // 'text-muted' y un estilo de fuente más pequeño
            <div className="text-muted" style={{ fontSize: '0.9rem' }}>
              Desde {producto.minQuantity} {producto.unitName}:
            </div>
          )}

          {/* 2. Muestra el precio y el "+ IVA" */}
          {/* 'd-flex' y 'align-items-baseline' alinean el precio y el "+ IVA" */}
          <div className="d-flex align-items-baseline justify-content-center">
            <span className="h5 text-primary mb-0">
              ${precioFormateado}
            </span>
            {/* 'ms-1' añade un margen izquierdo. El estilo lo hace más pequeño. */}
            <span className="text-muted ms-1" style={{ fontSize: '0.8rem' }}>
              + IVA
            </span>
          </div>

          {/* --- Alternativa: Mostrar precio CON IVA --- */}
          {/* Descomenta este bloque y comenta el de arriba si prefieres mostrar el precio final */}
          {/*
          <div className="h5 text-primary">
            ${precioConIVAFormateado}
            <span className="text-muted ms-1" style={{ fontSize: '0.8rem' }}>
              IVA Incl.
            </span>
          </div>
          */}

        </div>
      </Card.Body>
    </Card>
  );
};

export default ProductCard;