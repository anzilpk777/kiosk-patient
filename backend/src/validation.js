// Validation utilities for patient data

function validatePatientData(data) {
    const errors = {};

    // Name validation
    if (data.name === undefined || data.name === null || data.name.trim() === "") {
        errors.name = 'Name must be entered';
    } else if (data.name.trim().length < 3) {
        errors.name = 'Name must be at least 3 characters';
    }

    // Age validation
    if (data.age === undefined || data.age === null || data.age === "") {
        errors.age = 'Age must be entered';
    } else {
        const parsedAge = parseInt(data.age, 10);
        if (isNaN(parsedAge) || parsedAge < 1 || parsedAge > 120) {
            errors.age = 'Age must be a valid number between 1 and 120';
        }
    }

    // Gender validation
    if (data.gender === undefined || data.gender === null || data.gender === "") {
        errors.gender = 'Gender must be selected';
    }

    // Mobile validation
    if (data.mobile === undefined || data.mobile === null || data.mobile === "") {
        errors.mobile = 'Mobile number must be entered';
    } else {
        const cleanMobile = data.mobile.replace(/\D/g, '');
        if (cleanMobile.length !== 10) {
            errors.mobile = 'Mobile must be exactly 10 digits';
        }
    }

    // Address validation (Optional)
    if (data.address !== undefined && data.address !== null && data.address.trim() !== "") {
        if (data.address.trim().length < 5) {
            errors.address = 'Address must be at least 5 characters if provided';
        }
    }

    // Department validation
    if (data.department === undefined || data.department === null || data.department.trim() === "") {
        errors.department = 'Department is required';
    }

    // Check if there are any keys in errors
    let isValid = true;
    for (let key in errors) {
        if (errors.hasOwnProperty(key)) {
            isValid = false;
            break;
        }
    }

    return {
        isValid: isValid,
        errors: errors
    };
}

module.exports = {
    validatePatientData: validatePatientData
};
