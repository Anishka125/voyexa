import React, { useEffect } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

/* CUSTOM EMOJI MARKER */
const createCustomIcon = (place, isSelected) => {
  const category = place.categories?.join(" ").toLowerCase() || "";

  let emoji = "📍";

  if (
    category.includes("restaurant") ||
    category.includes("food") ||
    category.includes("catering")
  ) {
    emoji = "🍽️";
  } else if (
    category.includes("hotel") ||
    category.includes("accommodation")
  ) {
    emoji = "🏨";
  } else if (
    category.includes("tourism") ||
    category.includes("attraction")
  ) {
    emoji = "📸";
  }

  return L.divIcon({
    html: `
      <div style="
        width: ${isSelected ? "46px" : "38px"};
        height: ${isSelected ? "46px" : "38px"};
        background: white;
        border: ${isSelected ? "3px solid #10b981" : "2px solid #0f172a"};
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: ${isSelected ? "24px" : "20px"};
        box-shadow: 0 10px 25px rgba(0,0,0,0.25);
      ">
        ${emoji}
      </div>
    `,
    className: "",
    iconSize: [46, 46],
    iconAnchor: [23, 23],
  });
};

/* MAP VIEW CHANGE */
const ChangeView = ({ coords, selectedPlace }) => {
  const map = useMap();

  useEffect(() => {
    if (selectedPlace?.lat && selectedPlace?.lng) {
      map.setView([selectedPlace.lat, selectedPlace.lng], 15);
    } else if (coords?.lat && coords?.lng) {
      map.setView([coords.lat, coords.lng], 13);
    }
  }, [coords, selectedPlace, map]);

  return null;
};

const Map = ({
  coords,
  places,
  selectedPlace,
  setSelectedPlace,
}) => {
  if (!coords) return null;

  return (
    <div className="h-full w-full relative">
      <MapContainer
        center={[coords.lat, coords.lng]}
        zoom={13}
        style={{ height: "100%", width: "100%" }}
        zoomControl={true}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <ChangeView coords={coords} selectedPlace={selectedPlace} />

        {/* SEARCHED AREA MARKER */}
        <Marker
          position={[coords.lat, coords.lng]}
          icon={L.divIcon({
            html: `
              <div style="
                width: 44px;
                height: 44px;
                background: #10b981;
                border: 4px solid white;
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                color: white;
                font-weight: bold;
                box-shadow: 0 10px 25px rgba(0,0,0,0.3);
              ">
                📍
              </div>
            `,
            className: "",
            iconSize: [44, 44],
            iconAnchor: [22, 22],
          })}
        >
          <Popup>
            <strong>Selected Area</strong>
          </Popup>
        </Marker>

        {/* PLACE MARKERS */}
        {places?.map((place, i) => {
          const isSelected = selectedPlace?.id === place.id;

          if (!place.lat || !place.lng) return null;

          return (
            <Marker
              key={place.id || i}
              position={[place.lat, place.lng]}
              icon={createCustomIcon(place, isSelected)}
              eventHandlers={{
                click: () => setSelectedPlace(place),
              }}
            >
              <Popup>
                <div style={{ minWidth: "180px" }}>
                  <strong>{place.name}</strong>
                  <br />
                  <span>{place.address}</span>
                  <br />
                  <span>⭐ {place.rating}</span>
                </div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>

      <div className="absolute top-5 left-5 z-[999] bg-white/90 backdrop-blur-md px-4 py-3 rounded-2xl shadow-lg">
        <p className="text-sm font-bold text-slate-800">
          📍 {places?.length || 0} places found
        </p>
      </div>
    </div>
  );
};

export default Map;