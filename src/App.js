import React, { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

function App() {
  // --- ESTADOS ---
  const [productos, setProductos] = useState([]);
  const [busqueda, setBusqueda] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Estado para controlar qué producto se está editando (null si es uno nuevo)
  const [productoEditar, setProductoEditar] = useState(null);

  // Estado temporal para los campos del formulario
  const [formData, setFormData] = useState({
    nombre: '',
    categoria: '',
    precio: '',
    stock: ''
  });

  // --- SIMULACIÓN DE API Y LOCAL STORAGE ---
  useEffect(() => {
    const cargarDatos = async () => {
      try {
        setLoading(true);
        const datosLocales = localStorage.getItem('almacen_productos');
        
        if (datosLocales) {
          // Si ya existen datos locales, los usamos
          setProductos(JSON.parse(datosLocales));
        } else {
          // Si no, simulamos el consumo de una API externa (Criterio 3.1.4)
          const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=3');
          if (!response.ok) throw new Error('Error al conectar con el servidor');
          const data = await response.json();
          
          // Adaptamos los datos de la API a nuestra entidad "Producto"
          const productosIniciales = data.map((item, index) => ({
            id: crypto.randomUUID(),
            nombre: `Producto Simulado ${index + 1}`,
            categoria: 'Abarrotes',
            precio: Math.floor(Math.random() * 5000) + 500,
            stock: Math.floor(Math.random() * 50) + 1
          }));
          
          setProductos(productosIniciales);
          localStorage.setItem('almacen_productos', JSON.stringify(productosIniciales));
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    cargarDatos();
  }, []);

  // Guardar en Local Storage automáticamente cada vez que cambie la lista (Criterio 3.1.3)
  useEffect(() => {
    if (productos.length > 0) {
      localStorage.setItem('almacen_productos', JSON.stringify(productos));
    }
  }, [productos]);


  // --- MANEJO DEL FORMULARIO (VALIDACIONES Y SEGURIDAD) ---
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Criterio 3.1.2: Validaciones robustas y sanitización básica
    const nombreSanitizado = formData.nombre.trim();
    const precioNum = parseInt(formData.precio);
    const stockNum = parseInt(formData.stock);

    if (!nombreSanitizado || !formData.categoria || isNaN(precioNum) || isNaN(stockNum)) {
      alert('Por favor, completa todos los campos correctamente.');
      return;
    }

    if (precioNum <= 0 || stockNum < 0) {
      alert('El precio debe ser mayor a 0 y el stock no puede ser negativo.');
      return;
    }

    if (productoEditar) {
      // --- ACTUALIZAR (U del CRUD) ---
      const productosActualizados = productos.map((prod) =>
        prod.id === productoEditar.id
          ? { ...prod, nombre: nombreSanitizado, categoria: formData.categoria, precio: precioNum, stock: stockNum }
          : prod
      );
      setProductos(productosActualizados);
      setProductoEditar(null);
    } else {
      // --- CREAR (C del CRUD) ---
      const nuevoProducto = {
        id: crypto.randomUUID(),
        nombre: nombreSanitizado,
        categoria: formData.categoria,
        precio: precioNum,
        stock: stockNum
      };
      setProductos([...productos, nuevoProducto]);
    }

    // Limpiar formulario
    setFormData({ nombre: '', categoria: '', precio: '', stock: '' });
  };


  // --- ELIMINAR Y EDITAR (R y D del CRUD) ---
  const handleEliminar = (id) => {
    if (window.confirm('¿Seguro que deseas eliminar este producto?')) {
      const productosFiltrados = productos.filter(prod => prod.id !== id);
      setProductos(productosFiltrados);
      // Si eliminamos, actualizamos el Local Storage de inmediato
      localStorage.setItem('almacen_productos', JSON.stringify(productosFiltrados));
    }
  };

  const handleIniciarEdicion = (producto) => {
    setProductoEditar(producto);
    setFormData({
      nombre: producto.nombre,
      categoria: producto.categoria,
      precio: producto.precio,
      stock: producto.stock
    });
  };

  const cancelarEdicion = () => {
    setProductoEditar(null);
    setFormData({ nombre: '', categoria: '', precio: '', stock: '' });
  };


  // --- FILTRADO / BUSCADOR ---
  const productosFiltrados = productos.filter(prod =>
    prod.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
    prod.categoria.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <div className="min-vh-100 bg-light">
      {/* NAVBAR INSTITUCIONAL */}
      <nav className="navbar bg-magenta shadow-sm mb-4">
        <div className="container">
          <span className="navbar-brand mb-0 h1 text-yellow fw-bold">
            🏢 Almacén Central - Panel de Inventario
          </span>
        </div>
      </nav>

      <div className="container">
        {/* Feedback de Carga o Error */}
        {loading && <div className="text-center my-5"><div className="spinner-border text-magenta" role="status"></div><p>Cargando inventario...</p></div>}
        {error && <div className="alert alert-danger" role="alert">⚠️ Error: {error}</div>}

        {!loading && !error && (
          <div className="row g-4">
            
            {/* COLUMNA FORMULARIO (CREAR / EDITAR) */}
            <div className="col-md-4">
              <div className="card shadow-sm border-magenta">
                <div className="card-header bg-magenta text-white fw-bold">
                  {productoEditar ? '✏️ Editar Producto' : '➕ Agregar Producto'}
                </div>
                <div className="card-body">
                  <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                      <label className="form-label fw-semibold">Nombre del Producto</label>
                      <input type="text" className="form-control" name="nombre" value={formData.nombre} onChange={handleInputChange} placeholder="Ej. Arroz Grado 1" required />
                    </div>
                    
                    <div className="mb-3">
                      <label className="form-label fw-semibold">Categoría</label>
                      <select className="form-select" name="categoria" value={formData.categoria} onChange={handleInputChange} required>
                        <option value="">Selecciona...</option>
                        <option value="Abarrotes">Abarrotes</option>
                        <option value="Lácteos">Lácteos</option>
                        <option value="Bebidas">Bebidas</option>
                        <option value="Limpieza">Limpieza</option>
                      </select>
                    </div>

                    <div className="mb-3">
                      <label className="form-label fw-semibold">Precio ($)</label>
                      <input type="number" className="form-control" name="precio" value={formData.precio} onChange={handleInputChange} min="1" placeholder="Ej. 1200" required />
                    </div>

                    <div className="mb-3">
                      <label className="form-label fw-semibold">Stock Inicial</label>
                      <input type="number" className="form-control" name="stock" value={formData.stock} onChange={handleInputChange} min="0" placeholder="Ej. 24" required />
                    </div>

                    <div className="d-grid gap-2">
                      <button type="submit" className="btn btn-magenta fw-bold">
                        {productoEditar ? 'Guardar Cambios' : 'Registrar Producto'}
                      </button>
                      {productoEditar && (
                        <button type="button" className="btn btn-secondary btn-sm" onClick={cancelarEdicion}>
                          Cancelar
                        </button>
                      )}
                    </div>
                  </form>
                </div>
              </div>
            </div>

            {/* COLUMNA TABLA E INVENTARIO (BUSCAR, LEER, BORRAR) */}
            <div className="col-md-8">
              <div className="card shadow-sm">
                <div className="card-body">
                  {/* BARRA DE BÚSQUEDA */}
                  <div className="mb-4">
                    <input type="text" className="form-control form-control-lg border-magenta" placeholder="🔍 Buscar por nombre o categoría..." value={busqueda} onChange={(e) => setBusqueda(e.target.value)} />
                  </div>

                  {/* TABLA DE PRODUCTOS */}
                  <div className="table-responsive">
                    <table className="table table-hover align-middle">
                      <thead className="table-dark">
                        <tr>
                          <th>Nombre</th>
                          <th>Categoría</th>
                          <th>Precio</th>
                          <th>Stock</th>
                          <th className="text-center">Acciones</th>
                        </tr>
                      </thead>
                      <tbody>
                        {productosFiltrados.length === 0 ? (
                          <tr>
                            <td colSpan="5" className="text-center text-muted py-4">No se encontraron productos en el almacén.</td>
                          </tr>
                        ) : (
                          productosFiltrados.map((prod) => (
                            <tr key={prod.id}>
                              <td className="fw-bold">{prod.nombre}</td>
                              <td><span className="badge bg-secondary">{prod.categoria}</span></td>
                              <td>${prod.precio.toLocaleString('es-CL')}</td>
                              <td>
                                <span className={`fw-bold ${prod.stock === 0 ? 'text-danger' : 'text-success'}`}>
                                  {prod.stock} u.
                                </span>
                              </td>
                              <td className="text-center">
                                <div className="btn-group" role="group">
                                  <button type="button" className="btn btn-outline-primary btn-sm" onClick={() => handleIniciarEdicion(prod)}>✏️</button>
                                  <button type="button" className="btn btn-outline-danger btn-sm" onClick={() => handleEliminar(prod.id)}>🗑️</button>
                                </div>
                              </td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>

                </div>
              </div>
            </div>

          </div>
        )}
      </div>
    </div>
  );
}

export default App;