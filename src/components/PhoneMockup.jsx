import { useEffect, useState } from "react";


const products = [
  {
    name: "Organic Juice",
    brand: "Fresh Farm",
    score: "92/100",
    image: "/product-1.webp",
    details: "/product-1-details.webp",
  },
  {
    name: "Protein Bar",
    brand: "Health Co",
    score: "78/100",
    image: "/product-7.webp",
    details: "/product-7-details.webp",
  },
  {
    name: "Almond Milk",
    brand: "NutriFarm",
    score: "88/100",
    image: "/product-10.webp",
    details: "/product-10-details.webp",
  },
  {
    name: "Green Smoothie",
    brand: "NutriFarm",
    score: "90/100",
    image: "/product-8.webp",
    details: "/product-8-details.webp",
  },
  {
    name: "Energy Drink",
    brand: "NutriFarm",
    score: "75/100",
    image: "/product-4.webp",
    details: "/product-4-details.webp",
  },
  {
    name: "Green Smoothie",
    brand: "NutriFarm",
    score: "90/100",
    image: "/product-8.webp",
    details: "/product-8-details.webp",
  },
];

export default function PhoneMockup() {
  const [index, setIndex] = useState(0);
  const [isLarge, setIsLarge] = useState(window.innerWidth > 768);

  // Track screen size
  useEffect(() => {
    const handleResize = () => setIsLarge(window.innerWidth > 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Auto-advance carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % products.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // On large: show up to 2 either side (offset -2 to +2)
  // On small:  show up to 1 either side (offset -1 to +1)
  const maxVisible = isLarge ? 2 : 1;
  const cardSpacing = isLarge ? 110 : 90; // px between cards
  const cardSize   = isLarge ? 120 : 100; // image width/height

  return (
    <div className="phone-wrapper">
      <div className="phone">
        <div className="notch" />

        {/* CAROUSEL */}
        <div className="carousel">
          {products.map((item, i) => {
            let offset = i - index;

            // Wrap around
            if (offset > products.length / 2) offset -= products.length;
            if (offset < -products.length / 2) offset += products.length;

            const isCenter  = offset === 0;
            const isVisible = Math.abs(offset) <= maxVisible;

            return (
              <div
                key={i}
                className="card"
                style={{
                  transform: `translateX(${offset * cardSpacing}px) scale(${isCenter ? 1.2 : 0.8})`,
                  opacity: isVisible ? (isCenter ? 1 : 0.4) : 0,
                  filter: isCenter ? "none" : "blur(2px)",
                  zIndex: 10 - Math.abs(offset),
                  pointerEvents: isCenter ? "auto" : "none",
                  // hide completely if beyond maxVisible so they don't
                  // peek outside phone on mobile
                  visibility: isVisible ? "visible" : "hidden",
                }}
              >
                <img
                  src={item.image}
                  style={{ width: cardSize, height: cardSize }}
                  alt={item.name}
                />
              </div>
            );
          })}
        </div>

        {/* DETAIL SCREEN */}
        <div className="screen-area">
          <img
            key={index}
            src={products[index].details}
            className="main-screen"
            alt={products[index].name}
          />
        </div>
      </div>
    </div>
  );
}