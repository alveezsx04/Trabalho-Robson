import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import Login from './pages/login.jsx';
import Cadastro from './pages/cadastro.jsx';
import Admin from './pages/admin.jsx';
import Inicio from './pages/inicio.jsx';

const RotaProtegida = ({ children }) => {
  const token = localStorage.getItem('token');
  const role = localStorage.getItem('role');


  if (!token) {
    return <Navigate to="/" />;
  }

  if (role !== 'admin') {
    return <Navigate to="/" />;
  }

  return children;
};

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        
        <Route path="/cadastro" element={<Cadastro />} />


        <Route path="/inicio" element={<Inicio />} />

        <Route 
          path="/admin" 
          element={
            <RotaProtegida>
              <Admin />
            </RotaProtegida>
          } 
        />

      </Routes>
    </BrowserRouter>
  );
}