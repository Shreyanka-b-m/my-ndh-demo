import { createClient } from "@supabase/supabase-js";

export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
);

/**
 * Returns { ids: number[], error }
 */
export async function getUserWishlistIds() {
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { ids: [], error: new Error("Not authenticated") };

  const { data, error } = await supabase
    .from("wishlists")
    .select("property_id")
    .eq("user_id", user.id);

  return { ids: data ? data.map((r) => r.property_id) : [], error };
}

export async function addToWishlist(propertyId) {
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { error: new Error("Not authenticated") };

  const { data, error } = await supabase.from("wishlists").insert([
    {
      user_id: user.id,
      property_id: propertyId,
    },
  ]);

  return { data, error };
}

export async function removeFromWishlist(propertyId) {
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { error: new Error("Not authenticated") };

  const { data, error } = await supabase
    .from("wishlists")
    .delete()
    .match({ user_id: user.id, property_id: propertyId });

  return { data, error };
}