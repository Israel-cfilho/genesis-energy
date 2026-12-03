
import { motion, AnimatePresence } from "framer-motion";

import experienceOriginal from "../../assets/experience-original.png";
import experienceBlue from "../../assets/experience-blue.png";
import experienceTropical from "../../assets/experience-tropical.png";
import experienceRed from "../../assets/experience-red.png";

import genesisCan from "../../assets/genesis-experience/experience-original-semFundo.png";
import genesisBlueCan from "../../assets/genesis-experience/experience-blue-semFundo.png";
import genesisTropicalCan from "../../assets/genesis-experience/genesis-tropical-semFundo.png";

import blackberries from "../../assets/genesis-experience/amoras-caindo.png";
import raspberries from "../../assets/genesis-experience/framboesas-caindo.png";
import kiwi from "../../assets/genesis-experience/kiwi.png";
import lime from "../../assets/genesis-experience/limao.png";

import ice from "../../assets/genesis-experience/gelo.png";
import fallingIce from "../../assets/genesis-experience/gelo-caindo.png";
import waterDrops from "../../assets/genesis-experience/gotas-agua.png";
import blueberries from "../../assets/genesis-experience/mirtilo.png";

import "./Experience.css";

const experiences = [
  {
    id: "original",
    name: "ORIGINAL",
    subtitle: "THE CLASSIC EXPERIENCE",
    color: "#a855f7",
    description: "A classic energy. An unmistakable experience.",
    image: experienceOriginal,
  },
  {
    id: "blue",
    name: "BLUE",
    subtitle: "FEEL THE INTENSITY",
    color: "#168cff",
    description: "A rush of intensity in every single moment.",
    image: experienceBlue,
  },
  {
    id: "tropical",
    name: "TROPICAL",
    subtitle: "TASTE THE ENERGY",
    color: "#62d83b",
    description: "A tropical explosion of freshness and energy.",
    image: experienceTropical,
  },
  {
    id: "red",
    name: "RED",
    subtitle: "POWER IN EVERY DROP",
    color: "#f13b48",
    description: "Bold flavor. Unstoppable energy.",
    image: experienceRed,
  },
];

const particleRings = [
  { size: "65%", count: 9, duration: 16, direction: 1 },
  { size: "82%", count: 12, duration: 23, direction: -1 },
  { size: "100%", count: 15, duration: 30, direction: 1 },
];

