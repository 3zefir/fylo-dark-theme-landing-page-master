import {type FC, useEffect, useRef} from 'react';
import {Box} from "@mui/material";
import SatishImage from "../images/profile-1.jpg";
import BruceImage from "../images/profile-2.jpg";
import IvaImage from "../images/profile-3.jpg";
import {uiComponents} from "../data/uiComponents.ts";
//@ts-ignore
import Scrollreveal from 'scrollreveal';
import '../styles/Quotes.css';

const { TypesParagraph, AvatarName, AvatarInfo } = uiComponents;

const Quotes: FC = () => {
    const firstQuoteRef = useRef(null);
    const secondQuoteRef = useRef(null);
    const thirdQuoteRef = useRef(null);

    useEffect(() => {
        const sr = Scrollreveal({
            reset: true,
            distance: '250px'
        })

        sr.reveal(firstQuoteRef.current, {
            origin: 'bottom',
            duration: 1500,
        })

        sr.reveal(secondQuoteRef.current, {
            origin: 'bottom',
            duration: 1500,
            delay: 250
        })

        sr.reveal(thirdQuoteRef.current, {
            origin: 'bottom',
            duration: 1500,
            delay: 500
        })
    }, []);
    return (
        <Box className="main__quotes">

            <Box className="quotes__magnitude" ref={firstQuoteRef}>

                <Box className="magnitude__header">

                    <TypesParagraph className="header__info--magnitude" sx={{
                        textAlign: 'left',
                        width: '22.3em',
                        ml: '26px',
                        fontSize: '.87rem',
                        letterSpacing: '.7px',
                        fontWeight: '250'
                    }}>Fylo has improved our team productivity by an order of magnitude. Since making the switch our team has
                        become a well-oiled collaboration machine.</TypesParagraph>

                </Box>

                <Box className="magnitude__footer">

                    <img src={SatishImage} alt="" className="footer__image--magnitude"/>
                    <AvatarName className="footer__title--magnitude" sx={{
                        ml: '32px',
                    }}>Satish Patel</AvatarName>
                    <AvatarInfo className="footer__info--magnitude" sx={{
                        ml: '33px',
                        mt: '3px'
                    }}>Founder & CEO, Huddle</AvatarInfo>

                </Box>

            </Box>

            <Box className="quotes__magnitude" ref={secondQuoteRef}>

                <Box className="magnitude__header">

                    <TypesParagraph className="header__info--magnitude" sx={{
                        textAlign: 'left',
                        width: '22.3em',
                        ml: '26px',
                        fontSize: '.87rem',
                        letterSpacing: '.7px',
                        fontWeight: '250'
                    }}>Fylo has improved our team productivity by an order of magnitude. Since making the switch our team has
                        become a well-oiled collaboration machine.</TypesParagraph>

                </Box>

                <Box className="magnitude__footer">

                    <img src={BruceImage} alt="" className="footer__image--magnitude"/>
                    <AvatarName className="footer__title--magnitude" sx={{
                        ml: '32px',
                    }}>Bruce McKenzie</AvatarName>
                    <AvatarInfo className="footer__info--magnitude" sx={{
                        ml: '33px',
                        mt: '1px',
                        fontSize: '.52rem'
                    }}>Founder & CEO, Huddle</AvatarInfo>

                </Box>

            </Box>

            <Box className="quotes__magnitude" ref={thirdQuoteRef}>

                <Box className="magnitude__header">

                    <TypesParagraph className="header__info--magnitude" sx={{
                        textAlign: 'left',
                        width: '22.3em',
                        ml: '26px',
                        fontSize: '.87rem',
                        letterSpacing: '.7px',
                        fontWeight: '250'
                    }}>Fylo has improved our team productivity by an order of magnitude. Since making the switch our team has
                        become a well-oiled collaboration machine.</TypesParagraph>

                </Box>

                <Box className="magnitude__footer">

                    <img src={IvaImage} alt="" className="footer__image--magnitude"/>
                    <AvatarName className="footer__title--magnitude" sx={{
                        ml: '32px',
                    }}>Iva Boyd</AvatarName>
                    <AvatarInfo className="footer__info--magnitude" sx={{
                        ml: '33px',
                        mt: '1px',
                        fontSize: '.52rem'
                    }}>Founder & CEO, Huddle</AvatarInfo>

                </Box>

            </Box>

        </Box>
    )
}

export default Quotes;