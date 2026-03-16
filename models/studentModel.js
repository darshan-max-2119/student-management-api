let students = [];

function getAllStudents() {
    return students;
}

function getStudentById(id) {
    return students.find(student => student.id === id);
}

function addStudent(student) {
    students.push(student);
    return student;
}

function updateStudent(id, updatedData) {
    const index = students.findIndex(student => student.id === id);

    if (index === -1) {
        return null;
    }

    students[index] = { ...students[index], ...updatedData };
    return students[index];
}

function deleteStudent(id) {
    const index = students.findIndex(student => student.id === id);

    if (index === -1) {
        return null;
    }

    const deletedStudent = students.splice(index, 1);
    return deletedStudent;
}

module.exports = {
    getAllStudents,
    getStudentById,
    addStudent,
    updateStudent,
    deleteStudent
};