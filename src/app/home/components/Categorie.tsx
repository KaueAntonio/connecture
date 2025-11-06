"use client";

import { Box, Stack, Typography } from "@mui/material";
import { ICategorie } from "./interfaces";
import useStyles from "./styles";
import Image from "next/image";

type CategorieProps = {
  target: ICategorie;
  isAnimated?: boolean;
};

export default function Categorie({ target, isAnimated = false }: CategorieProps) {
  const styles = useStyles();

  return (
    <Box sx={styles.containerCategorie(isAnimated)}>
      <Box sx={styles.categorie(target.color)}>
        <Image src={target.icon} width={100} height={100} alt={target.name} />
      </Box>
      <Typography>{target.name}</Typography>
    </Box>
  );
}
