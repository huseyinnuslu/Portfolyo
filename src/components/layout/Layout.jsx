// src/components/layout/Layout.jsx
import Navbar from './Navbar'; // Başındaki // işaretini kaldırdık
import Footer from './Footer';

const Layout = ({ children }) => {
  return (
    <div className="layout-wrapper">
      <Navbar />  {/* Test kutusunu sildik, Navbar'ı geri koyduk */}
      <main className="main-content">
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default Layout;