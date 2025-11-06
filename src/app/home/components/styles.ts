import { darkenColor } from "@/shared/functions";

const useStyles = () => ({
  categorie: (bgColor: string) => ({
    width: "162px",
    height: "162px",
    backgroundColor: bgColor,
    "&:hover": {
      backgroundColor: darkenColor(bgColor, 0.1),
      cursor: "pointer",
    },
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 3,
  }),
  icon: {
    width: "48px",
    height: "48px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    "& svg": {
      width: "100%",
      height: "100%",
    },
  },
  imageInstitution: {
    width: "50%",
  },
  banner: (src: string) => ({
    height: "380px",
    width: "100%",
    borderRadius: 5,
    overflow: "hidden",
    position: "relative",
    backgroundImage: `url(${src})`,
    backgroundPosition: "center",
    //backgroundSize: "80%",
    transition: "transform 0.3s",
    "&:hover": {
      cursor: "pointer",
      transform: "scale(1.03)",
    },
  }),
  containerCategorie: (isAnimated: boolean) => {
    var defaultStyles = {
      display: "flex",
      alignItems: "center",
      flexDirection: "column",
    };

    var animatedStyles = {
        transition: "transform 0.2s",
    "&:hover": {
      transform: "scale(1.04)",
    },
    }

    return isAnimated ? { ...defaultStyles, ...animatedStyles } : defaultStyles;
  }
});

export default useStyles;
