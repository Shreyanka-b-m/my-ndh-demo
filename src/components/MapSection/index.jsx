// // "use client";

// import { useState, useRef } from "react";
// import {
//   MapContainer,
//   TileLayer,
//   Marker,
//   Popup,
//   Tooltip,
//   useMapEvents,
// } from "react-leaflet";
// import { properties } from "@/utils/properties";
// import L from "leaflet";
// import "./MapSection.css"; // ✅ imported styles here

// function FilteredMarkers({ onSelectProperty, bounds }) {
//   const [hoveredId, setHoveredId] = useState(null);
//   const markerRefs = useRef({});
//   const closeTimeout = useRef(null);

//   const visibleProperties = bounds
//     ? properties.filter((p) => bounds.contains([p.lat, p.lng]))
//     : properties;

//   const createDivIcon = (id) =>
//     new L.DivIcon({
//       className: "",
//       html: `<div class="custom-marker" data-marker-id="${id}">
//               <img src="/icons/marker-icon.png" alt="marker" />
//             </div>`,
//       iconSize: [34, 42],
//       iconAnchor: [17, 42],
//       popupAnchor: [0, -42],
//       tooltipAnchor: [0, -30],
//     });

//   const openPopup = (property) => {
//     clearTimeout(closeTimeout.current);
//     setHoveredId(property.id);
//     const marker = markerRefs.current[property.id];
//     if (marker && marker.openPopup) marker.openPopup();
//   };

//   const scheduleClosePopup = (property) => {
//     clearTimeout(closeTimeout.current);
//     closeTimeout.current = setTimeout(() => {
//       setHoveredId((curr) => (curr === property.id ? null : curr));
//       const marker = markerRefs.current[property.id];
//       if (marker && marker.closePopup) marker.closePopup();
//     }, 180);
//   };

//   return visibleProperties.map((property) => (
//     <Marker
//       key={property.id}
//       position={[property.lat, property.lng]}
//       icon={createDivIcon(property.id)}
//       ref={(el) => {
//         if (el) markerRefs.current[property.id] = el;
//       }}
//       eventHandlers={{
//         mouseover: () => openPopup(property),
//         mouseout: () => scheduleClosePopup(property),
//         click: () => onSelectProperty && onSelectProperty(property),
//       }}
//       riseOnHover={true}
//     >
//       <Tooltip
//         direction="top"
//         offset={[0, -10]}
//         opacity={1}
//         permanent
//         className="custom-tooltip"
//       >
//         ${property.price.toLocaleString()}
//       </Tooltip>

//       <Popup
//         closeButton={false}
//         closeOnClick={false}
//         autoPan={false}
//         className="property-popup"
//         eventHandlers={{
//           add: (e) => {
//             const popupEl = e.target._contentNode;
//             const map = e.target._map;
//             const popupLatLng = e.target.getLatLng();
//             const popupPoint = map.latLngToContainerPoint(popupLatLng);

//             const popupHeight = popupEl.offsetHeight || 150;
//             const mapHeight = map.getSize().y;

//             // If the popup would go above the map (too close to top), show below marker
//             if (popupPoint.y - popupHeight < 0) {
//               e.target.options.offset = L.point(0, 30); // move it below
//               e.target.update();
//               popupEl.classList.add("popup-below");
//             } else {
//               e.target.options.offset = L.point(0, -30); // show above
//               e.target.update();
//               popupEl.classList.remove("popup-below");
//             }
//           },
//         }}
//       >
//         <div
//           className="popup-content"
//           onMouseEnter={() => clearTimeout(closeTimeout.current)}
//           onMouseLeave={() => scheduleClosePopup(property)}
//         >
//           <h3>{property.title}</h3>
//           <p className="desc">{property.description}</p>
//           {property.image && (
//             <img src={property.image} alt={property.title} width={200} />
//           )}
//           <p>
//             <strong>Price:</strong> ${property.price.toLocaleString()}
//           </p>
//           <p>
//             <strong>Address:</strong> {property.address}
//           </p>
//         </div>
//       </Popup>
//     </Marker>
//   ));
// }

// export default function MapSection({ onSelectProperty, setBounds, bounds }) {
//   function MapEvents() {
//     useMapEvents({
//       moveend: (e) => setBounds(e.target.getBounds()),
//       zoomend: (e) => setBounds(e.target.getBounds()),
//     });
//     return null;
//   }

//   return (
//     <MapContainer
//       center={[37.7749, -122.4194]}
//       zoom={13}
//       style={{
//         height: "500px",
//         width: "100%",
//         maxWidth: "800px",
//         margin: "0 auto",
//         borderRadius: "12px",
//         boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
//         background: "#fff",
//       }}
//       maxBounds={[
//         [85, -180],
//         [-85, 180],
//       ]}
//       maxBoundsViscosity={1.0}
//       whenCreated={(map) => setBounds(map.getBounds())}
//     >
//       <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
//       <MapEvents />
//       <FilteredMarkers onSelectProperty={onSelectProperty} bounds={bounds} />
//     </MapContainer>
//   );
// }

