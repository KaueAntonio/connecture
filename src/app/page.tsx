"use client"

import React from "react";
import { SessionProvider } from "next-auth/react"
import { Box } from "@mui/material";
import useStyles from "./styles";
import BackImg from "@/assets/cinema-login-hero.jpg";
import Header from "./components/Header";
import Login from "./components/Login";

export default function Home() {
  const styles = useStyles();

  const isAuthenticated = false;

  if (isAuthenticated) return null;

  return (
    <SessionProvider>
      <Header variant="simple"/>
      <Box sx={styles.root(BackImg.src)}>
        <Login />
      </Box>
    </SessionProvider>
  );
}
