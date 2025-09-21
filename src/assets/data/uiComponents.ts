import {Button, styled, Typography} from "@mui/material";

export const uiComponents = {
    LogoItem: styled(Typography)({
        color: 'hsl(0, 0%, 100%)',
        fontWeight: '100',
        fontFamily: 'Raleway',
        fontSize: '1rem',

        '@media screen and (max-width: 67em)': {
            fontSize: '.7rem'
        }
    }),
    IllusTitle: styled(Typography)({
        color: 'hsl(0, 0%, 100%)',
        textAlign: 'center',
        fontFamily: 'Raleway',
        fontSize: '2.47rem',
        fontWeight: '600',
        width: '22em',
        margin: 'auto',

        '@media screen and (max-width: 67em)': {
            fontSize: '1.7rem',
            width: '14em'
        }
    }),
    IllusParagraph: styled(Typography)({
        color: 'hsl(0, 0%, 100%)',
        textAlign: 'center',
        fontFamily: 'Raleway',
        fontSize: '1.21rem',
        width: '31em',
        margin: 'auto',
        letterSpacing: '.3px',
        lineHeight: '30px',

        '@media screen and (max-width: 67em)': {
            fontSize: '.9rem',
            width: '22em',
            lineHeight: '23px'
        }
    }),

    IllusButton: styled(Button)({
        color: 'hsl(0, 0%, 100%)',
        backgroundImage: 'linear-gradient(to left, hsl(198, 60%, 50%), hsl(176, 68%, 64%))',
        fontFamily: 'Raleway',
        textTransform: 'capitalize',
        fontSize: '.96rem',
        width: '18.1em',
        height: '3.7em',
        fontWeight: '650',
        margin: 'auto',
        alignItems: 'center',
        borderRadius: '30px',
        letterSpacing: '.3px',
        cursor: 'pointer',

        '@media screen and (max-width: 67em)': {
            fontSize: '.8rem',
            width: '17em',
            height: '3.5em',
            lineHeight: '23px'
        }
    }),
    TypesTitle: styled(Typography)({
        color: 'hsl(0, 0%, 100%)',
        fontFamily: 'Raleway',
        fontSize: '1.2rem',
        fontWeight: '600',
        textAlign: 'center',
        letterSpacing: '.4px',
    }),
    FormTitle: styled(Typography)({
        color: 'hsl(0, 0%, 100%)',
        fontFamily: 'Raleway',
        fontSize: '1.2rem',
        fontWeight: '600',
        textAlign: 'center',
        letterSpacing: '.4px',

        '@media screen and (max-width: 67em)': {
            fontSize: '1rem'
        }
    }),
    FormParagraph: styled(Typography)({
        color: 'hsl(0, 0%, 100%)',
        textAlign: 'center',
        fontFamily: 'Raleway',
        fontSize: '.83rem',
        width: '26.5em',
        fontWeight: '150',
        margin: 'auto',
        letterSpacing: '.6px',

        '@media screen and (max-width: 67em)': {
            fontSize: '.7rem',
            width: '20em'
        }
    }),
    ProductiveTitle: styled(Typography)({
        color: 'hsl(0, 0%, 100%)',
        fontFamily: 'Raleway',
        fontWeight: '600',
        width: '10em',
        textAlign: 'left',
        fontSize: '2.5rem',
        lineHeight: '51px',
        letterSpacing: '.4px',

        '@media screen and (max-width: 67em)': {
            fontSize: '1.1rem',
            lineHeight: '20px',
            letterSpacing: '.4px',
            width: '30em',
            marginLeft: '20px'
        }
    }),
    ProductiveParagraph: styled(Typography)({
        color: 'hsl(0, 0%, 100%)',
        fontFamily: 'Raleway',
        textAlign: 'left',
        width: '39em',
        fontSize: '.92rem',
        fontWeight: '400',
        margin: 'auto',
        lineHeight: '25px',
        letterSpacing: '.6px',

        '@media screen and (max-width: 67em)': {
            fontSize: '.6rem',
            lineHeight: '20px',
            letterSpacing: '.4px',
            width: '35em'
        }
    }),
    TypesParagraph: styled(Typography)({
        color: 'hsl(0, 0%, 100%)',
        textAlign: 'center',
        fontFamily: 'Raleway',
        fontSize: '.83rem',
        width: '26.5em',
        fontWeight: '150',
        margin: 'auto',
        letterSpacing: '.6px',

        '@media screen and (max-width: 67em)': {
            fontSize: '.75rem'
        }
    }),
    ProductiveAnchor: styled(Typography)({
        color: 'hsl(176, 68%, 64%)',
        width: '11.1em',
        borderBottom: '1px solid hsl(176, 68%, 64%)',
        fontFamily: 'Raleway',
        fontSize: '.95rem',
        paddingBottom: '3px',


        '@media screen and (max-width: 67em)': {
            fontSize: '.8rem',
            letterSpacing: '.4px',
            width: '11.8em',
            marginLeft: '20px'
        }
    }),
    AvatarName: styled(Typography)({
        color: 'white',
        fontSize: '.68rem',
        fontFamily: 'Open Sans',
        letterSpacing: '.4px'
    }),
    AvatarInfo: styled(Typography)({
        color: 'white',
        fontSize: '.45rem',
        letterSpacing: '.4px',
        fontWeight: '50',
        fontFamily: 'Raleway',
    }),
    AquaButton: styled(Button)({
        fontFamily: 'Raleway',
        color: 'white',
        backgroundColor: 'hsl(176, 54%, 60%)',
        fontSize: '.8rem',
        textTransform: 'capitalize',
        marginTop: '-3px',
        borderRadius: '30px',
        height: '3.9em',
        width: '15.7em',
        marginLeft: '30px',


        '@media screen and (max-width: 67em)': {
            marginLeft: '0',
            margin: 'auto',
            width: '21em'
        }
    }),
    MenuItem: styled(Typography)({
        color: 'white'
    })
}