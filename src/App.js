import './App.css';
import NavBar from './components/NavBar';
import ItemListContainer from './components/ItemListContainer';

function App() {
  return (
    <div className="App">
      <NavBar />
      <ItemListContainer greeting="¡Bienvenidos a nuestro E-commerce! Encuentra los mejores productos aquí." />
    </div>
  );
}

export default App;
