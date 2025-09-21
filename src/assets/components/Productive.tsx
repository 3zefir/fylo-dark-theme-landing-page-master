import {type FC, useEffect, useRef} from "react";
import {Box} from "@mui/material";
import productiveImage from "../images/illustration-stay-productive.png";
import arrowImage from "../images/icon-arrow.svg";
import {uiComponents} from "../data/uiComponents.ts";
//@ts-ignore
import Scrollreveal from 'scrollreveal';
import '../styles/Productive.css';

const { ProductiveTitle, ProductiveParagraph, ProductiveAnchor } = uiComponents;

const Productive: FC = () => {
    const productiveImageRef = useRef(null);
    const productiveContentRef = useRef(null);

    useEffect(() => {
        const sr = Scrollreveal({
            reset: true,
            distance: '250px'
        })

        sr.reveal(productiveImageRef.current, {
            origin: 'left',
            duration: 1500,
        })

        sr.reveal(productiveContentRef.current, {
            origin: 'right',
            duration: 1500,
        })
    }, []);

    return (
        <Box className="main__productive">

            <Box className="productive__header" ref={productiveImageRef}>

                <img src={productiveImage} alt="" className="header__image--productive"/>

            </Box>

            <Box className="productive__content" ref={productiveContentRef}>

                <ProductiveTitle className="content__title--productive">Stay productive, wherever you are</ProductiveTitle>
                <Box className="content__paragraphs">
                    <ProductiveParagraph className="content__info--productive" sx={{
                        mt: '19px',
                    }}>Never let location be an issue when accessing your files. Fylo has you covered for all of your file
                        storage needs.</ProductiveParagraph>
                    <ProductiveParagraph className="content__info--productive" sx={{
                        mt: '16px',
                    }}>Securely share files and folders with friends, family and colleagues for live collaboration. No email
                        attachments required.</ProductiveParagraph>
                </Box>
                <ProductiveAnchor className="content__link--productive" sx={{
                    mt: '23px',
                    ml: '-1px'
                }}>See how Fylo works <img src={arrowImage} alt="" className="productive--arrow" /></ProductiveAnchor>

            </Box>

        </Box>
    )
}

export default Productive;