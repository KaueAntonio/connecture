"use client";

import BasePage from "@/app/components/BasicPage";
import "@/app/globals.css";
import { Grid, Stack, Typography } from "@mui/material";
import { useParams } from "next/navigation";
import useStyles from "./styles";
import { categories, institutions } from "@/app/home/components/mocks";
import CategorieInfo from "./components/categorieInfo";

export default function Categorie() {
  var { categorieName } = useParams();

  const styles = useStyles();

  return (
    <BasePage>
      <Stack direction={"row"} alignItems={"center"}>
        <Typography sx={styles.title} variant="h4">
          {categorieName}
        </Typography>
        <Typography sx={styles.subtitle}>• 5 encontrados</Typography>
      </Stack>
      <Grid container spacing={2}>
        {institutions.map((c) => 
          <Grid size={{ lg: 4, md: 6, sm: 12 }}>
            <CategorieInfo key={c.id} target={c} />
          </Grid>
        )}
      </Grid>
    </BasePage>
  );
}
