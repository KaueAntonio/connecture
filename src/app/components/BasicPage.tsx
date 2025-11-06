import { Box } from "@mui/material";
import Header from "./Header";
import useStyles from "./styles";
import { PropsWithChildren } from "react";

export default function BasePage({ children }: PropsWithChildren) {
  const styles = useStyles();

  return (
    <Box sx={styles.rootPage}>
      <Header variant="search" />
      <Box sx={styles.contentPage}>{children}</Box>
    </Box>
  );
}
