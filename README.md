## Iteración 1: Estructura CRUD base, API y UX con Bootstrap 5
- **Prompt enviado:** "Actúa como un experto en React y genera el código para un almacén donde se puedan agregar, actualizar, borrar y buscar productos usando Bootstrap 5, colores magenta/amarillo, persistencia en Local Storage y consumo de datos simulados desde una API."
- **Mejoras aplicadas por la IA:**
  1. **Seguridad (Criterio 3.1.2):** Implementó validaciones para evitar que se guarden strings vacíos o números negativos en `precio` y `stock`.
  2. **Persistencia (Criterio 3.1.3):** Creó un sincronizador automático mediante `useEffect` con `localStorage`.
  3. **UX (Criterio 3.1.4):** Añadió estados de `loading` (pantalla de carga) y `error` (try/catch) al simular la API de fetch.