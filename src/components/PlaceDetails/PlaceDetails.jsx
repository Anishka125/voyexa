import React, { useState } from "react";
import {
  MapPin,
  Globe,
  Star,
  ExternalLink,
  Hotel,
  Utensils,
  Camera,
  Info,
} from "lucide-react";

const GROQ_API_KEY = process.env.REACT_APP_GROQ_API_KEY;

const PlaceDetails = ({ place }) => {
  const [aboutPlace, setAboutPlace] = useState("");
  const [loading, setLoading] = useState(false);

  if (!place?.name) return null;

  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${place.lat},${place.lng}`;

  const category =
    place.categories?.join(" ").toLowerCase() || "";

  /* =========================
     RELEVANT IMAGES
  ========================= */

  const restaurantImages = [
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=900&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=900&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=900&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1551218808-94e220e084d2?w=900&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?w=900&auto=format&fit=crop",
  ];

  const hotelImages = [
    "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=900&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=900&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=900&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=900&auto=format&fit=crop",
  ];

  const attractionImages = [
    "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=900&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=900&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=900&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=900&auto=format&fit=crop",
  ];

  let images = attractionImages;

  if (
    category.includes("restaurant") ||
    category.includes("food") ||
    category.includes("catering") ||
    category.includes("cafe")
  ) {
    images = restaurantImages;
  } else if (
    category.includes("hotel") ||
    category.includes("accommodation") ||
    category.includes("hostel") ||
    category.includes("motel")
  ) {
    images = hotelImages;
  }

  const imageIndex =
    Math.abs(
      String(place.id || place.name)
        .split("")
        .reduce((sum, ch) => sum + ch.charCodeAt(0), 0)
    ) % images.length;

  const imageUrl = images[imageIndex];

  /* =========================
     CATEGORY ICON
  ========================= */

  const getCategoryIcon = () => {
    if (
      category.includes("hotel") ||
      category.includes("accommodation")
    ) {
      return <Hotel size={18} />;
    }

    if (
      category.includes("restaurant") ||
      category.includes("food") ||
      category.includes("catering") ||
      category.includes("cafe")
    ) {
      return <Utensils size={18} />;
    }

    return <Camera size={18} />;
  };

  /* =========================
     ABOUT PLACE (GROQ AI)
  ========================= */

  const handleAboutPlace = async () => {
    setLoading(true);

    try {
      const response = await fetch(
        "https://api.groq.com/openai/v1/chat/completions",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",

            Authorization: `Bearer ${GROQ_API_KEY}`,
          },

          body: JSON.stringify({
            model: "llama-3.3-70b-versatile",

            messages: [
              {
                role: "user",

                content: `
Tell me about this place in short and simple language.

Place Name: ${place.name}
Address: ${place.address}

Give:
- overview
- why famous
- speciality
- best time to visit
                `,
              },
            ],
          }),
        }
      );

      const data = await response.json();

      setAboutPlace(
        data.choices?.[0]?.message?.content ||
          "No information available."
      );
    } catch (error) {
      console.log(error);

      setAboutPlace(
        "Unable to fetch place details right now."
      );
    }

    setLoading(false);
  };

  return (
    <div className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition duration-300">
      {/* IMAGE */}
      <div className="relative">
        <img
          src={imageUrl}
          alt={place.name}
          className="w-full h-52 object-cover"
        />

        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full flex items-center gap-2 text-sm font-semibold text-slate-700 shadow">
          {getCategoryIcon()}

          <span>
            {place.categories?.[0]
              ?.split(".")
              .pop() || "Place"}
          </span>
        </div>
      </div>

      {/* CONTENT */}
      <div className="p-5">
        <div className="flex justify-between items-start gap-4">
          <h2 className="text-xl font-bold text-slate-900 leading-snug">
            {place.name}
          </h2>

          <div className="flex items-center gap-1 bg-amber-100 text-amber-700 px-3 py-1 rounded-full text-sm font-bold">
            <Star size={15} fill="currentColor" />
            {place.rating}
          </div>
        </div>

        {/* ADDRESS */}
        {place.address && (
          <div className="flex items-start gap-2 mt-4 text-slate-600">
            <MapPin
              size={18}
              className="mt-0.5 text-emerald-600"
            />

            <p className="text-sm">
              {place.address}
            </p>
          </div>
        )}

        {/* BUTTONS */}
        <div className="flex gap-3 mt-6">
          {/* MAP */}
          <a
            href={googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={
              place.website
                ? "flex-1 bg-slate-900 hover:bg-black text-white text-center py-3 rounded-2xl font-semibold transition flex items-center justify-center gap-2"
                : "w-full bg-slate-900 hover:bg-black text-white text-center py-3 rounded-2xl font-semibold transition flex items-center justify-center gap-2"
            }
          >
            <ExternalLink size={18} />
            Get Map
          </a>

          {/* WEBSITE */}
          {place.website && (
            <a
              href={place.website}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white text-center py-3 rounded-2xl font-semibold transition flex items-center justify-center gap-2"
            >
              <Globe size={18} />
              Visit Website
            </a>
          )}
        </div>

        {/* ABOUT PLACE BUTTON */}
        <button
          onClick={handleAboutPlace}
          className="w-full mt-4 bg-amber-500 hover:bg-amber-600 text-white py-3 rounded-2xl font-semibold transition flex items-center justify-center gap-2"
        >
          <Info size={18} />

          {loading ? "Loading..." : "About Place"}
        </button>

        {/* AI RESPONSE */}
        {aboutPlace && (
          <div className="mt-4 bg-slate-100 p-4 rounded-2xl text-sm text-slate-700 leading-7 whitespace-pre-line">
            {aboutPlace}
          </div>
        )}
      </div>
    </div>
  );
};

export default PlaceDetails;