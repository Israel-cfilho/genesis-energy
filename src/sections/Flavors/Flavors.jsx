
import { motion, useTransform } from "framer-motion";

import genesisOriginal from "../../assets/genesis.png";
import genesisBlue from "../../assets/genesis-azul.png";
import genesisRed from "../../assets/genesis-red.png";
import genesisTropical from "../../assets/genesis-tropical.png";

import "./Flavors.css";

const flavors = [
  {
    id: "original",
    number: "01",
    name: "ORIGINAL",
    description: "THE CLASSIC ENERGY",
    image: genesisOriginal,
    color: "#a855f7",
  },
  {
    id: "blue",
    number: "02",
    name: "BLUE",
    description: "FEEL THE INTENSITY",
    image: genesisBlue,
    color: "#168cff",
  },
  {
    id: "tropical",
    number: "03",
    name: "TROPICAL",
    description: "TASTE THE ENERGY",
    image: genesisTropical,
    color: "#62d83b",
  },
  {
    id: "red",
    number: "04",
    name: "RED",
    description: "POWER IN EVERY DROP",
    image: genesisRed,
    color: "#f13b48",
  },
];

function Flavors({
  scrollProgress,
  selectedFlavor,
  flavorSlotRefs,
}) {
  const collectionOpacity = useTransform(
    scrollProgress,
    [0.12, 0.4],
    [0, 1]
  );


  return (
    <section className="flavors-section" id="product">
      <motion.div
        className="flavors-content"
        style={{
          opacity: collectionOpacity,
        }}
      >
        <div className="flavors-header">
          <div>
            <span className="flavors-overline">
              DISCOVER THE EXPERIENCE
            </span>

            <h2>
              THE <span>COLLECTION</span>
            </h2>
          </div>

          <p>
            FOUR FLAVORS.
            <br />
            ONE LEVEL OF ENERGY.
          </p>
        </div>

        <div className="flavors-grid">
          {flavors.map((flavor, index) => {
            const isSelected = selectedFlavor.id === flavor.id;

            return (
              <motion.article
                className="flavor-card"
                key={flavor.id}
                style={{ "--card-color": flavor.color }}
                initial={false}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                  ease: "easeOut",
                }}
              >
                <span className="flavor-number">
                  {flavor.number}
                </span>

                <div
                  className={`flavor-image ${
                    isSelected ? "flavor-image-empty" : ""
                  }`}
                  ref={(element) => {
                    flavorSlotRefs.current[flavor.id] = element;
                  }}
                >
                  <div className="flavor-image-glow" />

                  {!isSelected && (
                    <motion.img
                      src={flavor.image}
                      alt={`GENESIS ${flavor.name}`}
                      whileHover={{ scale: 1.08, rotate: -5 }}
                      transition={{ duration: 0.4 }}
                    />
                  )}
                </div>

                <div className="flavor-info">
                  <div>
                    <h3>{flavor.name}</h3>
                    <span>{flavor.description}</span>
                  </div>

                  <span className="flavor-arrow">↗</span>
                </div>
              </motion.article>
            );
          })}
        </div>

        <div className="flavors-footer">
          <span>GENESIS ENERGY DRINK</span>
          <span>FIND YOUR ENERGY. DEFINE YOURSELF.</span>
        </div>
      </motion.div>
    </section>
  );
}

export default Flavors;
