"use client";

import { Grid, Stack, Typography } from "@mui/material";
import useStyles from "./styles";
import LocalMoviesIcon from "@mui/icons-material/LocalMovies";
import TheaterComedyIcon from "@mui/icons-material/TheaterComedy";
import MuseumIcon from "@mui/icons-material/Museum";
import MicIcon from "@mui/icons-material/Mic";
import SportsSoccerIcon from "@mui/icons-material/SportsSoccer";
import { ICategorie } from "./interfaces";
import Categorie from "./Categorie";
import Banner from "./Banner";
import { categories, institutions } from "./mocks";



export default function HomeContent() {
  const styles = useStyles();

  return (
    <Stack>
      <Banner />
      <Typography margin={1} color="white" variant="h5">
        Categorias
      </Typography>
      <Grid container gap={3}>
        {categories.map((c) => {
          return (
            <Grid
              size={{
                lg: 2,
                xl: 1.1,
                md: 2.6,
                sm: 3,
                xs: 4,
              }}
              key={c.id}
              sx={{ color: "white" }}
            >
              <Categorie target={c} isAnimated/>
            </Grid>
          );
        })}
      </Grid>
      <Typography margin={1} color="white" variant="h5">
        Locais
      </Typography>
      <Grid container gap={3}>
        {institutions.map((c) => {
          return (
            <Grid
              size={{
                lg: 2,
                xl: 1.1,
                md: 2.6,
                sm: 3,
                xs: 4,
              }}
              key={c.id}
              sx={{ color: "white" }}
            >
              <Categorie target={c} />
            </Grid>
          );
        })}
      </Grid>
    </Stack>
  );
}
