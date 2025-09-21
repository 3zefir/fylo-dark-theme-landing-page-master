import {Box} from "@mui/material";
import {uiComponents} from "../data/uiComponents.ts";
import '../styles/Form.css';

const { FormTitle, FormParagraph, AquaButton } = uiComponents;

const Form = () => {
    return (
        <Box className="main__form">

            <Box className="form__header">

                <FormTitle className="header__title--form" sx={{
                    fontSize: '2rem'
                }}>Get early access today</FormTitle>
                <FormParagraph className="header__info--form" sx={{
                    width: '47em'
                }}>It only takes a minute to sign up and our free starter tier is extremely generous. If you have any
                    questions, our support team would be happy to help you.</FormParagraph>

            </Box>

            <Box className="form__footer">

                <input type="text" className="footer__input--form" placeholder='email@example.com'/>
                <AquaButton className="footer__button--form">Get Started For Free</AquaButton>

            </Box>

        </Box>
    )
}

export default Form;