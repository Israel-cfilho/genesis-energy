
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

import genesisOriginal from "./assets/genesis.png";
import genesisBlue from "./assets/genesis-azul.png";
import genesisRed from "./assets/genesis-red.png";
import genesisTropical from "./assets/genesis-tropical.png";

import Hero from "./sections/Hero/Hero";
import Flavors from "./sections/Flavors/Flavors";
import Experience from "./sections/Experience/Experience";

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

function App() {
  const pageRef = useRef(null);
  const heroCanRef = useRef(null);
  const flavorSlotRefs = useRef({});

  const [selectedFlavor, setSelectedFlavor] = useState(flavors[0]);
  const [positions, setPositions] = useState(null);

  const { scrollY, scrollYProgress } = useScroll();

  function handleFlavorChange(flavorId) {
    const flavor = flavors.find((item) => item.id === flavorId);

    if (flavor) {
      setSelectedFlavor(flavor);
    }
  }

  useEffect(() => {
    function calculatePositions() {
      const heroCan = heroCanRef.current;
      const flavorSlot = flavorSlotRefs.current[selectedFlavor.id];

      if (!heroCan || !flavorSlot) return;

      const start = heroCan.getBoundingClientRect();
      const target = flavorSlot.getBoundingClientRect();

      const currentScroll = window.scrollY;

      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1,
      );

      // Posição original da lata no documento
      const startDocumentTop = start.top + currentScroll;

      // Posição do card no documento
      const targetDocumentTop = target.top + currentScroll;

      // Posição em que a lata deve chegar ao card
      const destinationY = window.innerHeight * 0.42;

      // Momento da rolagem em que o card chega à posição desejada
      const arrivalScroll = Math.min(
        Math.max(targetDocumentTop - destinationY, 1),
        Math.max(maxScroll - 1, 1),
      );

      setPositions({
        startX: start.left,
        startY: startDocumentTop,
        startWidth: start.width,
        startHeight: start.height,

        targetX: target.left,
        targetY: destinationY,
        targetDocumentTop,
        targetWidth: target.width,
        targetHeight: target.height,

        arrivalScroll,
        maxScroll,
      });
    }

    calculatePositions();

    const resizeObserver = new ResizeObserver(calculatePositions);

    if (pageRef.current) {
      resizeObserver.observe(pageRef.current);
    }

    if (heroCanRef.current) {
      resizeObserver.observe(heroCanRef.current);
    }

    const flavorSlot = flavorSlotRefs.current[selectedFlavor.id];

    if (flavorSlot) {
      resizeObserver.observe(flavorSlot);
    }

    window.addEventListener("resize", calculatePositions);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", calculatePositions);
    };
  }, [selectedFlavor]);

  const canX = useTransform(
    scrollY,
    [0, positions?.arrivalScroll ?? 1, positions?.maxScroll ?? 2],
    [
      positions?.startX ?? 0,
      positions?.targetX ?? 0,
      positions?.targetX ?? 0,
    ],
  );

  const canY = useTransform(
    scrollY,
    [0, positions?.arrivalScroll ?? 1, positions?.maxScroll ?? 2],
    [
      positions?.startY ?? 0,
      positions?.targetY ?? 0,
      positions
        ? positions.targetDocumentTop - positions.maxScroll
        : 0,
    ],
  );

  const canWidth = useTransform(
    scrollY,
    [0, positions?.arrivalScroll ?? 1, positions?.maxScroll ?? 2],
    [
      positions?.startWidth ?? 0,
      positions?.targetWidth ?? 0,
      positions?.targetWidth ?? 0,
    ],
  );

  const canHeight = useTransform(
    scrollY,
    [0, positions?.arrivalScroll ?? 1, positions?.maxScroll ?? 2],
    [
      positions?.startHeight ?? 0,
      positions?.targetHeight ?? 0,
      positions?.targetHeight ?? 0,
    ],
  );

  const canRotation = useTransform(
    scrollY,
    [0, positions?.arrivalScroll ?? 1],
    [-15, 0],
  );

  return (
    <main ref={pageRef}>
      <Hero
        scrollProgress={scrollYProgress}
        selectedFlavor={selectedFlavor}
        setSelectedFlavor={setSelectedFlavor}
        heroCanRef={heroCanRef}
      />

      <Flavors
        scrollProgress={scrollYProgress}
        selectedFlavor={selectedFlavor}
        flavorSlotRefs={flavorSlotRefs}
      />

      <Experience
        selectedFlavor={selectedFlavor}
        onFlavorChange={handleFlavorChange}
      />

      {positions && (
        <motion.div
          className="traveling-can"
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            x: canX,
            y: canY,
            width: canWidth,
            height: canHeight,
            rotate: canRotation,
            zIndex: 9999,
            pointerEvents: "none",
          }}
        >
          <img
            src={selectedFlavor.image}
            alt={`GENESIS ${selectedFlavor.name}`}
          />
        </motion.div>
      )}
    </main>
  );
}

export default App;
