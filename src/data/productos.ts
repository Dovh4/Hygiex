// src/data/productos.ts

// 1. Interfaz actualizada
export interface Producto {
  id: number;
  nombre: string;
  marca: string;
  category: string;
  precio: number; // Precio SIN IVA
  image: string; 
  
  // --- CAMPOS NUEVOS ---
  minQuantity?: number; // Opcional: Cantidad mínima
  unitName?: string;    // Opcional: Nombre de la unidad (ej: "rollos", "cajas")

  // --- FUTURO (FASE 2) ---
  /*
  slug?: string;
  descripcion?: string;
  */
}

export const productos: Producto[] = [
    {
        id: 1,
        nombre: "Confort Doble Hoja 4x30m",
        marca: "Confort",
        precio: 1120,
        category: "Papel Higienico",
        image: '/images/ConfortDobleHoja4x30.png',
        // --- DATOS NUEVOS ---
        minQuantity: 50,
        unitName: "paquetes"
    },
    {
        id: 2,
        nombre: "Bolsa de Basura Vital Clean 50x70 Rollo 10u",
        marca: "Vital Clean",
        precio: 280,
        category: "Hogar",
        image: '/images/BolsaBasuar-VitalClean-50x70.jpg',
        // --- DATOS NUEVOS ---
        minQuantity: 120,
        unitName: "rollos"
    },
    {
        id: 3,
        nombre: "Bolsa de Basura vital Clean 70x90 Rollo 10u",
        marca: "Vital Clean",
        precio: 565,
        category: "Desinfeccion",
        image: '/images/BolsaBasura-VitalClean-70x90.jpeg',
        // --- DATOS NUEVOS ---
        minQuantity: 100,
        unitName: "rollos"
    },
    {
        id: 4,
        nombre: "Bolsa de Basura vital Clean 80x110 Rollo 10u",
        marca: "Vital Clean",
        precio: 980,
        category: "Desinfeccion",
        image: '/images/BolsaBasura-VitalClean-80x110.jpeg',
        // --- DATOS NUEVOS ---
        minQuantity: 80,
        unitName: "rollos"
    },
    {
        id: 5,
        nombre: "Bolsa de Basura vital Clean 90x120 Rollo 10u",
        marca: "Vital Clean",
        precio: 1560,
        category: "Desinfeccion",
        image: '/images/BolsaBasuar-VitalClean-50x70.jpg',
        // --- DATOS NUEVOS ---
        minQuantity: 60,
        unitName: "rollos"
    },
    {
        id: 6,
        nombre: "Bolsa de Basura Industrial 110x120 60 micrones 10u",
        marca: "Vital Clean",
        precio: 2790,
        category: "Desinfeccion",
        image: '/images/BolsaBasura-Industrial.jpg',
        // --- DATOS NUEVOS ---
        minQuantity: 50,
        unitName: "paquetes"
    },
    {
        id: 7,
        nombre: "Bolsa de Basura Industrial 140x160 60 micrones 10u",
        marca: "Vital Clean",
        precio: 4990,
        category: "Desinfeccion",
        image: '/images/BolsaBasura-Industrial.jpg',
        // --- DATOS NUEVOS ---
        minQuantity: 40,
        unitName: "paquetes"
    },
    {
        id: 8,
        nombre: "Paño Amarillo Multiuso",
        marca: "Vital Clean",
        precio: 98,
        category: "Desinfeccion",
        image: '/images/BolsaBasura-Industrial.jpg',
        // --- DATOS NUEVOS ---
        minQuantity: 200,
        unitName: "unidades"
    },
];