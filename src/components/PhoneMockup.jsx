// // import { useEffect, useState } from "react";


// // const products = [
// //   {
// //     name: "Cacao-nectar Bar, Oregon Peppermint",
// //     brand: "Honey Mama's",
// //     score: "85/100",
// //     image: "https://i.pravatar.cc/150?img=10",
// //   },
// //   {
// //     name: "Gradea Raw Pure Jersey Milk",
// //     brand: "Claravale Farm",
// //     score: "100/100",
// //     image: "https://i.pravatar.cc/150?img=20",
// //   },
// //   {
// //     name: "Organic Juice Bottle",
// //     brand: "Fresh Farm",
// //     score: "92/100",
// //     image: "https://i.pravatar.cc/150?img=30",
// //   },
// // ];

// // export default function PhoneMockup() {
// //   const [index, setIndex] = useState(0);

// //   useEffect(() => {
// //     const interval = setInterval(() => {
// //       setIndex((prev) => (prev + 1) % products.length);
// //     }, 5000);

// //     return () => clearInterval(interval);
// //   }, []);

// //   const product = products[index];

// //   return (
// //     <div className="phone-wrapper">
// //       <div className="phone">
// //         <div className="notch"></div>

// //         <div key={index} className="phone-card fade">
// //           <img src={product.image} className="phone-img" />

// //           <h3>{product.name}</h3>
// //           <p>{product.brand}</p>

// //           <div className="score">
// //             <span className="dot"></span>
// //             {product.score} Excellent
// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

// // image: "./src/assets/product-10.webp",


// // import { useEffect, useState } from "react";


// // const products = [
// //   {
// //     name: "Organic Juice",
// //     brand: "Fresh Farm",
// //     score: "92/100",
// //     image: "./src/assets/product-7.webp",
// //   },
// //   {
// //     name: "Organic Juice",
// //     brand: "Fresh Farm",
// //     score: "92/100",
// //     image:"./src/assets/product-8.webp" ,
// //   },
// //   {
// //     name: "Organic Juice",
// //     brand: "Fresh Farm",
// //     score: "92/100",
// //     image: "./src/assets/product-10.webp",
// //   },
// // ];

// // export default function PhoneMockup() {
// //   const [index, setIndex] = useState(0);

// //   useEffect(() => {
// //     const interval = setInterval(() => {
// //       setIndex((prev) => (prev + 1) % products.length);
// //     }, 5000);

// //     return () => clearInterval(interval);
// //   }, []);

// //   return (
// //     <div className="phone-wrapper">
// //       <div className="phone">
// //         <div className="notch"></div>

// //         {/* Carousel */}
// //         <div className="carousel">
// //           {products.map((item, i) => {
// //             let position = "next";

// //             if (i === index) position = "active";
// //             else if (i === (index - 1 + products.length) % products.length)
// //               position = "prev";

// //             return (
// //               <div key={i} className={`card ${position}`}>
// //                 <img src={item.image} />
// //               </div>
// //             );
// //           })}
// //         </div>

// //         {/* Details */}
// //         <div key={index} className="details fade">
// //           <h3>{products[index].name}</h3>
// //           <p>{products[index].brand}</p>

// //           <div className="score">
// //             <span className="dot"></span>
// //             {products[index].score}
// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }


// import { useEffect, useState } from "react";


// const products = [
  
//   {
//     name: "Organic Juice",
//     brand: "Fresh Farm",
//     score: "92/100",
//     image: "./src/assets/product-1.webp",
//     details: "./src/assets/product-1-details.webp",
//   },
//   {
//     name: "Protein Bar",
//     brand: "Health Co",
//     score: "78/100",
//     image: "./src/assets/product-7.webp",
//     details: "./src/assets/product-7-details.webp",
//   },
//   {
//     name: "Almond Milk",
//     brand: "NutriFarm",
//     score: "88/100",
//     image: "./src/assets/product-10.webp",
//     details: "./src/assets/product-10-details.webp",
//   },
//   {
//     name: "Almond Milk",
//     brand: "NutriFarm",
//     score: "88/100",
//     image: "./src/assets/product-8.webp",
//     details: "./src/assets/product-8-details.webp",
//   },
//   {
//     name: "Almond Milk",
//     brand: "NutriFarm",
//     score: "88/100",
//     image: "./src/assets/product-4.webp",
//     details: "./src/assets/product-4-details.webp",
//   },
// ];

// export default function PhoneMockup() {
//   const [index, setIndex] = useState(0);

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setIndex((prev) => (prev + 1) % products.length);
//     }, 5000);

//     return () => clearInterval(interval);
//   }, []);

//   return (
//     <div className="phone-wrapper">
//       <div className="phone">
//         <div className="notch"></div>

//         {/* 🔥 CAROUSEL */}
//         <div className="carousel">
//           {products.map((item, i) => {
//             let offset = i - index;

//             if (offset > products.length / 2) offset -= products.length;
//             if (offset < -products.length / 2) offset += products.length;

//             return (
//               <div
//                 key={i}
//                 className="card"
//                 style={{
//                   transform: `translateX(${offset * 110}px) scale(${
//                     offset === 0 ? 1.2 : 0.8
//                   })`,
//                   opacity: Math.abs(offset) > 2 ? 0 : offset === 0 ? 1 : 0.4,
//                   filter: offset === 0 ? "none" : "blur(2px)",
//                   zIndex: 10 - Math.abs(offset),
//                 }}
//               >
//                 <img src={item.image} />
//               </div>
//             );
//           })}
//         </div>

//         {/* 🔥 DETAILS (SYNCED WITH CENTER) */}
//         {/* <div key={index} className="details fade">
//           <div className="product-info">
//             <div className="product-info-top-section">
//               <div>
//                 <img
//                   src={products[index].image}
//                   className="small-preview"
//                 />
//               </div>

//               <div className="product-name-brand-score">
//                 <h3>
//                   {products[index].name}
//                 </h3>
//                 <h5>
//                   <p className="brand">{products[index].brand}</p>
//                 </h5>
//                 <div className="score">
//                   <span className="dot"></span>
//                   {products[index].score} Excellent
//                 </div>
//               </div>
//             </div>
//           </div>


          
//         </div> */}

//         <div className="screen-area">
//           <img
//             key={index}
//             src={products[index].details}
//             className="main-screen"
//           />
//         </div>



//       </div>
//     </div>
//   );
// }


import { useEffect, useState } from "react";


const products = [
  {
    name: "Organic Juice",
    brand: "Fresh Farm",
    score: "92/100",
    image: "./src/assets/product-1.webp",
    details: "./src/assets/product-1-details.webp",
  },
  {
    name: "Protein Bar",
    brand: "Health Co",
    score: "78/100",
    image: "./src/assets/product-7.webp",
    details: "./src/assets/product-7-details.webp",
  },
  {
    name: "Almond Milk",
    brand: "NutriFarm",
    score: "88/100",
    image: "./src/assets/product-10.webp",
    details: "./src/assets/product-10-details.webp",
  },
  {
    name: "Green Smoothie",
    brand: "NutriFarm",
    score: "90/100",
    image: "./src/assets/product-8.webp",
    details: "./src/assets/product-8-details.webp",
  },
  {
    name: "Energy Drink",
    brand: "NutriFarm",
    score: "75/100",
    image: "./src/assets/product-4.webp",
    details: "./src/assets/product-4-details.webp",
  },
  {
    name: "Green Smoothie",
    brand: "NutriFarm",
    score: "90/100",
    image: "./src/assets/product-8.webp",
    details: "./src/assets/product-8-details.webp",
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