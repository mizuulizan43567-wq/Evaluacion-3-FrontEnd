# Registro de Prompts - Sumativa 3

Para el desarrollo de esta Single Page Application (SPA) de gestión de inventario para un almacén, se utilizó el siguiente prompt maestro estructurado para guiar a la Inteligencia Artificial en la generación del código seguro, limpio y bajo los estándares solicitados por INACAP.

## Prompt Maestro Utilizado

> **Actúa como** un desarrollador Front-End experto en React y seguridad en desarrollo web.
>
> **Contexto:** Necesito construir una Single Page Application (SPA) para gestionar el inventario de un "Almacén Central" (sistema de bodega). La aplicación debe permitir realizar operaciones CRUD completas sobre una entidad llamada "Producto".
>
> **Atributos de la Entidad Producto:**
> - id (Único, autogenerado con crypto.randomUUID() o similar)
> - nombre (Texto)
> - categoria (Abarrotes, Lácteos, Bebidas, Limpieza)
> - precio (Número entero positivo)
> - stock (Número entero no negativo)
>
> **Requerimientos Técnicos Obligatorios:**
> 1. **Componentes y Estado (Criterio 3.1.1):** Utiliza hooks funcionales (`useState`, `useEffect`). Estructura la app de forma limpia dividiendo responsabilidades (Formulario para Crear/Editar, Tabla/Contenedor para Listar/Buscar/Eliminar, y un Navbar).
> 2. **Seguridad y Validaciones (Criterio 3.1.2):** Aplica buenas prácticas de desarrollo seguro. El formulario debe validar que no existan campos vacíos, sanitizar el texto eliminando espacios innecesarios con `.trim()`, y bloquear precios menores o iguales a 0 o stocks negativos. Muestra alertas o feedback visual al usuario.
> 3. **Persistencia Local (Criterio 3.1.3):** Sincroniza el estado de los productos con `Local Storage` automáticamente mediante `useEffect` cada vez que el inventario sufra una modificación (Crear, Editar o Borrar).
> 4. **Consumo de API (Criterio 3.1.4):** Implementa una carga inicial de datos simulando el consumo de una API externa (como `fetch` a JSONPlaceholder). Si el `Local Storage` está vacío, debe traer un par de registros de la API, transformarlos a nuestra entidad de producto y guardarlos localmente. Incluye manejo de errores con `try/catch` y un estado de carga (`loading spinner`).
> 5. **Diseño UX/UI y Buscador:** Utiliza **Bootstrap 5** para que la interfaz sea Mobile First y completamente responsive. Aplica una paleta de colores personalizada con énfasis en tonos **magenta** y **amarillo** (estilo institucional). Agrega una barra de búsqueda para filtrar los productos por nombre o categoría en tiempo real.
>
> **Resultado esperado:** Entrégame el código limpio en componentes integrados, listo para producción y explicando brevemente cómo se cumplen los principios de seguridad y persistencia solicitados.

---

## 💡 Justificación de Mejoras Sugeridas por la IA

El uso de este prompt asistido por IA permitió elevar la calidad del código entregado en los siguientes puntos:
1. **Manejo del Ciclo de Vida:** La IA estructuró correctamente dos `useEffect` separados: uno de carga única con arreglo de dependencias vacío `[]` para la API, y otro que escucha activamente al estado `[productos]` para actualizar el Local Storage de forma reactiva, evitando bucles infinitos.
2. **Defensa ante Datos Corruptos:** Al separar la lógica de "Crear" y "Editar" mediante el estado `productoEditar`, se garantizó que no se dupliquen IDs idénticos en la base de datos local al actualizar un producto.
3. **Robustez de la UI:** La inclusión de estados de `error` y `loading` previene que el usuario interactúe con una pantalla rota si la petición fetch inicial falla.