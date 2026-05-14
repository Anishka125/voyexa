import React from "react";
import {
  Utensils,
  Hotel,
  MapPinned,
  Star,
  Loader2,
  SlidersHorizontal,
} from "lucide-react";
import PlaceDetails from "../PlaceDetails/PlaceDetails";

const List = ({
  places,
  type,
  setType,
  rating,
  setRating,
  isLoading,
  selectedPlace,
  setSelectedPlace,
}) => {
  return (
    <div className="h-full bg-slate-50 p-5 overflow-y-auto">
      <div className="mb-5">
        <p className="text-sm font-semibold text-emerald-600 flex items-center gap-2">
          <SlidersHorizontal size={17} />
          Smart Filters
        </p>

        <h2 className="text-2xl font-extrabold text-slate-900 mt-1">
          Places around you
        </h2>

        <p className="text-sm text-slate-500 mt-1">
          Found {places?.length || 0} nearby places
        </p>
      </div>

      {/* FILTERS */}
      <div className="grid grid-cols-1 gap-3 mb-6">
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="w-full bg-white border border-slate-200 rounded-2xl px-4 py-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
        >
          <option value="restaurants">🍽 Restaurants</option>
          <option value="hotels">🏨 Hotels</option>
          <option value="attractions">📍 Attractions</option>
        </select>

        <select
          value={rating}
          onChange={(e) => setRating(e.target.value)}
          className="w-full bg-white border border-slate-200 rounded-2xl px-4 py-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
        >
          <option value="">⭐ All Ratings</option>
          <option value={3}>⭐ Above 3.0</option>
          <option value={4}>⭐ Above 4.0</option>
        </select>
      </div>

      {/* STATUS */}
      {isLoading ? (
        <div className="flex flex-col items-center justify-center py-16 text-emerald-600">
          <Loader2 className="animate-spin mb-3" size={34} />
          <p className="font-semibold">Finding best places...</p>
        </div>
      ) : places?.length === 0 ? (
        <div className="bg-white rounded-3xl p-6 text-center shadow">
          <MapPinned className="mx-auto text-slate-400 mb-3" size={36} />
          <p className="font-bold text-slate-700">No places found</p>
          <p className="text-sm text-slate-500 mt-1">
            Try moving the map or changing filters.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {places?.map((place, i) => (
            <div
              key={place.id || i}
              onClick={() => setSelectedPlace(place)}
              className={`rounded-3xl transition cursor-pointer ${
                selectedPlace?.id === place.id
                  ? "ring-2 ring-emerald-500 shadow-xl"
                  : "hover:-translate-y-1 hover:shadow-xl"
              }`}
            >
              <PlaceDetails
                place={place}
                selectedPlace={selectedPlace}
                setSelectedPlace={setSelectedPlace}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default List;