// Define la estructura de una persona
export interface ContactPerson {
  id: number;
  nombre: string;
  telefonoDisplay: string; // El texto que se muestra (con espacios)
  telefonoHref: string;    // El número limpio para el enlace 'tel:'
  email: string;
}

// Exporta un arreglo con la información
export const CONTACT_INFO: ContactPerson[] = [
  {
    id: 1,
    nombre: "Lizandro Venegas S.",
    telefonoDisplay: "9 7964 3203",
    telefonoHref: "+56979643203",
    email: "lizandro@hygiexpress.cl"
  },
  {
    id: 2,
    nombre: "Nicolás Monsalve A.",
    telefonoDisplay: "9 5092 6908",
    telefonoHref: "+56950926908",
    email: "nicolas@hygiexpress.cl"
  }
];

// También puedes poner la otra info aquí
export const OTHER_INFO = {
  dispatchNote: "El valor de despacho depende de la comuna."
};