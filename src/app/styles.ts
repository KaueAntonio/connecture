const useStyles = () => ({
    root: (path?: string) => ({
        display: "flex",
        alignItems: "center",
        justifyContent: "right",
        width: "100vw",
        height: "100%",
        backgroundImage: path ? `url(${path})` : undefined,
        backgroundRepeat: "no-repeat",
        backgroundSize: path ? "60%" : undefined,
        backgroundPosition: path ? "left center" : undefined,
        padding: 4.5,
        boxShadow: path ? "inset -920px 0 70px -20px rgb(20, 20, 20)" : undefined,
    }),
})

export default useStyles;