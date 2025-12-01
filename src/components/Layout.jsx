import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';

const layoutStyle = {
  display: 'flex',
  flexDirection: 'column',
  minHeight: '100vh',
};

const mainStyle = {
  flexGrow: 1,
};

const Layout = () => {
  return (
    <div style={layoutStyle}>
      <Navbar />
      <main style={mainStyle}>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default Layout;