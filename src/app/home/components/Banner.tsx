'use client'

import { Box } from "@mui/material";
import useStyles from "./styles";
import Vangog from '@/assets/vangog.jpg'

export default function Banner() {
    const styles = useStyles();

    return (
        <Box sx={styles.banner(Vangog.src)}>

        </Box>
    )
}