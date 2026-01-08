import React from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Link,
} from "@mui/material";

const PlaceDetails = ({ place }) => {
  if (!place?.name) return null;

  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${place.lat},${place.lng}`;

  return (
    <Card sx={{ mb: 2 }}>
      <CardContent>
        <Typography variant="h6">{place.name}</Typography>

        {place.address && (
          <Typography variant="body2" color="text.secondary">
            {place.address}
          </Typography>
        )}

        <Typography variant="body2" sx={{ mt: 0.5 }}>
          Rating: ⭐ {place.rating}
        </Typography>

        {/* 🌐 WEBSITE OR MAP LINK */}
        <Box sx={{ mt: 1 }}>
  {place.website ? (
    <Link
      href={place.website}
      target="_blank"
      rel="noopener noreferrer"
      sx={{ display: "block", mt: 1 }}
    >
      Official Website
    </Link>
  ) : (
    <Link
      href={googleMapsUrl}
      target="_blank"
      rel="noopener noreferrer"
      sx={{ display: "block", mt: 1 }}
    >
      View on Google Maps
    </Link>
  )}
</Box>

      </CardContent>
    </Card>
  );
};

export default PlaceDetails;
