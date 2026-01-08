import { styled } from "@mui/material/styles";
import InputBase from "@mui/material/InputBase";

/* ---------- TOOLBAR WRAPPER ---------- */
export const ToolbarWrapper = styled("div")({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "justify",
  width: "100%",
  height: "64px",
  padding: "0 16px",
  backgroundImage: "linear-gradient(45deg, #2196F3 30%, #21CBF3 70%)",
  
});

/* ---------- SEARCH BOX ---------- */
export const Search = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  
  backgroundColor: "#ffffff",
  borderRadius: theme.shape.borderRadius,
  padding: theme.spacing(0.5, 1),
  width: "300px",
}));

/* ---------- SEARCH ICON ---------- */
export const SearchIconWrapper = styled("div")({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  color: "#bbb2b2ff",
  marginRight: "8px",
});

/* ---------- INPUT ---------- */
export const StyledInputBase = styled(InputBase)({
  color: "#675a5aff",
  width: "100%",
});
