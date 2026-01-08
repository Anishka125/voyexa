import React from "react";
import {
  Box,
  Typography,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  CircularProgress,
} from "@mui/material";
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
    <Box p={2}>
      <Typography variant="h5" gutterBottom>
        Places around you
      </Typography>

      {/* TYPE FILTER */}
      <FormControl fullWidth sx={{ mb: 2 }}>
        <InputLabel>Type</InputLabel>
        <Select
          value={type}
          label="Type"
          onChange={(e) => setType(e.target.value)}
        >
          <MenuItem value="restaurants">Restaurants</MenuItem>
          <MenuItem value="hotels">Hotels</MenuItem>
          <MenuItem value="attractions">Attractions</MenuItem>
        </Select>
      </FormControl>

      {/* RATING FILTER */}
      <FormControl fullWidth sx={{ mb: 2 }}>
        <InputLabel>Rating</InputLabel>
        <Select
          value={rating}
          label="Rating"
          onChange={(e) => setRating(e.target.value)}
        >
          <MenuItem value="">All</MenuItem>
          <MenuItem value={3}>Above 3.0</MenuItem>
          <MenuItem value={4}>Above 4.0</MenuItem>
        </Select>
      </FormControl>

      {/* LIST */}
      {isLoading ? (
        <CircularProgress />
      ) : (
        places?.map((place, i) => (
          <PlaceDetails
            key={place.id || i}
            place={place}
            selectedPlace={selectedPlace}
            setSelectedPlace={setSelectedPlace}
          />
        ))
      )}
    </Box>
  );
};

export default List;
