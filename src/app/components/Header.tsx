"use client";

import { Autocomplete, Box, TextField, Typography } from "@mui/material";
import useStyles from "./styles";

import Image from "next/image";
import Logo from "@/assets/connecture-logo.png";
import MiniProfile from "./MiniProfile";
import { redirect } from "next/navigation";

type HeaderProps = {
  variant: "search" | "simple";
};

export default function Header({ variant }: HeaderProps) {
  const styles = useStyles();

  var points: number = 1;

  const handleLogo = () => redirect("/home");

  return (
    <Box sx={styles.headerRoot(variant)}>
      <Box sx={styles.containerHeaderLeftSide}>
        <Image
          width={190}
          height={24}
          src={Logo.src}
          alt="Connecture Logo"
          onClick={handleLogo}
          style={{ cursor: "pointer" }}
        />
        {variant === "search" && (
          <Autocomplete
            options={["risca faca", "inferninho augusta", "fama cafe"]}
            size="medium"
            renderInput={(params) => (
              <Box component="div" ref={params.InputProps.ref}>
                <TextField
                  sx={styles.search}
                  variant="standard"
                  {...params}
                  placeholder="Buscar por categorias, locais ou filmes"
                  slotProps={{
                    input: {
                      disableUnderline: true,
                    },
                  }}
                />
              </Box>
            )}
          />
        )}
      </Box>
      {variant === "search" && (
        <Box sx={styles.containerMiniProfile}>
          <Typography variant="subtitle2" color="">
            Pontos: {points}
          </Typography>
          <MiniProfile />
        </Box>
      )}
    </Box>
  );
}
