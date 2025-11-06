const useStyles = () => ({
  headerRoot: (variant: "search" | "simple") => ({
    height: variant === "search" ? "80px" : "50px",
    width: "100%",
    backgroundColor: "black",
    paddingLeft: 10,
    paddingRight: 10,
    position: variant === "simple" ? "fixed" : "",
    display: "flex",
    alignItems: "center",
    justifyContent: variant === "search" ? "space-between" : "",
  }),
  loginRoot: {
    height: "480px",
    width: "428px",
    backgroundColor: "var(--color-background)",
    position: "relative",
    zIndex: 2,
    marginRight: 20,
    borderRadius: 5,
    padding: 2,
    paddingLeft: 3,
    paddingRight: 3,
  },
  link: {
    color: "rgba(20, 20, 20, .60)",
    textDecoration: "none",
    fontSize: "12px",
    fontWeight: 600,
  },
  textField: {
    "& .MuiInputBase-root": {
      borderRadius: 2,
    },
    "& .MuiInputBase-root:focus": {
      border: "1px solid rgba(20, 20, 20, .60)",
      boxShadow: "none",
      outline: "none",
      color: "black",
    },
    "& .Mui-focused .MuiInputBase-input": {
      color: "black",
      border: "1px solid rgba(20, 20, 20, .60)",
    },
    "& .Mui-focused .MuiTextField-root": {
      color: "black",
      border: "1px solid rgba(20, 20, 20, .60)",
    },
  },
  signinButton: {
    fontSize: "12px",
    fontWeight: "bold",
    color: "white",
    backgroundColor: "rgba(10, 10, 10, .90)",
    paddingTop: 1.5,
    paddingBottom: 1.5,
  },
  signupButton: {
    fontSize: "12px",
    fontWeight: "bold",
    border: "1px solid rgba(20, 20, 20, .60)",
    color: "black",
    paddingTop: 1.5,
    paddingBottom: 1.5,
  },
  containerHeaderLeftSide: {
    display: "flex",
    flexDirection: "rows",
    gap: 3,
    alignItems: "center",
  },
  search: {
    width: "450px",
    backgroundColor: "white",
    borderRadius: 2,
    // height: '45px',
    padding: 0.8,
  },
  containerMiniProfile: {
    display: "flex",
    flexDirection: "row",
    color: "white",
    alignItems: "center",
    gap: 1,
  },
  containerInsideMiniProfile: {
    display: "flex",
    flexDirection: "column",
    fontSize: "14px",
    gap: 0,
  },
  username: {
    color: "rgba(156, 163, 175, 1)",
  },
  iconButton: {
    color: "white",
    gap: "10px",
    width: "110px",
    borderRadius: 5,
    backgroundColor: "transparent",
    transition: "background 0.2s",
    "&:hover, &:active": {
      backgroundColor: "rgba(255,255,255,0.15)",
    },
  },
  rootPage: {
    width: "100%",
  },
  contentPage: {
    padding: 3,
    display: "flex",
    flexDirection: "column",
    gap: 3,
    paddingLeft: 14,
    paddingRight: 14,
  },
});

export default useStyles;
