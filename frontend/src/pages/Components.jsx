import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import "../styles/components.css";

function Components() {
  const [components, setComponents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getComponents();
  }, []);

  const getComponents = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/components"
      );

      setComponents(response.data);
    } catch (error) {
      console.error("Component Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const getIcon = (category) => {
    switch (category) {
      case "Processor":
        return "⚡";
      case "RAM":
        return "🧠";
      case "Storage":
        return "💾";
      case "Graphics":
        return "🎮";
      case "Display":
        return "🖥️";
      case "Battery":
        return "🔋";
      default:
        return "💻";
    }
  };

  return (
    <div className="components-page">
      <Navbar />

      <section className="components-hero">
        <div className="components-hero-content">
          <span className="store-label">
            💻 LAPTOPPRO STORE
          </span>

          <h1>Laptop Components</h1>

          <p>
            Choose high-performance components and build
            your perfect laptop.
          </p>
        </div>
      </section>

      <section className="components-container">

        {loading ? (
          <div className="loading-box">
            <div className="loading-spinner"></div>
            <p>Loading components...</p>
          </div>
        ) : components.length === 0 ? (
          <div className="empty-box">
            <div className="empty-icon">💻</div>

            <h2>No Components Found</h2>

            <p>
              There are currently no components in the database.
            </p>
          </div>
        ) : (
          <>
            <div className="components-heading">
              <div>
                <h2>Available Components</h2>
                <p>
                  Select the hardware you want for your laptop.
                </p>
              </div>

              <span className="component-count">
                {components.length} Components
              </span>
            </div>

            <div className="component-grid">

              {components.map((component) => (
                <div
                  className="component-card"
                  key={component._id}
                >
                  <div className="component-icon">
                    {getIcon(component.category)}
                  </div>

                  <span className="component-category">
                    {component.category}
                  </span>

                  <h3>{component.name}</h3>

                  <div className="component-card-bottom">
                    <div>
                      <small>Price</small>

                      <strong>
                        ₹{component.price.toLocaleString("en-IN")}
                      </strong>
                    </div>

                    <button
                      onClick={() =>
                        alert(
                          `${component.name} selected`
                        )
                      }
                    >
                      Add to Build
                    </button>
                  </div>
                </div>
              ))}

            </div>
          </>
        )}

      </section>
    </div>
  );
}

export default Components;