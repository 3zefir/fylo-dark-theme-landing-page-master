import './new-styles.css';
import {Box} from "@mui/material";
import Illustration from "../assets/components/Illustration.tsx";
import Types from "../assets/components/Types.tsx";
import Productive from "../assets/components/Productive.tsx";
import Quotes from "../assets/components/Quotes.tsx";
import Form from "../assets/components/Form.tsx";
import Footer from "../assets/components/Footer.tsx";

function App(){

  return (
    <>

        <Box className="main">

            <Illustration />
            <Types />
            <Productive />
            <Quotes />
            <Form />
            <Footer />

        </Box>

    </>
  )
}

export default App
