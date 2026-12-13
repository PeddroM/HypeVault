import { Link } from "react-router-dom";
import "../styles/home.css";
import homeImg from "../assets/img/home.jpeg"

export const Home = () => {

  return (
    <section className="home-hero py-5">
      <div className="container py-lg-3">
        <div className="row align-items-center g-4 g-lg-5">
         
          <div className="col-12 col-lg-6">
            <h1 className="home-title mb-3">
              Encuentra el drop
              <br />
              que te faltaba.
            </h1>

            <p className="home-subtitle mb-4">
              Compra y vende ropa streetwear, zapatillas y accesorios de segunda
              mano y coleccionables.
            </p>

            <Link to="/galeria" className="btn home-cta-btn">
              Explorar publicaciones
            </Link>
          </div>

         
          <div className="col-12 col-lg-6">
            <div className="home-media-box">
              <img
                src={homeImg}
                alt="Streetwear y zapatillas en HypeVault"
                className="home-hero-img w-100"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
