import Footer from "../componentes/Footer";
import Navbar from "../componentes/Navbar";
import './style.css';

const Servicos = () => {
  return (
    <div className="page-socio">
      <Navbar />
      <h1 className="titulo-servicos">Serviços</h1>

      <div className="servico-card">
        <h2>Tricolor Morumbis</h2>
        <p>Para você que tem o MorumBIS como sua segunda casa, descontos e vantagens exclusivas na compra de ingressos.</p>
      </div>

      <div className="servico-card">
        <h2>Tricolor Brasileiro</h2>
        <p>Vocês pediram e nós escutamos. Planos mais baratos e exclusivos para quem é de fora de São Paulo.</p>
      </div>
      <Footer />
    </div>
  );
};

export default Servicos;