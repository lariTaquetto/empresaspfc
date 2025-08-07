
import Banner from '../componentes/Banner';
import Footer from '../componentes/Footer';
import Navbar from '../componentes/Navbar';
import './style.css';


const Home = () => {
  return (
    <div className="page-home-socio">
      <Navbar />
      <header className="home-header">
        <h1 className="home-title">Bem-vinda ao Sócio Torcedor</h1>
      <Banner />
      </header>
      <Footer />
    </div>
  );
};

export default Home;