// "use client";

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Tooltip,
  useMapEvents,
} from "react-leaflet";
import {useState, useRef } from "react";
import { properties } from "@/utils/properties";
import L from "leaflet";
import "./MapSection.css";
import { useWishlist } from "@/context/WishlistContext";

function FilteredMarkers({ onSelectProperty, bounds }) {
  const { wishlistIds, toggleWishlist } = useWishlist();
  const [hoveredId, setHoveredId] = useState(null);
  const markerRefs = useRef({});
  const closeTimeout = useRef(null);

  const visibleProperties = bounds
    ? properties.filter((p) => bounds.contains([p.lat, p.lng]))
    : properties;

  const createDivIcon = (id) =>
    new L.DivIcon({
      className: "",
      html: `<div class="custom-marker" data-marker-id="${id}">
              <img src="/icons/marker-icon.png" alt="marker" />
            </div>`,
      iconSize: [34, 42],
      iconAnchor: [17, 42],
      popupAnchor: [0, -42],
      tooltipAnchor: [0, -30],
    });

  const openPopup = (property) => {
    clearTimeout(closeTimeout.current);
    setHoveredId(property.id);
    const marker = markerRefs.current[property.id];
    if (marker && marker.openPopup) marker.openPopup();
  };

  const scheduleClosePopup = (property) => {
    clearTimeout(closeTimeout.current);
    closeTimeout.current = setTimeout(() => {
      setHoveredId((curr) => (curr === property.id ? null : curr));
      const marker = markerRefs.current[property.id];
      if (marker && marker.closePopup) marker.closePopup();
    }, 180);
  };

  return visibleProperties.map((property) => {
    const isWishlisted = wishlistIds.includes(property.id);

    return (
      <Marker
        key={property.id}
        position={[property.lat, property.lng]}
        icon={createDivIcon(property.id)}
        ref={(el) => {
          if (el) markerRefs.current[property.id] = el;
        }}
        eventHandlers={{
          mouseover: () => openPopup(property),
          mouseout: () => scheduleClosePopup(property),
          click: () => onSelectProperty && onSelectProperty(property),
        }}
        riseOnHover={true}
      >
        <Tooltip
          direction="top"
          offset={[0, -10]}
          opacity={1}
          permanent
          className="custom-tooltip"
        >
          ${property.price.toLocaleString()}
        </Tooltip>

        <Popup
          closeButton={false}
          closeOnClick={false}
          autoPan={false}
          className="property-popup"
          eventHandlers={{
            add: (e) => {
              const popupEl = e.target._contentNode;
              const map = e.target._map;
              const popupLatLng = e.target.getLatLng();
              const popupPoint = map.latLngToContainerPoint(popupLatLng);
              const popupHeight = popupEl.offsetHeight || 150;

              if (popupPoint.y - popupHeight < 0) {
                e.target.options.offset = L.point(0, 30);
                e.target.update();
                popupEl.classList.add("popup-below");
              } else {
                e.target.options.offset = L.point(0, -30);
                e.target.update();
                popupEl.classList.remove("popup-below");
              }
            },
          }}
        >
          <div
            className="popup-content"
            onMouseEnter={() => clearTimeout(closeTimeout.current)}
            onMouseLeave={() => scheduleClosePopup(property)}
          >
            <div className="popup-header">
              <h3>{property.title}</h3>
              <button
                className={`wishlist-btn ${isWishlisted ? "active" : ""}`}
                onClick={() => toggleWishlist(property.id, isWishlisted)}
              >
                {isWishlisted ? "❤️" : "🤍"}
              </button>
            </div>

            <p className="desc">{property.description}</p>
            {property.image && <img src={property.image} alt={property.title} width={200} />}
            <p>
              <strong>Price:</strong> ${property.price.toLocaleString()}
            </p>
            <p>
              <strong>Address:</strong> {property.address}
            </p>
          </div>
        </Popup>
      </Marker>
    );
  });
}

export default function MapSection({ onSelectProperty, setBounds, bounds }) {
  const MapEvents = () => {
    useMapEvents({
      moveend: (e) => setBounds(e.target.getBounds()),
      zoomend: (e) => setBounds(e.target.getBounds()),
    });
    return null;
  };

  return (
    <MapContainer
      center={[37.7749, -122.4194]}
      zoom={13}
      style={{
        height: "500px",
        width: "100%",
        maxWidth: "800px",
        margin: "0 auto",
        borderRadius: "12px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        background: "#fff",
      }}
      maxBounds={[
        [85, -180],
        [-85, 180],
      ]}
      maxBoundsViscosity={1.0}
      whenCreated={(map) => setBounds(map.getBounds())}
    >
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      <MapEvents />
      <FilteredMarkers onSelectProperty={onSelectProperty} bounds={bounds} />
    </MapContainer>
  );
}

