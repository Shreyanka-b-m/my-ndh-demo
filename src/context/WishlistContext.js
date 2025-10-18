"use client";
import { createContext, useContext, useState, useEffect } from "react";
import { supabase, getUserWishlistIds, addToWishlist, removeFromWishlist } from "@/utils/supabase/actions";

const WishlistContext = createContext();

export function WishlistProvider({ children }) {
  const [wishlistIds, setWishlistIds] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let ignore = false;

    // Wait until Supabase session is restored
    const { data: listener } = supabase.auth.onAuthStateChange(async (_event, session) => {
      if (!ignore) {
        if (session?.user) {
          const { ids, error } = await getUserWishlistIds();
          if (!error) setWishlistIds(ids);
        } else {
          setWishlistIds([]);
        }
        setLoading(false);
      }
    });

    // Also call once in case user is already logged in
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!ignore) {
        if (session?.user) {
          getUserWishlistIds().then(({ ids }) => !ignore && setWishlistIds(ids));
        }
        setLoading(false);
      }
    });

    return () => listener.subscription.unsubscribe();
  }, []);

  const toggleWishlist = async (propertyId, isWishlisted) => {
    if (isWishlisted) {
      await removeFromWishlist(propertyId);
      setWishlistIds((prev) => prev.filter((id) => id !== propertyId));
    } else {
      await addToWishlist(propertyId);
      setWishlistIds((prev) => [...prev, propertyId]);
    }
  };

  return (
    <WishlistContext.Provider value={{ wishlistIds, toggleWishlist, loading }}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  return useContext(WishlistContext);
}
