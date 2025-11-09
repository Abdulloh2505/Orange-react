import React from "react";
import "../css/app.css";
import { Box, Button, Container, Stack, Typography } from "@mui/material";


function App() {
  return <Container maxWidth="sm">
    <Stack flexDirection={"column"}>
     <Box sx={{my: 4}}></Box>
     <Typography variant="h4" component={"h4"}>
      Creat React App on TypeScript with REDUX 
     </Typography>
     <Button variant="contained">Contained</Button>
    </Stack>

  </Container>;
}

export default App;





