
import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";

import genesisOriginal from "../../assets/genesis.png";
import genesisBlue from "../../assets/genesis-azul.png";
import genesisRed from "../../assets/genesis-red.png";
import genesisTropical from "../../assets/genesis-tropical.png";

import "./Hero.css";

const flavors = [
  {
    id: "original",
    name: "ORIGINAL",
    image: genesisOriginal,
    color: "#a855f7",
    word: "#30213e",
    glow: "rgba(168, 85, 247, 0.25)",
  },
  {
    id: "blue",
    name: "BLUE",
    image: genesisBlue,
    color: "#168cff",
    word: "#142d48",
    glow: "rgba(22, 140, 255, 0.25)",
  },
  {
    id: "tropical",
    name: "TROPICAL",
    image: genesisTropical,
    color: "#62d83b",
    word: "#203b1b",
    glow: "rgba(98, 216, 59, 0.25)",
  },
  {
    id: "red",
    name: "RED",
    image: genesisRed,
    color: "#f13b48",
    word: "#451b23",
    glow: "rgba(241, 59, 72, 0.25)",
  },
];

function Hero({
  scrollProgress,
  selectedFlavor,
  setSelectedFlavor,
  heroCanRef,
}) {
  const heroRef = useRef(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(
    useTransform(mouseY, [-0.5, 0.5], [10, -10]),
    { stiffness: 100, damping: 20 }
  );

  const rotateY = useSpring(
    useTransform(mouseX, [-0.5, 0.5], [-12, 12]),
    { stiffness: 100, damping: 20 }
  );

  const contentOpacity = useTransform(
    scrollProgress,
    [0, 0.2, 0.35],
    [1, 0.6, 0]
  );

  const backgroundScale = useTransform(
    scrollProgress,
    [0, 0.35],
    [1, 0.85]
  );

  function handleMouseMove(event) {
    if (!heroRef.current) return;

    const rect = heroRef.current.getBoundingClientRect();

    mouseX.set((event.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((event.clientY - rect.top) / rect.height - 0.5);
  }

  function handleMouseLeave() {
    mouseX.set(0);
    mouseY.set(0);
  }

  return (
    <section
      className="hero"
      ref={heroRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        "--flavor-color": selectedFlavor.color,
        "--flavor-word": selectedFlavor.word,
        "--flavor-glow": selectedFlavor.glow,
      }}
    >
      <motion.header
        className="hero-header"
        style={{ opacity: contentOpacity }}
      >
        <a href="#home" className="hero-logo">
          GENESIS<span>.</span>
        </a>

        <nav className="hero-nav">
          <a href="#home">HOME</a>
          <a href="#product">PRODUCT</a>
          <a href="#about">ABOUT</a>
        </nav>

        <a href="#product" className="hero-header-link">
          DISCOVER MORE
          <ArrowUpRight size={16} />
        </a>
      </motion.header>

      <section className="hero-stage" id="home">
        <motion.div
          className="hero-background-word"
          style={{
            opacity: contentOpacity,
            scale: backgroundScale,
          }}
        >
          GENESIS
        </motion.div>

        <motion.div
          className="hero-light"
          style={{ opacity: contentOpacity }}
        />

        <motion.div
          className="hero-can"
          ref={heroCanRef}
          style={{
            rotateX,
            rotateY,
            rotateZ: -15,
            opacity: 0,
          }}
        >
          <div className="hero-can-shadow" />

          <img
            src={selectedFlavor.image}
            alt={`GENESIS Energy Drink - ${selectedFlavor.name}`}
          />
        </motion.div>

        <motion.div
          className="hero-side-text hero-side-left"
          style={{ opacity: contentOpacity }}
        >
          <span>
            0{flavors.findIndex((flavor) => flavor.id === selectedFlavor.id) + 1}
            {" — "}
            {selectedFlavor.name}
          </span>
          <span>GENESIS FLAVOR</span>
        </motion.div>

        <motion.div
          className="hero-side-text hero-side-right"
          style={{ opacity: contentOpacity }}
        >
          <span>473 ML</span>
          <span>THE ORIGINAL</span>
        </motion.div>

        <motion.div
          className="hero-flavor-selector"
          style={{ opacity: contentOpacity }}
        >
          <span className="flavor-selector-label">
            CHOOSE YOUR FLAVOR
          </span>

          <div className="flavor-options">
            {flavors.map((flavor) => (
              <button
                key={flavor.id}
                type="button"
                className={`flavor-option ${
                  selectedFlavor.id === flavor.id ? "active" : ""
                }`}
                onClick={() => setSelectedFlavor(flavor)}
                aria-label={`Selecionar sabor ${flavor.name}`}
                aria-pressed={selectedFlavor.id === flavor.id}
                title={flavor.name}
              >
                <span
                  className="flavor-color"
                  style={{ backgroundColor: flavor.color }}
                />
              </button>
            ))}
          </div>

          <span className="selected-flavor-name">
            {selectedFlavor.name}
          </span>
        </motion.div>

        <motion.div
          className="hero-bottom-text"
          style={{ opacity: contentOpacity }}
        >
          <span>UNLEASH YOUR ENERGY.</span>
          <span>BUILT FOR THE NEXT LEVEL.</span>
        </motion.div>
      </section>

      <motion.footer
        className="hero-footer"
        style={{ opacity: contentOpacity }}
      >
        <span>GENESIS ENERGY®</span>

        <a href="#product">
          SCROLL TO EXPLORE
          <ArrowDown size={15} />
        </a>

        <span>01 / 03</span>
      </motion.footer>
    </section>
  );
}

export default Hero;
