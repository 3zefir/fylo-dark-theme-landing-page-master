import {type FC, useEffect, useRef} from 'react';
import {Box} from "@mui/material";
import accessImage from "../images/icon-access-anywhere.svg";
import securityImage from "../images/icon-security.svg";
import collaborationImage from "../images/icon-collaboration.svg";
import fileImage from "../images/icon-any-file.svg";
//@ts-ignore
import Scrollreveal from 'scrollreveal';
import {uiComponents} from "../data/uiComponents.ts";
import '../styles/Types.css';

const { TypesTitle, TypesParagraph } = uiComponents;

const Types: FC = () => {
    const firstTypeRef = useRef(null);
    const secondTypeRef = useRef(null);
    const thirdTypeRef = useRef(null);
    const fourthTypeRef = useRef(null);

    useEffect(() => {
        const sr = Scrollreveal({
            reset: true,
            distance: '350px'
        })

        sr.reveal(firstTypeRef.current, {
            origin: 'left',
            duration: 1500,
        })

        sr.reveal(secondTypeRef.current, {
            origin: 'right',
            duration: 1500,
        })

        sr.reveal(thirdTypeRef.current, {
            origin: 'left',
            duration: 1500,
            delay: 250
        })

        sr.reveal(fourthTypeRef.current, {
            origin: 'right',
            duration: 1500,
            delay: 250
        })
    }, []);

    return (
        <Box className="main__types">

            <Box className="types__access types__item" ref={firstTypeRef}>

                <img src={accessImage} alt="" className="access__image" style={{margin: 'auto', width: '5.1em', display: 'flex'}}/>
                <TypesTitle className="access__title" sx={{
                    mt: '26px'
                }}>Access your files, anywhere</TypesTitle>
                <TypesParagraph className="access__info" sx={{
                    mt: '9px'
                }}>The ability to use a smartphone, tablet, or computer to access your account means your
                    files follow you everywhere.</TypesParagraph>

            </Box>

            <Box className="types__security types__item" ref={secondTypeRef}>

                <img src={securityImage} alt="" className="security__image"  style={{margin: 'auto', width: '4.2em', display: 'flex'}}/>
                <TypesTitle className="security__title" sx={{
                    mt: '23px'
                }}>Security you can trust</TypesTitle>
                <TypesParagraph className="security__info" sx={{
                    mt: '7px',
                    width: '29em'
                }}>2-factor authentication and user-controlled encryption are just a couple of the security
                    features we allow to help secure your files.</TypesParagraph>

            </Box>

            <Box className="types__collaboration types__item" ref={thirdTypeRef}>

                <img src={collaborationImage} alt="" className="collaboration__image"  style={{margin: 'auto', width: '5.4em', display: 'flex'}}/>
                <TypesTitle className="collaboration__title" sx={{
                    mt: '30px'
                }}>Real-time collaboration</TypesTitle>
                <TypesParagraph className="collaboration__info" sx={{
                    mt: '7px',
                    width: '30em'
                }}>Securely share files and folders with friends, family and colleagues for live collaboration.
                    No email attachments required.</TypesParagraph>

            </Box>

            <Box className="types__file types__item" ref={fourthTypeRef}>

                <img src={fileImage} alt="" className="file__image"  style={{margin: 'auto', width: '5.75em', display: 'flex'}}/>
                <TypesTitle className="file__title" sx={{
                    mt: '32px'
                }}>Store any type of file</TypesTitle>
                <TypesParagraph className="file__info" sx={{
                    mt: '7px'
                }}>Whether you're sharing holidays photos or work documents, Fylo has you covered allowing for all
                    file types to be securely stored and shared.</TypesParagraph>

            </Box>

        </Box>
    )
}

export default Types;