const express = require('express');
const app = express();
const port = 3000;

app.get('/user', (req, res) => {
    res.send('Welcome to the User Service!');
});

app.get('/health', (req, res) => {
    res.send('Health check endpoint hit Server 1');
});

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});