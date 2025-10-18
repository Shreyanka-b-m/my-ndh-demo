// "use client"

// import styles from "./page.module.css";
// import { useState } from "react";
// import dynamic from "next/dynamic";
// const MapSection = dynamic(() => import("@/components/MapSection"), { ssr: false });
// const PropertyList = dynamic(() => import("@/components/PropertyList"), { ssr: false });

// export default function HomePage() {
//   const [selectedProperty, setSelectedProperty] = useState(null);
//   const [bounds, setBounds] = useState(null);

//   return (
//     <div>
//       <h1>Novel Dream Homes</h1>
//       <MapSection onSelectProperty={setSelectedProperty} setBounds={setBounds} />
//       <PropertyList bounds={bounds} />
//       {/* {selectedProperty && (
//         <div>
//           <hr />
//           <h2>{selectedProperty.title}</h2>
//           <p>{selectedProperty.description}</p>
//           <img src={selectedProperty.image} alt={selectedProperty.title} width={300} />
//         </div>
//       )} */}
//     </div>
//   );
// }

"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { useWishlist } from "@/context/WishlistContext";

const MapSection = dynamic(() => import("@/components/MapSection"), {
  ssr: false,
});
const PropertyList = dynamic(() => import("@/components/PropertyList"), {
  ssr: false,
});

export default function HomePage() {
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [bounds, setBounds] = useState(null);

  const { loading } = useWishlist();

  if (loading) return <p>Loading wishlist and map...</p>;

  return (
    <div style={{ paddingTop: "90px" }}>
      <h1 style={{ textAlign: "center", marginBottom: "20px" }}>
        Novel Dream Homes
      </h1>
      <MapSection
        onSelectProperty={setSelectedProperty}
        setBounds={setBounds}
      />
      <PropertyList bounds={bounds} />
    </div>
  );
}
