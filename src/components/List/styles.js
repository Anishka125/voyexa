import { styled } from "@mui/material/styles";
import { Box, FormControl } from "@mui/material";

export const ListContainer = styled(Box)(({ theme }) => ({
  padding: theme.spacing(3),
  
}));

export const Loading = styled(Box)(({ theme }) => ({
  height: "60vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "justify",
  
}));

export const FormControlWrapper = styled(FormControl)(({ theme }) => ({
  margin: theme.spacing(1),
  minWidth: 120,
  
}));

export const ListWrapper = styled(Box)(({ theme }) => ({
  marginTop: theme.spacing(3),
  height: "70vh",
  overflow: "auto",
  
}));
