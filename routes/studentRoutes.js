const url = require('url');

const {
    getStudents,
    getStudent,
    createStudent,
    updateStudentData,
    deleteStudentById
} = require('../controllers/studentController');

function handleRoutes(req, res) {

    const parsedUrl = url.parse(req.url, true);
    const pathname = parsedUrl.pathname;
    const method = req.method;

    const idMatch = pathname.match(/^\/students\/(.+)/);

    // GET /students
    if (pathname === '/students' && method === 'GET') {
        return getStudents(req, res);
    }

    // POST /students
    if (pathname === '/students' && method === 'POST') {
        return createStudent(req, res);
    }

    // GET /students/:id
    if (idMatch && method === 'GET') {
        return getStudent(req, res, idMatch[1]);
    }

    // PUT /students/:id
    if (idMatch && method === 'PUT') {
        return updateStudentData(req, res, idMatch[1]);
    }

    // DELETE /students/:id
    if (idMatch && method === 'DELETE') {
        return deleteStudentById(req, res, idMatch[1]);
    }

    res.writeHead(404);

    res.end(JSON.stringify({
        success: false,
        message: "Route not found"
    }));
}

module.exports = { handleRoutes };