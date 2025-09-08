# E-commerce Landing - Entrega 1

## Descripción
Primera entrega del proyecto de e-commerce desarrollado en React. Esta landing incluye los componentes base necesarios para la estructura de navegación y contenido principal.

## Componentes Desarrollados

### 1. NavBar (`/src/components/NavBar.js`)
- Barra de navegación principal
- Incluye logo de la tienda
- Enlaces de navegación (Inicio, Productos, Categorías, Contacto)
- Integra el widget del carrito de compras

### 2. CartWidget (`/src/components/CartWidget.js`)
- Widget del carrito de compras
- Muestra icono del carrito y contador de productos
- Se renderiza dentro del componente NavBar

### 3. ItemListContainer (`/src/components/ItemListContainer.js`)
- Contenedor principal que mostrará el catálogo de productos
- **Utiliza props** para recibir un mensaje de bienvenida personalizable
- Preparado para futuras implementaciones del catálogo

## Estructura del Proyecto
```
src/
├── components/
│   ├── NavBar.js
│   ├── CartWidget.js
│   └── ItemListContainer.js
├── App.js
├── App.css
└── index.js
```

## Características Implementadas

✅ **Organización de componentes**: Todos los componentes están organizados en la carpeta `/src/components/`

✅ **Renderizado correcto**: 
- NavBar e ItemListContainer se renderizan en App
- CartWidget se renderiza dentro de NavBar

✅ **Uso de Props**: ItemListContainer recibe un prop `greeting` con mensaje de bienvenida

✅ **Estilos responsivos**: CSS personalizado con diseño adaptable para móviles

✅ **Control de versiones**: Proyecto inicializado con Git y primer commit realizado

## Instalación y Ejecución

1. Clonar el repositorio
2. Navegar al directorio del proyecto:
   ```bash
   cd ecommerce-landing
   ```
3. Instalar dependencias:
   ```bash
   npm install
   ```
4. Iniciar el servidor de desarrollo:
   ```bash
   npm start
   ```
5. Abrir [http://localhost:3001](http://localhost:3001) en el navegador

## Próximas Entregas
- Implementación del catálogo de productos
- Sistema de categorías
- Funcionalidad del carrito de compras
- Integración con API de productos

## Tecnologías Utilizadas
- React 18
- CSS3 (sin dependencias externas de UI)
- Create React App
- Git para control de versiones

---
**Autor**: David  
**Curso**: CoderHouse - React JS  
**Entrega**: #1 - Landing y Componentes Base
