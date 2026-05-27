import './App.css';
import { Routes, Route } from 'react-router-dom';
import Layout from './componentes/layout/layout.jsx';
import ItemListContainer from './componentes/productos/ItemListContainer/ItemListContainer.jsx';
import { Contador } from './componentes/productos/contador/contador.jsx';
import FormularioContainer from './componentes/FormularioProducto/FormularioContainer.jsx';
import Productos from './productos.jsx';

function App() {
  return (

    <Routes>{/*envuelve a las demás para mostrar Header y Footer siempre */}
      <Route element={<Layout />}>
        <Route path="/" element={
          <>
            <h1>Página de Inicio</h1>

            <ItemListContainer mensaje={"Productos destacados"} />
          </>
        }/>
        <Route path="/productos" element={<ItemListContainer
          mensaje={"Todos los productos"} />} />
      </Route>
    </Routes>);

}

export default App;
