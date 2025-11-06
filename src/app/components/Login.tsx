import { Box, Button, Divider, Link, Stack, TextField, Typography } from "@mui/material";
import useStyles from "./styles";

export default function Login() {
    const styles = useStyles();

    return (
        <Box sx={styles.loginRoot}>
            <Stack spacing={3.5}>
                <Typography variant="h5" align="center" fontWeight={600}>Entre na sua conta</Typography>
                <TextField sx={styles.textField} label="Endereco de Email" placeholder="Digite seu email" fullWidth />
                <TextField sx={styles.textField} label="Senha" placeholder="Digite sua senha" fullWidth type="password" />
                <Link sx={styles.link}>Esqueci minha senha</Link>
                <Button size="large" sx={styles.signinButton} variant="contained" disabled>Entrar</Button>
                <Divider>ou</Divider>
                <Button size="large" sx={styles.signupButton} variant="outlined">Cadastre-se agora</Button>
            </Stack>
        </Box>
    )
}