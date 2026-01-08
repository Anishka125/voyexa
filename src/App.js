import React, { useEffect, useState } from "react";
import CssBaseline from "@mui/material/CssBaseline";
import Box from "@mui/material/Box";
import "leaflet/dist/leaflet.css";

import { getPlacesData } from "./api";
import Header from "./components/Header/Header";
import Map from "./components/Map/Map";
import List from "./components/List/List";

/* 🔁 Fallback city (Delhi) */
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
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // ⭐ map ↔ list sync
  const [selectedPlace, setSelectedPlace] = useState(null);

  /* =========================
     📍 USER LOCATION
     ========================= */
  useEffect(() => {
    if (!navigator.geolocation) {
      setCoords(DEFAULT_CITY);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      ({ coords: { latitude, longitude } }) => {
        setCoords({ lat: latitude, lng: longitude });
      },
      () => {
        setCoords(DEFAULT_CITY);
      }
    );
  }, []);

  /* =========================
     🌍 FETCH PLACES (BY MAP BOUNDS)
     ========================= */
  useEffect(() => {
    if (!bounds) return;

    setIsLoading(true);

    const sw = bounds.getSouthWest();
    const ne = bounds.getNorthEast();

    getPlacesData(
      type,
      sw.lat,
      sw.lng,
      ne.lat,
      ne.lng
    )
      .then((data) => {
        console.log("GEOAPIFY RAW 👉", data);

        const formatted = data.map((item, i) => ({
  id: item.properties.place_id || i,
  name: item.properties.name || "Unnamed place",
  lat: item.properties.lat,
  lng: item.properties.lon,
  address: item.properties.address_line2,
  categories: item.properties.categories,
  rating: Math.floor(Math.random() * 2) + 3,

  // 🌐 OFFICIAL WEBSITE (OSM / Geoapify)
  website:
    item.properties.website ||
    item.properties.contact?.website ||
    item.properties.url ||
    "",
}));


        setPlaces(formatted);
        setIsLoading(false);
      })
      .catch((err) => {
        console.error("API ERROR 👉", err);
        setIsLoading(false);
      });
  }, [bounds, type]);

  /* =========================
     🔍 FILTER SEARCH + RATING
     ========================= */
  useEffect(() => {
    const filtered = places.filter((p) => {
      if (search && !p.name.toLowerCase().includes(search.toLowerCase()))
        return false;
      if (rating && p.rating < rating) return false;
      return true;
    });

    setFilteredPlaces(filtered);
  }, [places, search, rating]);

  if (!coords) return <div>Loading location...</div>;

  return (
    <>
      <CssBaseline />

      {/* HEADER */}
      <Header setSearch={setSearch} />

      {/* MAIN LAYOUT */}
      <Box sx={{ display: "flex", height: "calc(100vh - 64px)" }}>
        {/* SIDE LIST */}
        <Box
          sx={{
            width: "35%",
            overflowY: "auto",
            borderRight: "1px solid #ddd",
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
            setSelectedPlace={setSelectedPlace}
          />
        </Box>

        {/* MAP */}
        <Box sx={{ width: "65%", height: "100%" }}>
          <Map
            coords={coords}
            places={filteredPlaces}
            selectedPlace={selectedPlace}
            setSelectedPlace={setSelectedPlace}
            setBounds={setBounds}   // ⭐ IMPORTANT
          />
        </Box>
      </Box>
    </>
  );
};

export default App;
