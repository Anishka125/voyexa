import React, { useEffect, useState } from "react";
import CssBaseline from "@mui/material/CssBaseline";
import Box from "@mui/material/Box";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

import { getPlacesData, searchPlaceByText } from "./api";
import Header from "./components/Header/Header";
import Map from "./components/Map/Map";
import List from "./components/List/List";

const DEFAULT_CITY = {
  lat: 28.6139,
  lng: 77.209,
};

const App = () => {
  const [coords, setCoords] = useState(null);
  const [bounds, setBounds] = useState(null);

  const [places, setPlaces] = useState([]);
  const [filteredPlaces, setFilteredPlaces] = useState([]);

  const [type, setType] = useState("restaurants");
  const [rating, setRating] = useState("");

  const [isLoading, setIsLoading] = useState(false);

  const [selectedPlace, setSelectedPlace] = useState(null);

  /* =========================
     USER LOCATION
  ========================= */
  useEffect(() => {
    if (!navigator.geolocation) {
      setCoords(DEFAULT_CITY);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      ({ coords: { latitude, longitude } }) => {
        setCoords({
          lat: latitude,
          lng: longitude,
        });
      },
      () => {
        setCoords(DEFAULT_CITY);
      }
    );
  }, []);

  /* =========================
     INITIAL BOUNDS
  ========================= */
  useEffect(() => {
    if (!coords || bounds) return;

    const initialBounds = L.latLngBounds(
      [coords.lat - 0.04, coords.lng - 0.04],
      [coords.lat + 0.04, coords.lng + 0.04]
    );

    setBounds(initialBounds);
  }, [coords, bounds]);

  /* =========================
     FORMAT PLACES
  ========================= */
  const formatPlaces = (data) => {
    return data.map((item, i) => ({
      id: item.properties.place_id || i,

      name:
        typeof item.properties.name === "string"
          ? item.properties.name
          : "Unnamed Place",

      lat: item.properties.lat,
      lng: item.properties.lon,

      address:
        item.properties.address_line2 ||
        "Address not available",

      categories: item.properties.categories || [],

      rating: Math.floor(Math.random() * 2) + 3,

      website:
        item.properties.website ||
        item.properties.contact?.website ||
        item.properties.url ||
        "",
    }));
  };

  /* =========================
     FETCH PLACES
  ========================= */
  const fetchPlacesByBounds = async (
    mapBounds,
    selectedType = type
  ) => {
    if (!mapBounds) return;

    setIsLoading(true);

    try {
      const sw = mapBounds.getSouthWest();
      const ne = mapBounds.getNorthEast();

      const data = await getPlacesData(
        selectedType,
        sw.lat,
        sw.lng,
        ne.lat,
        ne.lng
      );

      const formatted = formatPlaces(data);

      setPlaces(formatted);
      setFilteredPlaces(formatted);

      if (formatted.length > 0) {
        setSelectedPlace(formatted[0]);
      } else {
        setSelectedPlace(null);
      }
    } catch (error) {
      console.error("API ERROR 👉", error);

      setPlaces([]);
      setFilteredPlaces([]);
      setSelectedPlace(null);
    }

    setIsLoading(false);
  };

  /* =========================
     SEARCH AREA / CITY
  ========================= */
  const handleExploreSearch = async (query) => {
    const searchText = query.trim();

    document.getElementById("explore")?.scrollIntoView({
      behavior: "smooth",
    });

    if (!searchText) return;

    setIsLoading(true);

    try {
      const locationData =
        await searchPlaceByText(searchText);

      if (!locationData.length) {
        setPlaces([]);
        setFilteredPlaces([]);
        setSelectedPlace(null);
        setIsLoading(false);
        return;
      }

      const firstLocation = locationData[0];

      const searchedCoords = {
        lat: firstLocation.properties.lat,
        lng: firstLocation.properties.lon,
      };

      setCoords(searchedCoords);

      const newBounds = L.latLngBounds(
        [searchedCoords.lat - 0.04, searchedCoords.lng - 0.04],
        [searchedCoords.lat + 0.04, searchedCoords.lng + 0.04]
      );

      setBounds(null);

      setTimeout(() => {
        setBounds(newBounds);
      }, 100);
    } catch (error) {
      console.error("Search error 👉", error);

      setPlaces([]);
      setFilteredPlaces([]);
      setSelectedPlace(null);
    }

    setIsLoading(false);
  };

  /* =========================
     FETCH WHEN BOUNDS / TYPE CHANGE
  ========================= */
  useEffect(() => {
    if (!bounds) return;

    fetchPlacesByBounds(bounds, type);
  }, [bounds, type]);

  /* =========================
     FILTER RATING
  ========================= */
  useEffect(() => {
    const filtered = places.filter((p) => {
      if (
        rating &&
        Number(p?.rating) < Number(rating)
      ) {
        return false;
      }

      return true;
    });

    setFilteredPlaces(filtered);
  }, [places, rating]);

  /* =========================
     LOADING SCREEN
  ========================= */
  if (!coords) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-emerald-50 text-emerald-700 text-xl font-bold">
        Loading your location...
      </div>
    );
  }

  return (
    <>
      <CssBaseline />

      <div className="min-h-screen bg-slate-50">
        {/* HEADER */}
        <Header
          onExploreSearch={handleExploreSearch}
        />

        {/* HERO SECTION */}
        <section className="relative overflow-hidden bg-gradient-to-br from-emerald-50 via-white to-teal-100 px-6 md:px-16 py-20">
          <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="inline-block bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full font-semibold mb-5">
                AI Powered Travel Discovery
              </p>

              <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 leading-tight">
                Discover Amazing Places Around You
              </h1>

              <p className="mt-6 text-lg text-slate-600">
                Voyexa helps you explore nearby
                restaurants, hotels, attractions
                and hidden gems using smart
                location-based search.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <button
                  onClick={() =>
                    document
                      .getElementById("explore")
                      ?.scrollIntoView({
                        behavior: "smooth",
                      })
                  }
                  className="bg-emerald-600 text-white px-7 py-3 rounded-2xl shadow-lg hover:bg-emerald-700 transition"
                >
                  Explore
                </button>

                <button
                  onClick={() =>
                    document
                      .getElementById("explore")
                      ?.scrollIntoView({
                        behavior: "smooth",
                      })
                  }
                  className="border border-emerald-600 text-emerald-700 px-7 py-3 rounded-2xl hover:bg-emerald-50 transition"
                >
                  View Map
                </button>
              </div>
            </div>

            <div className="bg-white rounded-[2rem] shadow-2xl p-4">
              <img
                src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
                alt="travel"
                className="rounded-[1.5rem] h-[360px] w-full object-cover"
              />
            </div>
          </div>
        </section>

        {/* FEATURES */}
        <section className="px-6 md:px-16 py-16">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-slate-900">
            Why Choose Voyexa?
          </h2>

          <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8 mt-12">
            <div className="bg-white p-8 rounded-3xl shadow hover:shadow-xl transition">
              <h3 className="text-xl font-bold text-emerald-700">
                Smart Recommendations
              </h3>

              <p className="mt-3 text-slate-600">
                Search any area and get
                selected category places.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow hover:shadow-xl transition">
              <h3 className="text-xl font-bold text-emerald-700">
                Interactive Map
              </h3>

              <p className="mt-3 text-slate-600">
                View restaurants, hotels and
                attractions directly on map.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow hover:shadow-xl transition">
              <h3 className="text-xl font-bold text-emerald-700">
                Smart Filters
              </h3>

              <p className="mt-3 text-slate-600">
                Choose restaurant, hotel or
                attraction before searching.
              </p>
            </div>
          </div>
        </section>

        {/* MAP SECTION */}
        <section
          id="explore"
          className="px-6 md:px-16 pb-16"
        >
          <div className="mb-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
              Explore Nearby Places
            </h2>

            <p className="mt-3 text-slate-600">
              Search an area, then selected
              filter places will appear.
            </p>
          </div>

          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
            <Box
              sx={{
                display: "flex",
                height: "75vh",
                flexDirection: {
                  xs: "column",
                  md: "row",
                },
              }}
            >
              {/* LIST */}
              <Box
                sx={{
                  width: {
                    xs: "100%",
                    md: "35%",
                  },

                  height: {
                    xs: "45%",
                    md: "100%",
                  },

                  overflowY: "auto",

                  borderRight: {
                    md: "1px solid #ddd",
                  },
                }}
              >
                <List
                  places={filteredPlaces}
                  type={type}
                  setType={setType}
                  rating={rating}
                  setRating={setRating}
                  isLoading={isLoading}
                  selectedPlace={selectedPlace}
                  setSelectedPlace={
                    setSelectedPlace
                  }
                />
              </Box>

              {/* MAP */}
              <Box
                sx={{
                  width: {
                    xs: "100%",
                    md: "65%",
                  },

                  height: {
                    xs: "55%",
                    md: "100%",
                  },
                }}
              >
                <Map
                  coords={coords}
                  places={filteredPlaces}
                  selectedPlace={selectedPlace}
                  setSelectedPlace={
                    setSelectedPlace
                  }
                  setBounds={setBounds}
                />
              </Box>
            </Box>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="bg-slate-900 text-white mt-10">
          <div className="max-w-7xl mx-auto px-6 md:px-16 py-14 grid md:grid-cols-3 gap-10">
            
            {/* BRAND */}
            <div>
              <h2 className="text-3xl font-extrabold text-emerald-400">
                Voyexa
              </h2>

              <p className="mt-4 text-slate-300 leading-7">
                AI Powered Travel & Nearby Places Finder.
                Discover restaurants, hotels and attractions
                around any area with smart search and maps.
              </p>
            </div>

            {/* ABOUT */}
            <div>
              <h3 className="text-xl font-bold mb-4">
                About Us
              </h3>

              <ul className="space-y-3 text-slate-300">
                <li>✔ Smart AI Recommendations</li>
                <li>✔ Interactive Live Maps</li>
                <li>✔ Hotels & Restaurants Discovery</li>
                <li>✔ Travel Exploration Platform</li>
              </ul>
            </div>

            {/* CONTACT */}
            <div>
              <h3 className="text-xl font-bold mb-4">
                Contact Us
              </h3>

              <div className="space-y-3 text-slate-300">
                <p>📧 anishkashahdev9@gmail.com</p>
                <p>📍 Kolkata, India</p>
                <p>📞 +91 8789886172</p>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-700 py-5 text-center text-slate-400 text-sm">
            © 2026 Voyexa. All Rights Reserved.
          </div>
        </footer>
      </div>
    </>
  );
};

export default App;