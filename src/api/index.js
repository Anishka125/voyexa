const API_KEY = process.env.REACT_APP_GEOAPIFY_KEY;

const categories = {
  restaurants: "catering.restaurant,catering.fast_food,catering.cafe",
  hotels: "accommodation.hotel,accommodation.motel,accommodation.hostel",
  attractions: "tourism.sights,tourism.attraction,entertainment",
};

/* =========================
   GET NEARBY PLACES
========================= */
export const getPlacesData = async (type, swLat, swLng, neLat, neLng) => {
  const selectedCategory = categories[type] || categories.restaurants;

  const centerLng = (swLng + neLng) / 2;
  const centerLat = (swLat + neLat) / 2;

  const url = `https://api.geoapify.com/v2/places?categories=${selectedCategory}&filter=rect:${swLng},${swLat},${neLng},${neLat}&bias=proximity:${centerLng},${centerLat}&limit=50&apiKey=${API_KEY}`;

  console.log("PLACES URL 👉", url);

  try {
    const response = await fetch(url);
    const data = await response.json();

    console.log("PLACES DATA 👉", data);

    return data.features || [];
  } catch (error) {
    console.error("Geoapify API error 👉", error);
    return [];
  }
};

/* =========================
   SEARCH AREA / CITY
========================= */
export const searchPlaceByText = async (query) => {
  const url = `https://api.geoapify.com/v1/geocode/search?text=${encodeURIComponent(
    query + ", India"
  )}&limit=5&apiKey=${API_KEY}`;

  console.log("LOCATION SEARCH URL 👉", url);

  try {
    const response = await fetch(url);
    const data = await response.json();

    console.log("LOCATION SEARCH DATA 👉", data);

    return data.features || [];
  } catch (error) {
    console.error("Geoapify Search error 👉", error);
    return [];
  }
};