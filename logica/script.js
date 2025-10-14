

const propiedades = [
  {
    titulo: "Depto en zona exclusiva",
    precio: 5000,
    fumar: false,
    mascotas: false,
    imagen: "assets/img/exclusivo.jpeg",
    tipo: "venta"
  },
  {
    titulo: "Depto en la montaña",
    precio: 1200,
    fumar: true,
    mascotas: true,
    imagen:"assets/img/montaña.jpeg",
    tipo: "venta"
  },
  {
    titulo: "Penthouse con terraza",
    precio: 4500,
    fumar: false,
    mascotas: true,
    imagen: "assets/img/conterraza.jpeg",
    tipo: "venta"
  },
  {
    titulo: "Depto en el centro",
    precio: 2000,
    fumar: false,
    mascotas: true,
    imagen: "assets/img/depacentro.jpeg",
    tipo: "alquiler"
  },
  {
    titulo: "Depto vista al mar",
    precio: 2500,
    fumar: true,
    mascotas: true,
    imagen: "assets/img/vistaalmar.jpeg",
    tipo: "alquiler"
  },
  {
    titulo: "Condominio moderno",
    precio: 2200,
    fumar: false,
    mascotas: false,
    imagen: "assets/img/moderno.jpeg",
    tipo: "alquiler"
  }
];
    
  const app = document.querySelector("#app");


app.innerHTML = `
  <header>
    <h1>Encuentra tu nueva propiedad</h1>
  </header>
  <div class="contenedor">
    <h2>Propiedades en venta</h2>
    <div class="grid" id="venta"></div>

    <h2>Propiedades en alquiler</h2>
    <div class="grid" id="alquiler"></div>
  </div>
`;
  
  
  
  for (let propiedad of propiedades) {
    let textoFumar;
    let textoMascotas;
  
  
    if (propiedad.fumar === true) {
      textoFumar = `<p class="permitido"> Permitido fumar</p>`;
    } else {
      textoFumar = `<p class="no-permitido"> No se permite fumar</p>`;
    }
  
    
    if (propiedad.mascotas === true) {
      textoMascotas = `<p class="permitido"> Mascotas permitidas</p>`;
    } else {
      textoMascotas = `<p class="no-permitido"> No se permiten mascotas</p>`;
    }
  
    
    let tarjeta = `
      <div class="card">
        <img src="${propiedad.imagen}" alt="${propiedad.titulo}">
        <h3>${propiedad.titulo}</h3>
        <p class="precio">$${propiedad.precio}</p>
        ${textoFumar}
        ${textoMascotas}
      </div>
    `;
  
    if (propiedad.tipo === "venta") {
        document.querySelector("#venta").innerHTML += tarjeta;
      } else {
        document.querySelector("#alquiler").innerHTML += tarjeta;
      }
  }
      

