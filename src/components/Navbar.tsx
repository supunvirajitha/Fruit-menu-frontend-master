"use client";
import React from "react";
import NextLink from "next/link";
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Badge,
  Button,
  Box,
} from "@mui/material";
import {
  FaShoppingCart,
  FaHome,
  FaUtensils,
  FaSignInAlt,
  FaUserPlus,
  FaUser,
} from "react-icons/fa";
import { useCart } from "@/context/CartContext";

const red800 = "#991b1b";

const Navbar: React.FC = () => {
  const { items } = useCart();
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const isLoggedIn = false; // Replace with real auth logic

  return (
    <AppBar
      position="fixed"
      elevation={4}
      sx={{
        background: "linear-gradient(90deg, #FFA500, #FFFF00)", // orange to yellow gradient
        color: red800,
      }}
    >
      <Toolbar sx={{ px: { xs: 2, sm: 4 } }}>
        {/* Logo/Home */}
        <NextLink href="/" passHref>
          <Box
            component="a"
            sx={{
              display: "flex",
              alignItems: "center",
              fontWeight: 700,
              textDecoration: "none",
              color: red800,
              mr: 2,
              "&:hover": { opacity: 0.8 },
            }}
          >
            <FaHome style={{ marginRight: 8 }} />
            <Typography variant="h6">Fruit Shop</Typography>
          </Box>
        </NextLink>

        <Box sx={{ flexGrow: 1 }} />

        {/* Menu */}
        <NextLink href="/menu" passHref>
          <Button
            startIcon={<FaUtensils />}
            sx={{
              color: red800,
              fontWeight: 500,
              textTransform: "none",
              mx: 1,
              "&:hover": {
                backgroundColor: "rgba(153, 27, 27, 0.1)", // semi-transparent red800
              },
            }}
          >
            Menu
          </Button>
        </NextLink>

        {/* Cart */}
        <NextLink href="/cart" passHref>
          <IconButton sx={{ color: red800, mx: 1 }}>
            <Badge badgeContent={itemCount} color="error">
              <FaShoppingCart />
            </Badge>
          </IconButton>
        </NextLink>

        {/* Auth */}
        <Box sx={{ ml: 2, display: "flex", gap: 1 }}>
          {isLoggedIn ? (
            <NextLink href="/profile" passHref>
              <Button
                startIcon={<FaUser />}
                sx={{ color: red800, textTransform: "none" }}
              >
                Profile
              </Button>
            </NextLink>
          ) : (
            <>
              <NextLink href="/login" passHref>
                <Button
                  startIcon={<FaSignInAlt />}
                  sx={{ color: red800, textTransform: "none" }}
                >
                  Login
                </Button>
              </NextLink>
              <NextLink href="/register" passHref>
                <Button
                  startIcon={<FaUserPlus />}
                  sx={{ color: red800, textTransform: "none" }}
                >
                  Register
                </Button>
              </NextLink>
            </>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
