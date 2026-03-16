const http = require('http');
const { handleRoutes } = require('./routes/studentRoutes');

const PORT = 3000;

const server = http.createServer((req, res) => {

    res.setHeader('Content-Type', 'application/json');

    handleRoutes(req, res);

});

server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});