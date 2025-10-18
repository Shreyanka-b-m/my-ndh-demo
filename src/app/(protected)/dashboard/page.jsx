"use client";

import { useWishlist } from "@/context/WishlistContext";
import { properties } from "@/utils/properties";

export default function DashboardPage() {
  const { wishlistIds, toggleWishlist, loading } = useWishlist();

  if (loading) return <p>Loading your wishlist...</p>;

  // Filter properties that are wishlisted
  const wishlist = properties.filter((p) => wishlistIds.includes(p.id));

  if (wishlist.length === 0)
    return <p style={{ padding: "90px", textAlign: "center"}}>You have not wishlisted any properties yet!</p>;

  return (
    <div style={{ padding: "90px" }}>
      <h1>Your Wishlist</h1>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
        {wishlist.map((property) => {
          const isWishlisted = wishlistIds.includes(property.id);

          return (
            <div
              key={property.id}
              style={{
                border: "1px solid #ccc",
                borderRadius: "8px",
                padding: "12px",
                width: "250px",
                position: "relative",
              }}
            >
              <img
                src={property.image}
                alt={property.title}
                style={{ width: "100%", borderRadius: "6px" }}
              />
              <h3>{property.title}</h3>
              <p style={{ fontSize: "14px", color: "#555" }}>
                {property.description}
              </p>
              <p>
                <strong>Price:</strong> ${property.price.toLocaleString()}
              </p>
              <p>
                <strong>Address:</strong> {property.address}
              </p>

              {/* Heart button to remove from wishlist */}
              <button className="wishlist-btn"
                onClick={() => toggleWishlist(property.id, isWishlisted)}
                style={{
                  position: "absolute",
                  top: "10px",
                  right: "10px",
                  background: "transparent",
                  border: "none",
                  fontSize: "20px",
                  cursor: "pointer",
                }}
              >
                {isWishlisted ? "❤️" : "🤍"}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