function Experience({ selectedFlavor, onFlavorChange }) {
  const current =
    experiences.find((item) => item.id === selectedFlavor.id) || experiences[0];

  const isOriginal = current.id === "original";
  const isBlue = current.id === "blue";
  const isTropical = current.id === "tropical";

  const hasComposition = isOriginal || isBlue || isTropical;

  const currentCan = isOriginal
    ? genesisCan
    : isBlue
      ? genesisBlueCan
      : genesisTropicalCan;

  return (
    <section
      className="experience-section"
      id="experience"
      style={{ "--experience-color": current.color }}
    >
      <div className="experience-background-word">EXPERIENCE</div>

      <div className="experience-container">
        <motion.div
          className="experience-heading"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span>BEYOND THE ORDINARY</span>
          <h2>
            THE <strong>EXPERIENCE</strong>
          </h2>
          <p>Discover a different sensation in every flavor.</p>
        </motion.div>

        <div
          className={`experience-visual ${
            hasComposition ? "original-visual" : ""
          }`}
        >
          <div className="experience-glow" />

          <div className="experience-particles">
            {particleRings.map((ring, ringIndex) => (
              <div
                key={ringIndex}
                className="particle-orbit"
                style={{
                  width: ring.size,
                  height: ring.size,
                }}
              >
                <motion.div
                  className="particle-ring"
                  animate={{
                    rotate: ring.direction === 1 ? 360 : -360,
                  }}
                  transition={{
                    duration: ring.duration,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                >
                  {Array.from({ length: ring.count }).map((_, index) => {
                    const angle = (360 / ring.count) * index;
                    const radians = (angle * Math.PI) / 180;

                    return (
                      <motion.span
                        key={index}
                        className="experience-particle"
                        style={{
                          left: `${50 + Math.cos(radians) * 50}%`,
                          top: `${50 + Math.sin(radians) * 50}%`,
                        }}
                        animate={{
                          scale: [0.6, 1.5, 0.6],
                          opacity: [0.3, 1, 0.3],
                        }}
                        transition={{
                          duration: 1.8 + (index % 4) * 0.4,
                          repeat: Infinity,
                          delay: index * 0.12,
                          ease: "easeInOut",
                        }}
                      />
                    );
                  })}
                </motion.div>
              </div>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {hasComposition ? (
              <motion.div
                key={`${current.id}-composition`}
                className="original-composition"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
              >
                {/* FRUTAS */}

                {isOriginal ? (
                  <>
                    <div className="original-blackberries original-motion">
                      <motion.img
                        src={blackberries}
                        alt=""
                        animate={{ y: [0, -5, 0] }}
                        transition={{
                          duration: 7,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                      />
                    </div>

                    <div className="original-blueberries original-motion">
                      <motion.img
                        src={blueberries}
                        alt=""
                        animate={{ y: [0, -5, 0] }}
                        transition={{
                          duration: 6,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                      />
                    </div>
                  </>
                ) : isBlue ? (
                  <div className="blue-raspberries original-motion">
                    <motion.img
                      src={raspberries}
                      alt=""
                      animate={{ y: [0, -5, 0] }}
                      transition={{
                        duration: 7,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    />
                  </div>
                ) : (
                  <>
                    <div className="tropical-lime original-motion">
                      <motion.img
                        src={lime}
                        alt=""
                        animate={{ y: [0, -6, 0], rotate: [0, -2, 0] }}
                        transition={{
                          duration: 7,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                      />
                    </div>

                    <div className="tropical-kiwi original-motion">
                      <motion.img
                        src={kiwi}
                        alt=""
                        animate={{ y: [0, -7, 0], rotate: [0, 2, 0] }}
                        transition={{
                          duration: 6.5,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                      />
                    </div>
                  </>
                )}

                {/* GELO PARADO */}

                <div className="original-ice original-ice-one original-motion">
                  <motion.img
                    src={ice}
                    alt=""
                    animate={{ y: [0, -4, 0] }}
                    transition={{
                      duration: 6.5,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                </div>

                {/* GELOS CAINDO */}

                <div className="original-falling-ice original-motion">
                  <motion.img
                    src={fallingIce}
                    alt=""
                    animate={{ y: [0, 12, 0] }}
                    transition={{
                      duration: 7,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                </div>

                {/* LATA E GOTAS */}

                <div className="original-can">
                  <motion.div
                    className="original-can-motion"
                    animate={{ y: [0, -4, 0] }}
                    transition={{
                      duration: 6,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    <img
                      src={currentCan}
                      alt={`GENESIS ${current.name}`}
                    />

                    <motion.img
                      className="original-water-drops"
                      src={waterDrops}
                      alt=""
                      animate={{ opacity: [0.8, 1, 0.8] }}
                      transition={{
                        duration: 5,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    />
                  </motion.div>
                </div>
              </motion.div>
            ) : (
              <motion.img
                key={current.id}
                className="experience-image"
                src={current.image}
                alt={`GENESIS ${current.name} experience`}
                initial={{ opacity: 0, scale: 0.85, y: 35 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: -20 }}
                transition={{ duration: 0.55, ease: "easeInOut" }}
              />
            )}
          </AnimatePresence>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            className="experience-info"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35 }}
          >
            <span>{current.subtitle}</span>
            <h3>{current.name}</h3>
            <p>{current.description}</p>
          </motion.div>
        </AnimatePresence>

        <div className="experience-selector">
          {experiences.map((flavor, index) => (
            <button
              key={flavor.id}
              className={`experience-option ${
                current.id === flavor.id ? "active" : ""
              }`}
              onClick={() => onFlavorChange(flavor.id)}
              style={{ "--option-color": flavor.color }}
            >
              <span className="experience-option-number">0{index + 1}</span>
              <span className="experience-option-name">{flavor.name}</span>
              <span className="experience-option-line" />
            </button>
          ))}
        </div>

        <div className="experience-footer">
          <span>GENESIS ENERGY DRINK</span>
          <span>UNLEASH YOUR ENERGY.</span>
        </div>
      </div>
    </section>
  );
}

export default Experience;
