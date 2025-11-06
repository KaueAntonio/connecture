import { Box, Typography } from "@mui/material";
import useStyles from "./styles";
import { ICategorie } from "@/app/home/components/interfaces";
import { StarRate } from "@mui/icons-material";

type CategorieInfoProps = {
  target: ICategorie;
};

export default function CategorieInfo({ target }: CategorieInfoProps) {
  const styles = useStyles();

  return (
    <Box sx={styles.containerCategorieInfo}>
      <Box sx={styles.iconCategorie(target.color)}>{target.name[0]}</Box>
      <Box sx={styles.contentContainer}>
        <Box sx={styles.containerTitle}>
          <Typography sx={styles.title}>{target.name}</Typography>
          {Array.from({ length: target.rate ?? 0 }).map((_, idx) => (
            <StarRate key={idx} sx={{ color: "yellow" }} />
          ))}
        </Box>
      </Box>
    </Box>
  );
}
