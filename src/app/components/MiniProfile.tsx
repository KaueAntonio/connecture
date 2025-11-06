import { Avatar, Box, IconButton, Stack, Typography } from "@mui/material";
import useStyles from "./styles";

export default function MiniProfile() {
  const styles = useStyles();

  return (
    <Box>
      <Stack direction={"row"}>
        <IconButton sx={styles.iconButton}>
          <Avatar />
          <Box sx={styles.containerInsideMiniProfile}>
            <Typography>Perfil</Typography>
            <Typography sx={styles.username}>Kaue</Typography>
          </Box>
        </IconButton>
      </Stack>
    </Box>
  );
}
