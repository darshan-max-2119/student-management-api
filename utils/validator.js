function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function validateStudent(data) {

    const { name, email, course, year } = data;

    if (!name || !email || !course || !year) {
        return "All fields are required";
    }

    if (!isValidEmail(email)) {
        return "Invalid email format";
    }

    if (year < 1 || year > 4) {
        return "Year must be between 1 and 4";
    }

    return null;
}

module.exports = { validateStudent };