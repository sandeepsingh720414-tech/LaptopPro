import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import "../styles/build.css";

function Build() {
  const [components, setComponents] = useState([]);
  const [selected, setSelected] = useState({});

  useEffect(() => {
    fetchComponents();
  }, []);

  const fetchComponents = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/components"
      );

      setComponents(response.data);
    } catch (error) {
      console.error("Build Component Error:", error);
    }
  };

  const categories = [
    "Processor",
    "RAM",
    "Storage",
    "Graphics",
  ];

  const handleSelect = (category, component) => {
    setSelected({
      ...selected,
      [category]: component,
    });
  };

  const totalPrice = Object.values(selected).reduce(
    (total, component) => total + Number(component.price),
    0
  );

  return (
    <div className="build-page">

      <Navbar />

      <section className="build-header">
        <span>💻 LAPTOPPRO BUILDER</span>

        <h1>Build Your Dream Laptop</h1>

        <p>
          Select the components you need and create
          your perfect laptop configuration.
        </p>
      </section>

      <main className="build-container">

        <div className="build-left">

          {categories.map((category) => {

            const categoryComponents = components.filter(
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
                      ? "Selected ✓"
                      : "Choose one"}
                  </span>
                </div>

                <div className="build-options">

                  {categoryComponents.length === 0 ? (
                    <p className="no-option">
                      No {category} available.
                    </p>
                  ) : (
                    categoryComponents.map((component) => {

                      const isSelected =
                        selected[category]?._id ===
                        component._id;

                      return (
                        <div
                          key={component._id}
                          className={`build-option ${
                            isSelected
                              ? "selected"
                              : ""
                          }`}
                          onClick={() =>
                            handleSelect(
                              category,
                              component
                            )
                          }
                        >

                          <div>
                            <h3>
                              {component.name}
                            </h3>

                            <p>
                              {category}
                            </p>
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

        {/* SUMMARY */}

        <aside className="build-summary">

          <div className="summary-top">
            <span>YOUR BUILD</span>

            <h2>Laptop Configuration</h2>
          </div>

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

            <span>Total Price</span>

            <strong>
              ₹{totalPrice.toLocaleString("en-IN")}
            </strong>

          </div>

          <button
            className="build-button"
            disabled={
              Object.keys(selected).length !==
              categories.length
            }
            onClick={() =>
              alert(
                "Your laptop configuration is ready! 🎉"
              )
            }
          >
            Build My Laptop 🚀
          </button>

          {Object.keys(selected).length !==
            categories.length && (
            <p className="complete-message">
              Select all components to continue.
            </p>
          )}

        </aside>

      </main>

    </div>
  );
}

export default Build;