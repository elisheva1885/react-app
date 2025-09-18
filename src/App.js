import logo from './logo.svg';
import './App.css';
import Home from './component/Home';
import { PrimeReactProvider } from 'primereact/api';
import World from './component/World';
import Sport from './component/Sport';
import Economy from './component/Economy';
import Culture from './component/Culture';

import { Route, Routes } from "react-router-dom";



function App() {
  return (
    <PrimeReactProvider>
      
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/World" element={<World />} />
        <Route path="/Sports" element={<Sport/>} />
        <Route path="/Economy" element={<Economy/>} />
        <Route path="/Culture" element={<Culture/>} />
      </Routes>
    <Home/>
</PrimeReactProvider>
  );
}

export default App;
