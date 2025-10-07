import React from "react";

import { Link } from "react-router-dom";

import Sidebar from "./sidebar";

import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import CssBaseline from "@mui/material/CssBaseline";
import Divider from "@mui/material/Divider";
import Drawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import MenuIcon from "@mui/icons-material/Menu";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
// {/* light/dark mode */}
import DarkModeIcon from "@mui/icons-material/DarkMode";

import DarkLightMode from "./darkLightMode";

// import { createTheme } from '@mui/material/styles';
// import type {} from '@mui/x-data-grid/themeAugmentation';

//         {/* light/dark mode */}
// const theme = createTheme({
//   colorSchemes: {
//     light: {
//       palette: {
//         DataGrid: {
//           bg: '#f8fafc',
//           pinnedBg: '#f1f5f9',
//           headerBg: '#eaeff5',
//         },
//       },
//     },
//     dark: {
//       palette: {
//         DataGrid: {
//           bg: '#334155',
//           pinnedBg: '#293548',
//           headerBg: '#1e293b',
//         },
//       },
//     },
//   },
// });

const drawerWidth = 240;
const navItems = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Contact", path: "/contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const handleDrawerToggle = () => {
    setMobileOpen((prevState) => !prevState);
  };

  const drawer = (
    <Box onClick={handleDrawerToggle} sx={{ textAlign: "center" }}>
      <Typography variant="h6" sx={{ my: 2 }}>
        TrendyMart
      </Typography>
      <Divider />
      <List>
        {navItems.map((item) => (
          <ListItem key={item.label} disablePadding>
            <ListItemButton
              key={item.label}
              component={Link}
              to={item.path}
              sx={{
                textAlign: "center",
                color: "white",
                "&:hover": {
                  bgcolor: "#e14e2d",
                  color: "none",
                },
                borderRadius: "6px",
              }}
            >
              <ListItemText primary={item.label} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    <Box sx={{ display: "flex" }}>
      <CssBaseline />
      <AppBar
        component="nav"
        sx={{
          margin: 0,
          padding: 0,
          backgroundColor: "#ff5733",
        }}
      >
        <Toolbar>
          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ mr: 2, display: { sm: "none" } }}
          ></IconButton>

          {/* side bar button */}
          <Sidebar />

          {/* Amera Store على الشمال */}
          <Typography
            variant="h6"
            component="div"
            sx={{ display: { xs: "block", sm: "block" } }}
          >
            TrendyMart
          </Typography>

          {/* dark / light mode */}
          <DarkLightMode />

          {/* الأزرار على اليمين */}
          <Box sx={{ display: { xs: "none", sm: "block" }, ml: "auto" }}>
            {navItems.map((item) => (
              <Button
                key={item.label}
                component={Link}
                to={item.path}
                sx={{
                  color: "#fff",
                  "&:hover": {
                    backgroundColor: "#e14e2d",
                    color: "#fff",
                  },
                }}
              >
                {item.label}
              </Button>
            ))}

            {/* light/dark mode */}
            {/* <Button sx={{width:"20px", fontSize:"14px" }}>
        <I class="fa-solid fa-arrows-rotate"></I></Button>  */}
          </Box>
        </Toolbar>
      </AppBar>

      <Box component="main" sx={{ width: "100%" }}>
        <Toolbar />
      </Box>
    </Box>
  );
}
