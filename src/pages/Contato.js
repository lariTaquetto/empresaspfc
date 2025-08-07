import Footer from "../componentes/Footer";
import Navbar from "../componentes/Navbar";
import './style.css';

const Contato = () => {
  return (
    <div className="page-contato-socio">
      <Navbar />
      <div className="contato-container">
        <h1 className="contato-title">Contato</h1>
        <p className="contato-description">
          Estamos aqui para ajudar! Entre em contato conosco para tirar dúvidas ou obter mais informações sobre o programa Sócio Torcedor.
        </p>

        <form className="contato-form">
          <label htmlFor="nome" className="contato-label">Nome completo</label>
          <input type="text" id="nome" name="nome" placeholder="Seu nome" required className="contato-input" />

          <label htmlFor="email" className="contato-label">E-mail</label>
          <input type="email" id="email" name="email" placeholder="seuemail@email.com" required className="contato-input" />

          <label htmlFor="mensagem" className="contato-label">Mensagem</label>
          <textarea id="mensagem" name="mensagem" placeholder="Escreva sua mensagem aqui" rows="5" required className="contato-textarea"></textarea>

          <button className="btn-enviar" onClick ={function ExibirMensagem(){ alert("Mensagem enviada com sucesso!")} }>Enviar </button>
 
        </form>
      </div>
      <Footer />
    </div>
  );
};

export default Contato;