// ============================================
// PART C: JAVASCRIPT LOGIC - SEPARATION OF CONCERNS
// ============================================

// ============================================
// STORAGE MANAGEMENT
// ============================================
const Storage = {
    data: {},
    
    getItem(key) {
        // Try localStorage first, fallback to memory
        try {
            return localStorage.getItem(key) || this.data[key] || null;
        } catch (e) {
            return this.data[key] || null;
        }
    },
    
    setItem(key, value) {
        try {
            localStorage.setItem(key, value);
        } catch (e) {
            this.data[key] = value;
        }
    },
    
    removeItem(key) {
        try {
            localStorage.removeItem(key);
        } catch (e) {
            delete this.data[key];
        }
    }
};

// ============================================
// PART A: COURSE REGISTRATION MODULE
// ============================================

// DOM Elements
const form = document.getElementById('registrationForm');
const successMessage = document.getElementById('successMessage');
const clearAllBtn = document.getElementById('clearAllBtn');

const inputs = {
    studentName: document.getElementById('studentName'),
    matricNumber: document.getElementById('matricNumber'),
    courseCode: document.getElementById('courseCode'),
    courseTitle: document.getElementById('courseTitle')
};

const errors = {
    studentName: document.getElementById('nameError'),
    matricNumber: document.getElementById('matricError'),
    courseCode: document.getElementById('codeError'),
    courseTitle: document.getElementById('titleError')
};

// Validation Pattern
const matricPattern = /^[A-Z]{2,4}\/[A-Z]{2,4}\/\d{4}\/\d{3}$/;

// Data Management Functions
function loadCourses() {
    const stored = Storage.getItem('registeredCourses');
    return stored ? JSON.parse(stored) : [];
}

function saveCourses(courses) {
    Storage.setItem('registeredCourses', JSON.stringify(courses));
}

// Validation Functions
function validateField(fieldName, value) {
    if (fieldName === 'matricNumber') {
        return matricPattern.test(value);
    }
    return value.trim() !== '';
}

function showError(fieldName) {
    inputs[fieldName].classList.add('error');
    errors[fieldName].style.display = 'block';
}

function hideError(fieldName) {
    inputs[fieldName].classList.remove('error');
    errors[fieldName].style.display = 'none';
}

function showSuccessMessage() {
    successMessage.style.display = 'block';
    setTimeout(() => {
        successMessage.style.display = 'none';
    }, 3000);
}

// Real-time Input Validation
Object.keys(inputs).forEach(fieldName => {
    inputs[fieldName].addEventListener('input', () => {
        if (validateField(fieldName, inputs[fieldName].value)) {
            hideError(fieldName);
        }
    });
});

// Form Submission Handler
form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    let isValid = true;
    
    // Validate all fields
    Object.keys(inputs).forEach(fieldName => {
        if (!validateField(fieldName, inputs[fieldName].value)) {
            showError(fieldName);
            isValid = false;
        } else {
            hideError(fieldName);
        }
    });

    if (isValid) {
        const courses = loadCourses();
        
        const course = {
            id: Date.now(),
            studentName: inputs.studentName.value.trim(),
            matricNumber: inputs.matricNumber.value.trim().toUpperCase(),
            courseCode: inputs.courseCode.value.trim().toUpperCase(),
            courseTitle: inputs.courseTitle.value.trim()
        };

        courses.push(course);
        saveCourses(courses);
        renderCoursesTable();
        form.reset();
        showSuccessMessage();
    }
});

// Delete Course Function
function deleteCourse(id) {
    if (confirm('Are you sure you want to delete this course?')) {
        let courses = loadCourses();
        courses = courses.filter(course => course.id !== id);
        saveCourses(courses);
        renderCoursesTable();
    }
}

// Clear All Courses Handler
clearAllBtn.addEventListener('click', () => {
    if (confirm('Are you sure you want to clear all registered courses?')) {
        saveCourses([]);
        renderCoursesTable();
    }
});

// Render Courses Table
function renderCoursesTable() {
    const container = document.getElementById('coursesTableContainer');
    const courses = loadCourses();
    
    if (courses.length === 0) {
        container.innerHTML = '<div class="empty-state">No courses registered yet</div>';
        return;
    }

    const table = `
        <table>
            <thead>
                <tr>
                    <th>Student Name</th>
                    <th>Matric Number</th>
                    <th>Course Code</th>
                    <th>Course Title</th>
                    <th>Action</th>
                </tr>
            </thead>
            <tbody>
                ${courses.map(course => `
                    <tr>
                        <td>${course.studentName}</td>
                        <td>${course.matricNumber}</td>
                        <td>${course.courseCode}</td>
                        <td>${course.courseTitle}</td>
                        <td>
                            <button class="delete-btn" onclick="deleteCourse(${course.id})">Delete</button>
                        </td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
    
    container.innerHTML = table;
}

// Make deleteCourse globally accessible
window.deleteCourse = deleteCourse;

// ============================================
// PART B: API DATA DASHBOARD MODULE
// ============================================

// DOM Elements
const apiContainer = document.getElementById('apiDataContainer');
const refreshBtn = document.getElementById('refreshBtn');

// Fetch Country Data Function
async function fetchCountryData() {
    // Show loading state
    apiContainer.innerHTML = `
        <div class="loading">
            <div class="spinner"></div>
            Loading country data...
        </div>
    `;
    refreshBtn.disabled = true;

    try {
        // API Call
        const response = await fetch('https://restcountries.com/v3.1/all');
        
        // Error handling
        if (!response.ok) {
            throw new Error('Failed to fetch data from API');
        }

        const countries = await response.json();
        
        // Get random country
        const randomCountry = countries[Math.floor(Math.random() * countries.length)];

        // Display data
        displayCountryData(randomCountry);
        
    } catch (error) {
        // Error state display
        apiContainer.innerHTML = `
            <div class="error-state">
                <h3>⚠️ Error Loading Data</h3>
                <p><strong>${error.message}</strong></p>
                <p>Please check your internet connection and try again</p>
            </div>
        `;
    } finally {
        // Re-enable button
        refreshBtn.disabled = false;
    }
}

// Display Country Data Function
function displayCountryData(country) {
    const data = `
        <div class="api-data">
            <div class="data-item">
                <div class="data-label">🌍 Country Name</div>
                <div class="data-value">${country.name.common}</div>
            </div>
            <div class="data-item">
                <div class="data-label">📜 Official Name</div>
                <div class="data-value">${country.name.official}</div>
            </div>
            <div class="data-item">
                <div class="data-label">👥 Population</div>
                <div class="data-value">${country.population.toLocaleString()}</div>
            </div>
            <div class="data-item">
                <div class="data-label">🏛️ Capital</div>
                <div class="data-value">${country.capital ? country.capital[0] : 'N/A'}</div>
            </div>
            <div class="data-item">
                <div class="data-label">🗺️ Region</div>
                <div class="data-value">${country.region} ${country.subregion ? `(${country.subregion})` : ''}</div>
            </div>
            <div class="data-item">
                <div class="data-label">📏 Area</div>
                <div class="data-value">${country.area ? country.area.toLocaleString() + ' km²' : 'N/A'}</div>
            </div>
        </div>
    `;
    
    apiContainer.innerHTML = data;
}

// Refresh Button Event Listener
refreshBtn.addEventListener('click', fetchCountryData);

// ============================================
// INITIALIZATION
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    renderCoursesTable();
    fetchCountryData();
});