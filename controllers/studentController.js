const {
    getAllStudents,
    getStudentById,
    addStudent,
    updateStudent,
    deleteStudent
} = require('../models/studentModel');

const { validateStudent } = require('../utils/validator');


// GET /students
function getStudents(req, res) {

    const students = getAllStudents();

    res.writeHead(200);

    res.end(JSON.stringify({
        success: true,
        data: students
    }));
}


// GET /students/:id
function getStudent(req, res, id) {

    const student = getStudentById(id);

    if (!student) {
        res.writeHead(404);

        return res.end(JSON.stringify({
            success: false,
            message: "Student not found"
        }));
    }

    res.writeHead(200);

    res.end(JSON.stringify({
        success: true,
        data: student
    }));
}


// POST /students
function createStudent(req, res) {

    let body = '';

    req.on('data', chunk => {
        body += chunk.toString();
    });

    req.on('end', () => {

        const data = JSON.parse(body);

        const error = validateStudent(data);

        if (error) {
            res.writeHead(400);

            return res.end(JSON.stringify({
                success: false,
                message: error
            }));
        }

        const newStudent = {
            id: Date.now().toString(),
            ...data
        };

        addStudent(newStudent);

        res.writeHead(201);

        res.end(JSON.stringify({
            success: true,
            data: newStudent
        }));

    });

}


// PUT /students/:id
function updateStudentData(req, res, id) {

    let body = '';

    req.on('data', chunk => {
        body += chunk.toString();
    });

    req.on('end', () => {

        const data = JSON.parse(body);

        const updated = updateStudent(id, data);

        if (!updated) {

            res.writeHead(404);

            return res.end(JSON.stringify({
                success: false,
                message: "Student not found"
            }));
        }

        res.writeHead(200);

        res.end(JSON.stringify({
            success: true,
            data: updated
        }));

    });

}


// DELETE /students/:id
function deleteStudentById(req, res, id) {

    const deleted = deleteStudent(id);

    if (!deleted) {

        res.writeHead(404);

        return res.end(JSON.stringify({
            success: false,
            message: "Student not found"
        }));
    }

    res.writeHead(200);

    res.end(JSON.stringify({
        success: true,
        message: "Student deleted successfully"
    }));

}


module.exports = {
    getStudents,
    getStudent,
    createStudent,
    updateStudentData,
    deleteStudentById
};