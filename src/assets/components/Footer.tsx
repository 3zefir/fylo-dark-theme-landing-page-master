import {Box} from "@mui/material";
import logoImage from "../images/logo.svg";
import locationImage from "../images/icon-location.svg";
import numberImage from "../images/icon-phone.svg";
import emailImage from "../images/icon-email.svg";
import facebookImage from "../images/icon-facebook.svg";
import twitterImage from "../images/icon-twitter.svg";
import pinterestImage from "../images/icon-pinterest.svg";
import {uiComponents} from "../data/uiComponents.ts";
import '../styles/Footer.css';

const { TypesParagraph, MenuItem } = uiComponents;

const Footer = () => {
    return (
        <Box className="main__footer">

            <Box className="footer__fylo">

                <img src={logoImage} alt="" className="fylo__image"/>

                <Box className="fylo__location">

                    <img src={locationImage} alt="" className="location__image"/>
                    <TypesParagraph className="location__info" sx={{
                        textAlign: 'left',
                        fontSize: '.95rem',
                        width: '21em',
                        lineHeight: '24px'
                    }}>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et
                        dolore magna aliqua</TypesParagraph>

                </Box>

            </Box>

            <Box className="footer__phone">

                <Box className="phone__number">

                    <img src={numberImage} alt="" className="number__image"/>
                    <TypesParagraph className="number__info" sx={{
                        ml: '-88px',
                        fontSize: '.8rem',
                        fontWeight: '350',
                        fontFamily: 'Open Sans',
                    }}>+1-543-123-4567</TypesParagraph>

                </Box>

                <Box className="phone__email">

                    <img src={emailImage} alt="" className="email__image"/>
                    <TypesParagraph className="email__info" sx={{
                        ml: '-88px',
                        fontSize: '.8rem',
                        fontWeight: '350',
                        fontFamily: 'Open Sans',
                    }}>example@fylo.com</TypesParagraph>

                </Box>

            </Box>

            <Box className="footer__about" >

                <MenuItem className="about__item" sx={{
                    fontFamily: 'Open Sans',
                    fontWeight: '300'
                }}>About Us</MenuItem>
                <MenuItem className="about__item" sx={{
                    fontFamily: 'Open Sans',
                    fontWeight: '300'
                }}>Jobs</MenuItem>
                <MenuItem className="about__item" sx={{
                    fontFamily: 'Open Sans',
                    fontWeight: '300'
                }}>Press</MenuItem>
                <MenuItem className="about__item" sx={{
                    fontFamily: 'Open Sans',
                    fontWeight: '300'
                }}>Blog</MenuItem>

            </Box>

            <Box className="footer__contact">

                <MenuItem className="contact__item" sx={{
                    fontFamily: 'Open Sans',
                    fontWeight: '300'
                }}>Contact Us</MenuItem>
                <MenuItem className="contact__item" sx={{
                    fontFamily: 'Open Sans',
                    fontWeight: '300'
                }}>Terms</MenuItem>
                <MenuItem className="contact__item" sx={{
                    fontFamily: 'Open Sans',
                    fontWeight: '300'
                }}>Privacy</MenuItem>

            </Box>

            <Box className="footer__network">

                <img src={facebookImage} alt="" className="network__image"/>
                <img src={twitterImage} alt="" className="network__image"/>
                <img src={pinterestImage} alt="" className="network__image"/>

            </Box>

        </Box>
    )
}

export default Footer;