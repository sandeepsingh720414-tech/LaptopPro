import { useNavigate } from "react-router-dom";
import "../styles/home.css";

function Hero() {

  const navigate = useNavigate();

  return (

    <section className="hero">

      <div className="hero-left">

        <h1>
          Build Your Dream
          <br />
          <span>Laptop</span>
        </h1>

        <p>
          Customize your laptop with the latest Intel,
          AMD, NVIDIA GPUs, DDR5 RAM and SSD.
        </p>

        <button onClick={() => navigate("/build")}>
          Build Now
        </button>

      </div>

      <div className="hero-right">

        <img
          src="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=900"
          alt="Laptop"
        />

      </div>

    </section>

  );
}

export default Hero;