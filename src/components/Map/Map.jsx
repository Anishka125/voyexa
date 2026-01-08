import React, { useEffect } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap,
  useMapEvents,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

/* 🔧 FIX LEAFLET DEFAULT ICON */
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

const DefaultIcon = L.icon({
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

L.Marker.prototype.options.icon = DefaultIcon;

/* 📦 MAP BOUNDS HANDLER */
const BoundsHandler = ({ setBounds }) => {
  useMapEvents({
    moveend: (event) => {
      setBounds(event.target.getBounds());
    },
  });

  return null;
};

/* 🔁 MAP VIEW UPDATER */
const ChangeView = ({ coords, selectedPlace }) => {
  const map = useMap();

  useEffect(() => {
    if (selectedPlace) {
      map.setView([selectedPlace.lat, selectedPlace.lng], 16);
    } else if (coords) {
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
  setBounds, // ✅ IMPORTANT
}) => {
  if (!coords) return null;

  return (
    <MapContainer
      center={[coords.lat, coords.lng]}
      zoom={13}
      style={{ height: "100%", width: "100%" }}
    >
      {/* BASE MAP */}
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {/* MAP EVENTS */}
      <BoundsHandler setBounds={setBounds} />

      {/* VIEW SYNC */}
      <ChangeView coords={coords} selectedPlace={selectedPlace} />

      {/* MARKERS */}
      {places?.map((place, i) => (
        <Marker
          key={place.id || i}
          position={[place.lat, place.lng]}
          eventHandlers={{
            mouseover: () => setSelectedPlace(place),
          }}
        >
          <Popup>
            <strong>{place.name}</strong>
            <br />
            {place.address}
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
};

export default Map;
