import {type FC} from 'react';
import {Box} from "@mui/material";
import logoImage from "../images/logo.svg";
import illustrationImage from "../images/illustration-intro.png";
import {uiComponents} from "../data/uiComponents.ts";
import '../styles/Illustartion.css'

const { LogoItem, IllusTitle, IllusParagraph, IllusButton } = uiComponents;

const Illustration: FC = () => {
    return (
        <Box className="main__illustration">

            <Box className="illustration__header">

                <Box className="header__logo">

                    <img src={logoImage} alt="" className="logo__image"/>

                </Box>

                <Box className="header__menu--illustration">

                    <LogoItem className="menu__item">Features</LogoItem>
                    <LogoItem className="menu__item">Team</LogoItem>
                    <LogoItem className="menu__item">Sign In</LogoItem>

                </Box>

            </Box>

            <Box className="illustration__content">

                <img src={illustrationImage} alt="" className="content__image--illustration"/>
                <IllusTitle className="content__title--illustration">All your files in one secure location, accessible anywhere.</IllusTitle>
                <IllusParagraph className="content__info--illustration" sx={{marginBottom: '-5px'}}>Fylo stores all your most important files in one secure location. Access them wherever
                    you need, share and collaborate with friends family, and co-workers.</IllusParagraph>
                <IllusButton className="content__button--illustration">Get Started</IllusButton>


            </Box>

        </Box>
    )
}

export default Illustration;