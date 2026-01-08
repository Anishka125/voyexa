import React from "react";
import { AppBar, Typography, Box } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";

import {
  ToolbarWrapper,
  Search,
  SearchIconWrapper,
  StyledInputBase,
} from "./styles";

const Header = ({ setSearch }) => {
  return (
    <AppBar position="static">
      <ToolbarWrapper>
        <Typography display="flex" alignItems="center" variant="h4" component="h3">
         <b>Voyexa</b>
        </Typography>

        <Box display="flex" alignItems="center">
          <Typography variant="h5" sx={{ mr: 2 }}>
            <i>Explore new places</i>
          </Typography>

          <Search>
            <SearchIconWrapper>
              <SearchIcon />
            </SearchIconWrapper>

            <StyledInputBase
              placeholder="Search places..."
              inputProps={{ "aria-label": "search" }}
              onChange={(e) => setSearch(e.target.value)}
            />
          </Search>
        </Box>
      </ToolbarWrapper>
    </AppBar>
  );
};

export default Header;
