// Age Calculator JavaScript

// Get DOM elements
const form = document.getElementById('ageForm');
const dayInput = document.getElementById('day');
const monthInput = document.getElementById('month');
const yearInput = document.getElementById('year');
const resultContainer = document.getElementById('resultContainer');

// Error message elements
const dayError = document.getElementById('dayError');
const monthError = document.getElementById('monthError');
const yearError = document.getElementById('yearError');

// Result elements
const yearsValue = document.getElementById('yearsValue');
const monthsValue = document.getElementById('monthsValue');
const daysValue = document.getElementById('daysValue');
const totalDays = document.getElementById('totalDays');
const totalWeeks = document.getElementById('totalWeeks');
const totalMonths = document.getElementById('totalMonths');
const nextBirthday = document.getElementById('nextBirthday');

// Current date
const today = new Date();

// Form submission handler
form.addEventListener('submit', function (e) {
    e.preventDefault();

    // Clear previous errors
    clearErrors();

    // Get input values
    const day = parseInt(dayInput.value);
    const month = parseInt(monthInput.value);
    const year = parseInt(yearInput.value);

    // Validate inputs
    if (!validateInputs(day, month, year)) {
        return;
    }

    // Calculate age
    calculateAge(day, month, year);
});

// Clear all error messages
function clearErrors() {
    dayError.textContent = '';
    monthError.textContent = '';
    yearError.textContent = '';

    dayInput.style.borderColor = 'var(--border-color)';
    monthInput.style.borderColor = 'var(--border-color)';
    yearInput.style.borderColor = 'var(--border-color)';
}

// Validate input values
function validateInputs(day, month, year) {
    let isValid = true;

    // Validate day
    if (!day || day < 1 || day > 31) {
        dayError.textContent = 'Invalid day';
        dayInput.style.borderColor = 'var(--error-color)';
        isValid = false;
    }

    // Validate month
    if (!month || month < 1 || month > 12) {
        monthError.textContent = 'Invalid month';
        monthInput.style.borderColor = 'var(--error-color)';
        isValid = false;
    }

    // Validate year
    if (!year || year < 1900 || year > today.getFullYear()) {
        yearError.textContent = 'Invalid year';
        yearInput.style.borderColor = 'var(--error-color)';
        isValid = false;
    }

    // Check if date is valid
    if (isValid) {
        const birthDate = new Date(year, month - 1, day);

        // Check if date exists (e.g., Feb 30 doesn't exist)
        if (birthDate.getDate() !== day || birthDate.getMonth() !== month - 1 || birthDate.getFullYear() !== year) {
            dayError.textContent = 'Invalid date';
            dayInput.style.borderColor = 'var(--error-color)';
            isValid = false;
        }

        // Check if date is in the future
        if (birthDate > today) {
            yearError.textContent = 'Date cannot be in future';
            yearInput.style.borderColor = 'var(--error-color)';
            isValid = false;
        }
    }

    return isValid;
}

// Calculate age
function calculateAge(day, month, year) {
    const birthDate = new Date(year, month - 1, day);

    // Calculate years, months, and days
    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();

    // Adjust for negative days
    if (days < 0) {
        months--;
        const lastMonth = new Date(today.getFullYear(), today.getMonth(), 0);
        days += lastMonth.getDate();
    }

    // Adjust for negative months
    if (months < 0) {
        years--;
        months += 12;
    }

    // Calculate total days
    const oneDay = 24 * 60 * 60 * 1000;
    const totalDaysCount = Math.floor((today - birthDate) / oneDay);

    // Calculate total weeks
    const totalWeeksCount = Math.floor(totalDaysCount / 7);

    // Calculate total months
    const totalMonthsCount = years * 12 + months;

    // Calculate next birthday
    const nextBirthdayDate = new Date(today.getFullYear(), month - 1, day);
    if (nextBirthdayDate < today) {
        nextBirthdayDate.setFullYear(today.getFullYear() + 1);
    }
    const daysUntilBirthday = Math.ceil((nextBirthdayDate - today) / oneDay);

    // Display results with animation
    displayResults(years, months, days, totalDaysCount, totalWeeksCount, totalMonthsCount, daysUntilBirthday);
}

// Display results
function displayResults(years, months, days, totalDaysCount, totalWeeksCount, totalMonthsCount, daysUntilBirthday) {
    // Animate numbers
    animateValue(yearsValue, 0, years, 1000);
    animateValue(monthsValue, 0, months, 1000);
    animateValue(daysValue, 0, days, 1000);

    // Set additional info
    setTimeout(() => {
        totalDays.textContent = totalDaysCount.toLocaleString();
        totalWeeks.textContent = totalWeeksCount.toLocaleString();
        totalMonths.textContent = totalMonthsCount.toLocaleString();

        if (daysUntilBirthday === 0) {
            nextBirthday.textContent = '🎉 Today!';
        } else if (daysUntilBirthday === 1) {
            nextBirthday.textContent = 'Tomorrow! 🎂';
        } else {
            nextBirthday.textContent = `${daysUntilBirthday} days`;
        }
    }, 500);

    // Show result container
    resultContainer.classList.add('show');
}

// Animate number counting
function animateValue(element, start, end, duration) {
    const range = end - start;
    const increment = range / (duration / 16);
    let current = start;

    const timer = setInterval(() => {
        current += increment;
        if ((increment > 0 && current >= end) || (increment < 0 && current <= end)) {
            current = end;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current);
    }, 16);
}

// Add input validation on keyup
dayInput.addEventListener('input', function () {
    if (this.value && (parseInt(this.value) < 1 || parseInt(this.value) > 31)) {
        dayError.textContent = 'Day must be 1-31';
        this.style.borderColor = 'var(--error-color)';
    } else {
        dayError.textContent = '';
        this.style.borderColor = 'var(--border-color)';
    }
});

monthInput.addEventListener('input', function () {
    if (this.value && (parseInt(this.value) < 1 || parseInt(this.value) > 12)) {
        monthError.textContent = 'Month must be 1-12';
        this.style.borderColor = 'var(--error-color)';
    } else {
        monthError.textContent = '';
        this.style.borderColor = 'var(--border-color)';
    }
});

yearInput.addEventListener('input', function () {
    const currentYear = new Date().getFullYear();
    if (this.value && (parseInt(this.value) < 1900 || parseInt(this.value) > currentYear)) {
        yearError.textContent = `Year must be 1900-${currentYear}`;
        this.style.borderColor = 'var(--error-color)';
    } else {
        yearError.textContent = '';
        this.style.borderColor = 'var(--border-color)';
    }
});

// Add smooth scroll behavior
document.querySelectorAll('input').forEach(input => {
    input.addEventListener('focus', function () {
        this.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
});
