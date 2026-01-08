const API_KEY = "9a381eca2a9443cca25794143ed4b925";


const categories = {
  restaurants: "catering.restaurant,catering.fast_food",
  hotels: "accommodation.hotel,accommodation.motel,accommodation.hostel",
  attractions: "tourism.sights,tourism.attraction",
};

export const getPlacesData = async (type, lat, lng) => {
  const radius = 7000; // 7 km (India ke liye better)

  const url = `https://api.geoapify.com/v2/places?categories=${categories[type]}&filter=circle:${lng},${lat},${radius}&bias=proximity:${lng},${lat}&limit=50&apiKey=${API_KEY}`;

  console.log("GEOAPIFY URL 👉", url);

  try {
    const res = await fetch(url);
    const data = await res.json();
    return data.features || [];
  } catch (err) {
    console.error("Geoapify API error 👉", err);
    return [];
  }
};
