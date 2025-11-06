const useStyles = () => ({
    containerCategorieInfo: {
        backgroundColor: '#29292950',
        width: '100%',
        borderRadius: 5,
        height: '285px',
        padding: 3,
        display: 'flex',
        justifyContent: 'space-between'
    },
    title: {
        color: 'white',
        fontStyle: 'bold'
    },
    iconCategorie: (backColor: string) => ({
        backgroundColor: backColor,
        width: '80px',
        height: '80px',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        fontWeight: '600',
        fontSize: '18px',
        borderRadius: 5,
        color: 'white'
    }),
    contentContainer: {
        width: 'calc(100% - 100px)',
    },
    containerTitle: {
        display: 'flex',
        justifyContent: 'space-between'
    }
})

export default useStyles;
