import { useState } from 'react';
import { createPatient } from '../services/api';
import { useNavigate } from 'react-router-dom';
import {
    User,
    Phone,
    CalendarDays,
    MapPin,
    Building2,
    ClipboardPlus,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import '../styles/global.css';

function RegistrationPage() {
    const navigate = useNavigate();

    // Separate states for input fields - classic beginner React pattern
    const [name, setName] = useState('');
    const [age, setAge] = useState('');
    const [gender, setGender] = useState('');
    const [mobile, setMobile] = useState('');
    const [address, setAddress] = useState('');
    const [department, setDepartment] = useState('');

    // Separate states for error messages
    const [nameError, setNameError] = useState('');
    const [ageError, setAgeError] = useState('');
    const [genderError, setGenderError] = useState('');
    const [mobileError, setMobileError] = useState('');
    const [addressError, setAddressError] = useState('');
    const [departmentError, setDepartmentError] = useState('');
    const [submitError, setSubmitError] = useState('');

    const [isLoading, setIsLoading] = useState(false);

    // Individual change handlers
    function handleNameChange(e) {
        setName(e.target.value);
    }

    function handleAgeChange(e) {
        setAge(e.target.value);
    }

    function handleGenderChange(e) {
        setGender(e.target.value);
    }

    function handleMobileChange(e) {
        setMobile(e.target.value);
    }

    function handleAddressChange(e) {
        setAddress(e.target.value);
    }

    function handleDepartmentChange(e) {
        setDepartment(e.target.value);
    }

    async function onSubmitForm(e) {
        e.preventDefault();
        
        let hasError = false;

        // Name validation
        if (name.trim() === '') {
            setNameError('*Name is required*');
            hasError = true;
        } else if (name.trim().length < 3) {
            setNameError('*Name must be at least 3 characters*');
            hasError = true;
        } else {
            setNameError('');
        }

        // Mobile validation
        const cleanMobile = mobile.replace(/\D/g, '');
        if (mobile.trim() === '') {
            setMobileError('*Mobile number is required*');
            hasError = true;
        } else if (cleanMobile.length !== 10) {
            setMobileError('*Enter exactly 10 Digits*');
            hasError = true;
        } else {
            setMobileError('');
        }

        // Age validation
        if (age === '') {
            setAgeError('*Age is required*');
            hasError = true;
        } else {
            const ageNum = parseInt(age, 10);
            if (isNaN(ageNum) || ageNum < 1 || ageNum > 120) {
                setAgeError('*Age must be between 1 and 120*');
                hasError = true;
            } else {
                setAgeError('');
            }
        }

        // Gender validation
        if (gender === '') {
            setGenderError('*Gender is required*');
            hasError = true;
        } else {
            setGenderError('');
        }

        // Department validation
        if (department === '') {
            setDepartmentError('*Department is required*');
            hasError = true;
        } else {
            setDepartmentError('');
        }

        // Address validation (Optional, but if filled must be min 5 chars)
        if (address.trim() !== '' && address.trim().length < 5) {
            setAddressError('*Address must be at least 5 characters if provided*');
            hasError = true;
        } else {
            setAddressError('');
        }

        // If validation fails, stop submit
        if (hasError === true) {
            return;
        }

        try {
            setIsLoading(true);
            setSubmitError('');

            const patientData = {
                name: name,
                age: age,
                gender: gender,
                mobile: mobile,
                address: address,
                department: department
            };

            const result = await createPatient(patientData);
            if (result) {
                navigate('/confirmation/' + result.id);
            }
        } catch (error) {
            console.error('Registration error:', error);
            setSubmitError('Registration failed. Please try again.');
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <div>
            <Navbar />
            <div className="registration-page">
                <div className="registration-container">
                    <div className="registration-header">
                        <div className="header-icon">
                            <ClipboardPlus size={32} />
                        </div>
                        <h1>Patient Registration</h1>
                        <p>Please fill in all required information</p>
                    </div>

                    <form onSubmit={onSubmitForm} className="registration-form">
                        {/* Name */}
                        <div className="form-group">
                            <label htmlFor="name">
                                <User size={16} />
                                Patient Name <span className="required">*</span>
                            </label>
                            <input
                                id="name"
                                type="text"
                                placeholder="Enter full name"
                                value={name}
                                onChange={handleNameChange}
                                disabled={isLoading}
                            />
                            {nameError !== '' && <span className="error-msg">{nameError}</span>}
                        </div>

                        {/* Age */}
                        <div className="form-group">
                            <label htmlFor="age">
                                <CalendarDays size={16} />
                                Age <span className="required">*</span>
                            </label>
                            <input
                                id="age"
                                type="number"
                                placeholder="Enter age"
                                value={age}
                                onChange={handleAgeChange}
                                disabled={isLoading}
                            />
                            {ageError !== '' && <span className="error-msg">{ageError}</span>}
                        </div>

                        {/* Gender */}
                        <div className="form-group">
                            <label htmlFor="gender">
                                <User size={16} />
                                Gender <span className="required">*</span>
                            </label>
                            <select
                                id="gender"
                                value={gender}
                                onChange={handleGenderChange}
                                disabled={isLoading}
                            >
                                <option value="">Select Gender</option>
                                <option value="male">Male</option>
                                <option value="female">Female</option>
                                <option value="other">Other</option>
                            </select>
                            {genderError !== '' && <span className="error-msg">{genderError}</span>}
                        </div>

                        {/* Mobile */}
                        <div className="form-group">
                            <label htmlFor="mobile">
                                <Phone size={16} />
                                Mobile Number <span className="required">*</span>
                            </label>
                            <input
                                id="mobile"
                                type="tel"
                                placeholder="Enter 10 digit mobile"
                                value={mobile}
                                onChange={handleMobileChange}
                                disabled={isLoading}
                            />
                            {mobileError !== '' && <span className="error-msg">{mobileError}</span>}
                        </div>

                        {/* Address */}
                        <div className="form-group">
                            <label htmlFor="address">
                                <MapPin size={16} />
                                Address <span className="optional">(Optional)</span>
                            </label>
                            <textarea
                                id="address"
                                placeholder="Enter address"
                                value={address}
                                onChange={handleAddressChange}
                                disabled={isLoading}
                                rows="3"
                            />
                            {addressError !== '' && <span className="error-msg">{addressError}</span>}
                        </div>

                        {/* Department */}
                        <div className="form-group">
                            <label htmlFor="department">
                                <Building2 size={16} />
                                Department <span className="required">*</span>
                            </label>
                            <select
                                id="department"
                                value={department}
                                onChange={handleDepartmentChange}
                                disabled={isLoading}
                            >
                                <option value="">Select Department</option>
                                <option value="General Medicine">General Medicine</option>
                                <option value="Cardiology">Cardiology</option>
                                <option value="Orthopedics">Orthopedics</option>
                                <option value="Dermatology">Dermatology</option>
                                <option value="Pediatrics">Pediatrics</option>
                            </select>
                            {departmentError !== '' && <span className="error-msg">{departmentError}</span>}
                        </div>

                        {submitError !== '' && (
                            <div className="error-box">
                                {submitError}
                            </div>
                        )}

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="submit-btn"
                        >
                            {isLoading ? "Processing..." : "Get Token"}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default RegistrationPage;
