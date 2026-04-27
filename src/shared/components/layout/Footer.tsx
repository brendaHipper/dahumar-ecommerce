import './Footer.css';
import BrandImg from '../../../assets/img-dahumar.png'
import InstagramImg from '../../../assets/instagram-flaticon.png'
import FacebookImg from '../../../assets/facebook-flaticon.png'

export const Footer = () => {
    return (
        <footer className="main-footer">
            <hr className="footer-divider" />

            <div className="main-footer__content">

                 <div className="footer-nav">
                    <h3>Navegación</h3>
                    <a href="#">Inicio</a>
                    <a href="#">Catalogo</a>
                    <a href="#">Novedades</a>
                </div>

                <div className="footer-social">
                    <h3>Seguinos en Redes Sociales</h3>
                    <p><img src={InstagramImg} className="footer-social__img" alt="Instagram Dahumar" /><a href="https://www.instagram.com/dahumartabaqueria/" target="_blank"> Instagram Dahumar</a></p>
                    <p><img src={FacebookImg} className="footer-social__img" alt="Facebook Dahumar" /><a href="https://www.facebook.com/DahumarTabaqueria" target="_blank"> Facebook Dahumar</a></p>
                </div>

                <div className="footer-contact">
                    <h3>Contáctanos</h3>
                    <p>📞 +54 3794 - 000000</p>
                    <p>📧 empresa@gmail.com</p>
                    <p>📍 Ctes - Argentina</p>
                </div>

                <figure className="footer-logo">
                    <img src={BrandImg} className="footer-logo__img" alt="Dahumar Tabaquería" />
                </figure>
            </div>

            <hr className="footer-divider" />

            <div className="footer-bottom">
                <p>&copy; 2026 Dahumar Tabaquería - Todos los derechos Reservados.</p>
                <div className="footer-bottom__credits">
                    <p>Creado por</p>
                    <a href="#" target="_blank">Brenda🙋🏻‍♀️</a>
                </div>
            </div>
        </footer>
    )
}