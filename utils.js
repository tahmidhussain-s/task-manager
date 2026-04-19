const validateTask = (title, priority, date) => {
    // Check if title is empty
    if (title.trim() === "") {
        return "Title is required!";
    }

    // Check priority
    if (priority !== "Low" && priority !== "Medium" && priority !== "High") {
        return "Priority must be Low, Medium, or High (Case Sensitive).";
    }

    // Basic date check (YYYY-MM-DD has 10 characters)
    if (date.length !== 10 || date[4] !== '-' || date[7] !== '-') {
        return "Date must be in YYYY-MM-DD format.";
    }

    return null; // No errors
};

module.exports = { validateTask };