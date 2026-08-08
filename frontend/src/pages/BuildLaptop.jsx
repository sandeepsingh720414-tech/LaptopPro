import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import "../styles/build.css";

function BuildLaptop() {
  const [components, setComponents] = useState([]);
  const [selected, setSelected] = useState({});
  const [loading, setLoading] = useState(true);

  const categories = [
    "Processor",
    "RAM",
    "Storage",
    "Graphics",
  ];

  useEffect(() => {
    loadComponents();
  }, []);

  const loadComponents = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/components"
      );

      setComponents(response.data);
    } catch (error) {
      console.error("Failed to load components:", error);
    } finally {
      setLoading(false);
    }
  };

  const selectComponent = (category, component) => {
    setSelected((previous) => ({
      ...previous,
      [category]: component,
    }));
  };

  const totalPrice = Object.values(selected).reduce(
    (total, component) => total + Number(component.price),
    0
  );

  const allSelected = categories.every(
    (category) => selected[category]
  );

  const buildLaptop = () => {
    if (!allSelected) {
      alert("Please select all components first.");
      return;
    }

    alert(
      `Laptop Build Ready! 🎉\n\nTotal Price: ₹${totalPrice.toLocaleString(
        "en-IN"
      )}`
    );
  };

  if (loading) {
    return (
      <>
        <Navbar />

        <div className="build-loading">
          <h2>Loading Laptop Builder...</h2>
        </div>
      </>
    );
  }

  return (
    <div className="build-page">
      <Navbar />

      <section className="build-header">
        <span>💻 LAPTOPPRO BUILDER</span>

        <h1>Build Your Dream Laptop</h1>

        <p>
          Select your components and create your
          perfect laptop.
        </p>
      </section>

      <main className="build-container">

        <div className="build-left">

          {categories.map((category) => {
            const available = components.filter(
              (component) =>
                component.category === category
            );

            return (
              <section
                className="build-section"
                key={category}
              >
                <div className="section-title">
                  <h2>{category}</h2>

                  <span>
                    {selected[category]
                      ? "✓ Selected"
                      : "Choose one"}
                  </span>
                </div>

                <div className="build-options">

                  {available.length === 0 ? (
                    <p className="no-option">
                      No {category} available.
                    </p>
                  ) : (
                    available.map((component) => {
                      const isSelected =
                        selected[category]?._id ===
                        component._id;

                      return (
                        <div
                          key={component._id}
                          className={`build-option ${
                            isSelected ? "selected" : ""
                          }`}
                          onClick={() =>
                            selectComponent(
                              category,
                              component
                            )
                          }
                        >
                          <div>
                            <h3>{component.name}</h3>

                            <p>{category}</p>
                          </div>

                          <strong>
                            ₹
                            {Number(
                              component.price
                            ).toLocaleString("en-IN")}
                          </strong>
                        </div>
                      );
                    })
                  )}

                </div>
              </section>
            );
          })}

        </div>

        <aside className="build-summary">

          <span className="summary-label">
            YOUR CONFIGURATION
          </span>

          <h2>My Laptop</h2>

          <div className="selected-list">

            {categories.map((category) => (
              <div
                className="selected-item"
                key={category}
              >
                <span>{category}</span>

                <strong>
                  {selected[category]
                    ? `₹${Number(
                        selected[category].price
                      ).toLocaleString("en-IN")}`
                    : "Not selected"}
                </strong>
              </div>
            ))}

          </div>

          <div className="summary-total">
            <span>Total</span>

            <strong>
              ₹{totalPrice.toLocaleString("en-IN")}
            </strong>
          </div>

          <button
            className="build-button"
            onClick={buildLaptop}
          >
            Build My Laptop 🚀
          </button>

        </aside>

      </main>
    </div>
  );
}

export default BuildLaptop;