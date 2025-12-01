import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Series from './pages/Series';
import Mangas from './pages/Mangas';
import Noticias from './pages/Noticias';
import Profile from './pages/Profile'; 

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
        <Route element={<ProtectedRoute />}>
          <Route path="series" element={<Series />} />
          <Route path="mangas" element={<Mangas />} />
          <Route path="noticias" element={<Noticias />} />
          <Route path="perfil" element={<Profile />} />
        </Route>
        <Route path="*" element={<h1>Página não encontrada!</h1>} />
      
      </Route>
    </Routes>
  );
}

export default App;