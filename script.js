/*
   =====================================================
   MEDIC CONSULT - FRONTEND JAVASCRIPT
   =====================================================
   This file contains ALL the JavaScript functionality for:
   - Login page interactions
   - Registration form handling
   - Chat room features (send, edit, delete messages)
   - Health tracking
   - Profile viewing and reporting
   - Doctor directory filtering
   - Voice/Video calls
   - All modals and popups
   
   HOW IT WORKS:
   When you click a button or type in a field, this code runs
   to handle what happens next. It's like the "brain" of the app
   that remembers what you did and responds appropriately.
   =====================================================
*/

// ==================== GLOBAL DATA STRUCTURES ====================

// Comprehensive list of all medical professions (alphabetically sorted)
// Patient is at the top for easy access
const medicalProfessions = [
    { value: 'patient', label: 'Patient', requiresLicense: false },
    // Medical Doctors & Surgeons
    { value: 'anesthesiologist', label: 'Anesthesiologist', requiresLicense: true },
    { value: 'cardiologist', label: 'Cardiologist', requiresLicense: true },
    { value: 'dermatologist', label: 'Dermatologist', requiresLicense: true },
    { value: 'emergency_medicine', label: 'Emergency Medicine Physician', requiresLicense: true },
    { value: 'endocrinologist', label: 'Endocrinologist', requiresLicense: true },
    { value: 'family_medicine', label: 'Family Medicine Physician', requiresLicense: true },
    { value: 'gastroenterologist', label: 'Gastroenterologist', requiresLicense: true },
    { value: 'general_surgeon', label: 'General Surgeon', requiresLicense: true },
    { value: 'geriatrician', label: 'Geriatrician', requiresLicense: true },
    { value: 'gynecologist', label: 'Gynecologist', requiresLicense: true },
    { value: 'hematologist', label: 'Hematologist', requiresLicense: true },
    { value: 'immunologist', label: 'Immunologist', requiresLicense: true },
    { value: 'infectious_disease', label: 'Infectious Disease Specialist', requiresLicense: true },
    { value: 'internal_medicine', label: 'Internal Medicine Physician', requiresLicense: true },
    { value: 'nephrologist', label: 'Nephrologist', requiresLicense: true },
    { value: 'neurosurgeon', label: 'Neurosurgeon', requiresLicense: true },
    { value: 'neurologist', label: 'Neurologist', requiresLicense: true },
    { value: 'obstetrician', label: 'Obstetrician', requiresLicense: true },
    { value: 'oncologist', label: 'Oncologist', requiresLicense: true },
    { value: 'ophthalmologist', label: 'Ophthalmologist', requiresLicense: true },
    { value: 'orthopedic_surgeon', label: 'Orthopedic Surgeon', requiresLicense: true },
    { value: 'otolaryngologist', label: 'Otolaryngologist (ENT)', requiresLicense: true },
    { value: 'pathologist', label: 'Pathologist', requiresLicense: true },
    { value: 'pediatrician', label: 'Pediatrician', requiresLicense: true },
    { value: 'physician', label: 'Physician (MD/DO)', requiresLicense: true },
    { value: 'plastic_surgeon', label: 'Plastic Surgeon', requiresLicense: true },
    { value: 'pulmonologist', label: 'Pulmonologist', requiresLicense: true },
    { value: 'radiologist', label: 'Radiologist', requiresLicense: true },
    { value: 'rheumatologist', label: 'Rheumatologist', requiresLicense: true },
    { value: 'sports_medicine', label: 'Sports Medicine Physician', requiresLicense: true },
    { value: 'trauma_surgeon', label: 'Trauma Surgeon', requiresLicense: true },
    { value: 'urologist', label: 'Urologist', requiresLicense: true },
    
    // Nurses & Nursing Professionals
    { value: 'registered_nurse', label: 'Registered Nurse (RN)', requiresLicense: true },
    { value: 'licensed_practical_nurse', label: 'Licensed Practical Nurse (LPN)', requiresLicense: true },
    { value: 'nurse_practitioner', label: 'Nurse Practitioner (NP)', requiresLicense: true },
    { value: 'nurse_anesthetist', label: 'Nurse Anesthetist (CRNA)', requiresLicense: true },
    { value: 'midwife', label: 'Midwife / Nurse Midwife', requiresLicense: true },
    
    // Dentistry & Dental Professionals
    { value: 'dentist', label: 'Dentist (DDS/DMD)', requiresLicense: true },
    { value: 'dental_hygienist', label: 'Dental Hygienist', requiresLicense: true },
    { value: 'orthodontist', label: 'Orthodontist', requiresLicense: true },
    { value: 'prosthodontist', label: 'Prosthodontist', requiresLicense: true },
    
    // Therapies & Rehabilitation
    { value: 'physical_therapist', label: 'Physical Therapist (PT)', requiresLicense: true },
    { value: 'occupational_therapist', label: 'Occupational Therapist (OT)', requiresLicense: true },
    { value: 'speech_pathologist', label: 'Speech-Language Pathologist', requiresLicense: true },
    { value: 'respiratory_therapist', label: 'Respiratory Therapist', requiresLicense: true },
    { value: 'hand_therapist', label: 'Hand Therapist', requiresLicense: true },
    { value: 'exercise_physiologist', label: 'Exercise Physiologist', requiresLicense: true },
    
    // Mental Health & Psychology
    { value: 'psychiatrist', label: 'Psychiatrist (MD)', requiresLicense: true },
    { value: 'psychologist', label: 'Psychologist (PhD/PsyD)', requiresLicense: true },
    { value: 'clinical_psychologist', label: 'Clinical Psychologist', requiresLicense: true },
    { value: 'counselor', label: 'Licensed Mental Health Counselor', requiresLicense: true },
    { value: 'therapist', label: 'Licensed Therapist', requiresLicense: true },
    
    // Pharmacy
    { value: 'pharmacist', label: 'Pharmacist', requiresLicense: true },
    { value: 'pharmacy_technician', label: 'Pharmacy Technician', requiresLicense: true },
    
    // Diagnostic & Lab Professionals
    { value: 'medical_technologist', label: 'Medical Technologist / Lab Technician', requiresLicense: true },
    { value: 'phlebotomist', label: 'Phlebotomist', requiresLicense: true },
    { value: 'diagnostic_sonographer', label: 'Diagnostic Medical Sonographer', requiresLicense: true },
    
    // Complementary & Alternative Medicine
    { value: 'acupuncturist', label: 'Acupuncturist', requiresLicense: true },
    { value: 'chiropractor', label: 'Chiropractor', requiresLicense: true },
    { value: 'naturopathic_doctor', label: 'Naturopathic Doctor', requiresLicense: true },
    { value: 'homeopathic_doctor', label: 'Homeopathic Doctor', requiresLicense: true },
    { value: 'massage_therapist', label: 'Licensed Massage Therapist', requiresLicense: true },
    
    // Nutrition & Wellness
    { value: 'dietitian', label: 'Registered Dietitian (RD)', requiresLicense: true },
    { value: 'nutritionist', label: 'Nutritionist', requiresLicense: true },
    { value: 'lactation_consultant', label: 'Lactation Consultant', requiresLicense: true },
    
    // Public Health & Administration
    { value: 'public_health', label: 'Public Health Specialist', requiresLicense: true },
    { value: 'epidemiologist', label: 'Epidemiologist', requiresLicense: true },
    { value: 'health_administrator', label: 'Hospital / Health Administrator', requiresLicense: false },
    { value: 'social_worker', label: 'Social Worker', requiresLicense: true },
    
    // Specialized Technicians & Support
    { value: 'surgical_technician', label: 'Surgical Technician', requiresLicense: true },
    { value: 'home_health_aide', label: 'Home Health Aide', requiresLicense: true },
    { value: 'hospice_care', label: 'Hospice Care Specialist', requiresLicense: true },
    { value: 'wound_care', label: 'Wound Care Specialist', requiresLicense: true },
    
    // Other Healthcare Professionals
    { value: 'genetic_counselor', label: 'Genetic Counselor', requiresLicense: true },
    { value: 'pain_management', label: 'Pain Management Specialist', requiresLicense: true },
    { value: 'preventive_medicine', label: 'Preventive Medicine Specialist', requiresLicense: true },
    { value: 'sleep_medicine', label: 'Sleep Medicine Specialist', requiresLicense: true },
    { value: 'toxicologist', label: 'Toxicologist', requiresLicense: true },
    { value: 'veterinarian', label: 'Veterinarian', requiresLicense: true },
    { value: 'veterinary_technician', label: 'Veterinary Technician', requiresLicense: true },
    { value: 'other_medical', label: 'Other Medical Professional', requiresLicense: true }
];

// Countries data with states/provinces and cities
const countriesData = {
    'United States': {
        states: {
            'California': ['Los Angeles', 'San Francisco', 'San Diego', 'Sacramento', 'Fresno'],
            'Texas': ['Houston', 'Dallas', 'Austin', 'San Antonio', 'Fort Worth'],
            'Florida': ['Miami', 'Tampa', 'Orlando', 'Jacksonville', 'Fort Lauderdale'],
            'New York': ['New York', 'Buffalo', 'Rochester', 'Albany', 'Yonkers'],
            'Pennsylvania': ['Philadelphia', 'Pittsburgh', 'Allentown', 'Erie', 'Reading'],
            'Illinois': ['Chicago', 'Aurora', 'Rockford', 'Naperville', 'Joliet'],
            'Ohio': ['Columbus', 'Cleveland', 'Cincinnati', 'Toledo', 'Akron'],
            'Georgia': ['Atlanta', 'Augusta', 'Savannah', 'Athens', 'Columbus'],
            'North Carolina': ['Charlotte', 'Raleigh', 'Greensboro', 'Durham', 'Winston-Salem'],
            'Massachusetts': ['Boston', 'Worcester', 'Springfield', 'Cambridge', 'Lowell']
        }
    },
    'Canada': {
        states: {
            'Ontario': ['Toronto', 'Ottawa', 'Hamilton', 'London', 'Kitchener'],
            'Quebec': ['Montreal', 'Quebec City', 'Gatineau', 'Sherbrooke', 'Trois-Rivières'],
            'British Columbia': ['Vancouver', 'Victoria', 'Surrey', 'Burnaby', 'Coquitlam'],
            'Alberta': ['Calgary', 'Edmonton', 'Lethbridge', 'Red Deer', 'St. Albert'],
            'Manitoba': ['Winnipeg', 'Brandon', 'Flin Flon', 'Thompson', 'Selkirk'],
            'Saskatchewan': ['Saskatoon', 'Regina', 'Prince Albert', 'Moose Jaw', 'Yorkton']
        }
    },
    'United Kingdom': {
        states: {
            'England': ['London', 'Birmingham', 'Manchester', 'Leeds', 'Liverpool'],
            'Scotland': ['Edinburgh', 'Glasgow', 'Dundee', 'Aberdeen', 'Paisley'],
            'Wales': ['Cardiff', 'Swansea', 'Newport', 'Wrexham', 'Barry'],
            'Northern Ireland': ['Belfast', 'Derry', 'Armagh', 'Bangor', 'Newry']
        }
    },
    'Australia': {
        states: {
            'New South Wales': ['Sydney', 'Newcastle', 'Wollongong', 'Central Coast', 'Canberra'],
            'Victoria': ['Melbourne', 'Geelong', 'Ballarat', 'Bendigo', 'Shepparton'],
            'Queensland': ['Brisbane', 'Gold Coast', 'Sunshine Coast', 'Cairns', 'Townsville'],
            'Western Australia': ['Perth', 'Fremantle', 'Mandurah', 'Bunbury', 'Kalgoorlie'],
            'South Australia': ['Adelaide', 'Mount Gambier', 'Gawler', 'Playford', 'Port Augusta']
        }
    },
    'Germany': {
        states: {
            'Bavaria': ['Munich', 'Nuremberg', 'Augsburg', 'Regensburg', 'Würzburg'],
            'North Rhine-Westphalia': ['Cologne', 'Düsseldorf', 'Dortmund', 'Essen', 'Bonn'],
            'Berlin': ['Berlin', 'Charlottenburg', 'Spandau', 'Mitte', 'Kreuzberg'],
            'Hesse': ['Frankfurt', 'Wiesbaden', 'Darmstadt', 'Offenbach', 'Hanau'],
            'Lower Saxony': ['Hanover', 'Braunschweig', 'Oldenburg', 'Wolfsburg', 'Hildesheim']
        }
    },
    'France': {
        states: {
            'Île-de-France': ['Paris', 'Boulogne-Billancourt', 'Saint-Denis', 'Montreuil', 'Argenteuil'],
            'Provence-Alpes-Côte d\'Azur': ['Marseille', 'Nice', 'Toulon', 'Aix-en-Provence', 'Cannes'],
            'Auvergne-Rhône-Alpes': ['Lyon', 'Villeurbanne', 'Grenoble', 'Saint-Étienne', 'Annecy'],
            'Nouvelle-Aquitaine': ['Bordeaux', 'Limoges', 'Poitiers', 'La Rochelle', 'Pau'],
            'Occitanie': ['Toulouse', 'Montpellier', 'Nîmes', 'Perpignan', 'Albi']
        }
    },
    'India': {
        states: {
            'Maharashtra': ['Mumbai', 'Pune', 'Nagpur', 'Aurangabad', 'Nashik'],
            'Delhi': ['Delhi', 'New Delhi', 'North Delhi', 'South Delhi', 'East Delhi'],
            'Tamil Nadu': ['Chennai', 'Coimbatore', 'Madurai', 'Salem', 'Tirupur'],
            'Karnataka': ['Bangalore', 'Mysore', 'Mangalore', 'Hubli', 'Belgaum'],
            'Telangana': ['Hyderabad', 'Secunderabad', 'Warangal', 'Nizamabad', 'Karimnagar'],
            'West Bengal': ['Kolkata', 'Howrah', 'Durgapur', 'Asansol', 'Darjeeling']
        }
    },
    'Japan': {
        states: {
            'Tokyo': ['Tokyo', 'Shinjuku', 'Shibuya', 'Chiyoda', 'Minato'],
            'Osaka': ['Osaka', 'Kobe', 'Kyoto', 'Himeji', 'Wakayama'],
            'Kanagawa': ['Yokohama', 'Kawasaki', 'Yokosuka', 'Odawara', 'Kamakura'],
            'Saitama': ['Saitama', 'Kawagoe', 'Omiya', 'Kasugai', 'Kumagaya'],
            'Aichi': ['Nagoya', 'Okazaki', 'Toyoake', 'Ichinomiya', 'Kasugai']
        }
    },
    'Mexico': {
        states: {
            'Mexico City': ['Mexico City', 'Iztapalapa', 'Gustavo A. Madero', 'Cuauhtémoc', 'Álvaro Obregón'],
            'State of Mexico': ['Ecatepec', 'Nezahualcóyotl', 'Naucalpan', 'Chimalhuacán', 'Huixquilucan'],
            'Jalisco': ['Guadalajara', 'Zapopan', 'Tlaquepaque', 'Tonalá', 'Puerto Vallarta'],
            'Veracruz': ['Veracruz', 'Xalapa', 'Coatzacoalcos', 'Córdoba', 'Poza Rica'],
            'Guanajuato': ['León', 'Guanajuato', 'Irapuato', 'Celaya', 'San Miguel de Allende']
        }
    },
    'Brazil': {
        states: {
            'São Paulo': ['São Paulo', 'Campinas', 'Santos', 'Ribeirão Preto', 'Sorocaba'],
            'Rio de Janeiro': ['Rio de Janeiro', 'Niterói', 'Duque de Caxias', 'Nova Iguaçu', 'São Gonçalo'],
            'Bahia': ['Salvador', 'Feira de Santana', 'Vitória da Conquista', 'Jequié', 'Itabuna'],
            'Minas Gerais': ['Belo Horizonte', 'Uberlândia', 'Contagem', 'Juiz de Fora', 'Betim'],
            'Rio Grande do Sul': ['Porto Alegre', 'Caxias do Sul', 'Canoas', 'Novo Hamburgo', 'Gravataí']
        }
    }
};

// ==================== PROFESSION SELECTION FUNCTIONS ====================

/**
 * Initialize the professions dropdown on page load
 * Populates the profession list with all available medical professions
 */
function initializeProfessions() {
    const professionList = document.getElementById('professionList');
    const professionSelect = document.getElementById('profession');
    
    if (!professionList) return;
    
    // Clear existing options
    professionList.innerHTML = '';
    professionSelect.innerHTML = '';
    
    // Populate the profession list
    medicalProfessions.forEach(prof => {
        // Create option for hidden select
        const option = document.createElement('option');
        option.value = prof.value;
        option.textContent = prof.label;
        professionSelect.appendChild(option);
        
        // Create visible list item
        const item = document.createElement('div');
        item.className = 'profession-option';
        item.textContent = prof.label;
        item.onclick = () => selectProfession(prof.value, prof.label, prof.requiresLicense);
        professionList.appendChild(item);
    });
}

/**
 * Filter professions based on search input
 * Called on keyup in the profession search field
 */
function filterProfessions() {
    const searchInput = document.getElementById('professionSearch');
    const professionList = document.getElementById('professionList');
    const dropdown = document.getElementById('professionDropdown');
    
    if (!searchInput || !professionList) return;
    
    const searchTerm = searchInput.value.toLowerCase().trim();
    const items = professionList.querySelectorAll('.profession-option');
    let hasMatches = false;
    
    items.forEach(item => {
        const text = item.textContent.toLowerCase();
        if (text.includes(searchTerm)) {
            item.classList.remove('hidden');
            hasMatches = true;
        } else {
            item.classList.add('hidden');
        }
    });
    
    // Show "no matches" message if needed
    let noMatchDiv = document.querySelector('.profession-option.no-match');
    if (!hasMatches && searchTerm) {
        if (!noMatchDiv) {
            noMatchDiv = document.createElement('div');
            noMatchDiv.className = 'profession-option no-match';
            noMatchDiv.textContent = 'No matching professions found';
            professionList.appendChild(noMatchDiv);
        }
        noMatchDiv.classList.remove('hidden');
    } else if (noMatchDiv) {
        noMatchDiv.classList.add('hidden');
    }
    
    // Show dropdown if there's input
    if (searchTerm.length > 0) {
        dropdown.classList.remove('hidden');
    }
}

/**
 * Show or toggle the profession dropdown
 * Called when the search input is clicked
 */
function showProfessionDropdown() {
    const dropdown = document.getElementById('professionDropdown');
    const searchInput = document.getElementById('professionSearch');
    
    if (!dropdown || !searchInput) return;
    
    if (dropdown.classList.contains('hidden')) {
        dropdown.classList.remove('hidden');
        searchInput.focus();
    }
}

/**
 * Select a profession and close the dropdown
 * Updates the hidden select element and shows/hides license field
 */
function selectProfession(value, label, requiresLicense) {
    const searchInput = document.getElementById('professionSearch');
    const professionSelect = document.getElementById('profession');
    const dropdown = document.getElementById('professionDropdown');
    const professionList = document.getElementById('professionList');
    
    if (!searchInput || !professionSelect) return;
    
    // Update the search input to show selected profession
    searchInput.value = label;
    
    // Update the hidden select value
    professionSelect.value = value;
    
    // Hide dropdown
    if (dropdown) {
        dropdown.classList.add('hidden');
    }
    
    // Remove highlighting from all options
    const items = professionList.querySelectorAll('.profession-option');
    items.forEach(item => item.classList.remove('selected'));
    
    // Highlight selected option
    items.forEach(item => {
        if (item.textContent === label) {
            item.classList.add('selected');
        }
    });
    
    // Update license field requirement
    updateLicenseFieldRequirement(requiresLicense);
    
    // Trigger change event for validation if needed
    const event = new Event('change', { bubbles: true });
    professionSelect.dispatchEvent(event);
}

/**
 * Update license field visibility and requirement based on selected profession
 * Called when profession changes
 */
function updateLicenseFieldRequirement(requiresLicense = null) {
    const professionSelect = document.getElementById('profession');
    const licenseField = document.getElementById('licenseNumber');
    const licenseGroup = licenseField ? licenseField.closest('.input-group') : null;
    
    if (!professionSelect) return;
    
    // Determine if license is required
    let isRequired = false;
    
    if (requiresLicense !== null) {
        isRequired = requiresLicense;
    } else {
        // Find the profession object based on current select value
        const selectedProf = medicalProfessions.find(p => p.value === professionSelect.value);
        isRequired = selectedProf ? selectedProf.requiresLicense : false;
    }
    
    // Show/hide and set required attribute
    if (licenseField && licenseGroup) {
        if (isRequired) {
            licenseGroup.style.display = 'block';
            licenseField.required = true;
            licenseField.setAttribute('required', 'required');
            
            // Add visual indicator
            const label = licenseGroup.querySelector('label');
            if (label && !label.textContent.includes('*')) {
                label.textContent += ' *';
            }
        } else {
            licenseGroup.style.display = 'none';
            licenseField.required = false;
            licenseField.removeAttribute('required');
            licenseField.value = '';
            
            // Remove visual indicator
            const label = licenseGroup.querySelector('label');
            if (label) {
                label.textContent = label.textContent.replace(' *', '');
            }
        }
    }
}

/**
 * Close profession dropdown when clicking outside
 */
function closeProfessionDropdown(event) {
    const searchContainer = document.querySelector('.profession-search-container');
    if (searchContainer && !searchContainer.contains(event.target)) {
        const dropdown = document.getElementById('professionDropdown');
        if (dropdown) {
            dropdown.classList.add('hidden');
        }
    }
}

// ==================== LOGIN PAGE FUNCTIONS ====================

/*
   Toggle password visibility
   HOW IT WORKS: When user clicks the eye icon, it shows/hides the password
*/
function togglePassword() {
    const passwordField = document.getElementById('password');
    if (passwordField.type === 'password') {
        passwordField.type = 'text';
    } else {
        passwordField.type = 'password';
    }
}

function toggleRegisterPassword() {
    const passwordField = document.getElementById('registerPassword');
    if (passwordField.type === 'password') {
        passwordField.type = 'text';
    } else {
        passwordField.type = 'password';
    }
}

function toggleConfirmPassword() {
    const passwordField = document.getElementById('confirmPassword');
    if (passwordField.type === 'password') {
        passwordField.type = 'text';
    } else {
        passwordField.type = 'password';
    }
}

/*
   Login form submission
   CONNECTS TO: Python Django Backend - /api/login/
   HOW IT WORKS: Send email and password to backend to check if user exists
*/
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const rememberMe = document.getElementById('rememberMe').checked;
            
            // VALIDATION
            if (!email || !password) {
                alert('Please fill in all fields');
                return;
            }
            
            // EXAMPLE: This would normally send to backend
            // CONNECT HERE: backend/api/login/
            console.log('Login attempt:', { email, password, rememberMe });
            
            // FOR DEMO: Just redirect to chat page
            window.location.href = 'chat.html';
        });
    }
});

/*
   Social login buttons
   CONNECTS TO: Google OAuth & Facebook OAuth
   HOW IT WORKS: Opens authentication with Google/Facebook accounts
*/
function loginWithGoogle() {
    // CONNECT HERE: Google OAuth 2.0
    console.log('Attempting Google login...');
    alert('Google login would open here - connects to Google OAuth API');
}

function loginWithFacebook() {
    // CONNECT HERE: Facebook OAuth 2.0
    console.log('Attempting Facebook login...');
    alert('Facebook login would open here - connects to Facebook OAuth API');
}

// ==================== REGISTRATION PAGE FUNCTIONS ====================

// Track current step
let currentStep = 1;

/*
   Move to next registration step
   HOW IT WORKS: Validates current step, then shows next step
*/
function nextStep() {
    if (validateStep(currentStep)) {
        const step = document.getElementById(`step${currentStep}`);
        step.classList.add('hidden');
        
        currentStep++;
        
        const nextStepEl = document.getElementById(`step${currentStep}`);
        nextStepEl.classList.remove('hidden');
        
        // Update progress bar
        updateProgress();
        
        // Scroll to top
        document.querySelector('.register-box').scrollIntoView({ behavior: 'smooth' });
    }
}

/*
   Move to previous registration step
   HOW IT WORKS: Goes back to previous step
*/
function prevStep() {
    const step = document.getElementById(`step${currentStep}`);
    step.classList.add('hidden');
    
    currentStep--;
    
    const prevStepEl = document.getElementById(`step${currentStep}`);
    prevStepEl.classList.remove('hidden');
    
    updateProgress();
    document.querySelector('.register-box').scrollIntoView({ behavior: 'smooth' });
}

/*
   Update progress bar
   HOW IT WORKS: Shows how far through registration you are (33%, 66%, 100%)
*/
function updateProgress() {
    const progressFill = document.getElementById('progressFill');
    const currentStepEl = document.getElementById('currentStep');
    
    const progress = (currentStep / 3) * 100;
    if (progressFill) progressFill.style.width = progress + '%';
    if (currentStepEl) currentStepEl.textContent = currentStep;
}

/*
   Validate registration step
   HOW IT WORKS: Checks if all required fields in current step are filled correctly
*/
function validateStep(step) {
    if (step === 1) {
        const fullName = document.getElementById('fullName').value;
        const email = document.getElementById('registerEmail').value;
        const profession = document.getElementById('profession').value;
        const licenseNumber = document.getElementById('licenseNumber').value;
        
        if (!fullName || !email || !profession) {
            alert('Please fill in all required fields');
            return false;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('Please enter a valid email');
            return false;
        }
        
        // Check if license is required for selected profession
        const selectedProf = medicalProfessions.find(p => p.value === profession);
        if (selectedProf && selectedProf.requiresLicense && !licenseNumber.trim()) {
            alert('License number is required for ' + selectedProf.label);
            document.getElementById('licenseError').textContent = 'License number is required';
            return false;
        }
        
        // Validate license format if provided (at least 5 characters)
        if (licenseNumber.trim() && licenseNumber.length < 5) {
            alert('License number must be at least 5 characters long');
            document.getElementById('licenseError').textContent = 'License number must be at least 5 characters';
            return false;
        }
        
        // Clear any previous error messages
        document.getElementById('licenseError').textContent = '';
        
        return true;
    }
    
    if (step === 2) {
        const country = document.getElementById('country').value;
        const phone = document.getElementById('phoneNumber').value;
        const state = document.getElementById('state').value;
        const city = document.getElementById('city').value;
        
        if (!country || !phone || !state || !city) {
            alert('Please fill in all location fields');
            return false;
        }
        
        // Phone validation (basic)
        if (phone.length < 7) {
            alert('Please enter a valid phone number');
            return false;
        }
        
        return true;
    }
    
    if (step === 3) {
        const password = document.getElementById('registerPassword').value;
        const confirmPassword = document.getElementById('confirmPassword').value;
        const agreeTerms = document.getElementById('agreeTerms').checked;
        
        if (!password || !confirmPassword) {
            alert('Please enter and confirm password');
            return false;
        }
        
        if (password !== confirmPassword) {
            alert('Passwords do not match');
            return false;
        }
        
        if (password.length < 8) {
            alert('Password must be at least 8 characters');
            return false;
        }
        
        if (!agreeTerms) {
            alert('Please agree to Terms & Conditions');
            return false;
        }
        
        return true;
    }
    
    return true;
}

/*
   Check password strength
   HOW IT WORKS: Shows user if their password is weak, medium, or strong
*/
function checkPasswordStrength() {
    const password = document.getElementById('registerPassword').value;
    const strengthBar = document.getElementById('strengthBar');
    const strengthText = document.getElementById('strengthText');
    
    let strength = 0;
    let text = 'Weak';
    let color = '#dc3545';
    
    if (password.length >= 8) strength++;
    if (password.length >= 12) strength++;
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^a-zA-Z0-9]/.test(password)) strength++;
    
    const width = (strength / 5) * 100;
    
    if (strength <= 2) {
        text = 'Weak';
        color = '#dc3545';
    } else if (strength === 3) {
        text = 'Medium';
        color = '#ffc107';
    } else if (strength >= 4) {
        text = 'Strong';
        color = '#28a745';
    }
    
    if (strengthBar) {
        strengthBar.style.width = width + '%';
        strengthBar.style.backgroundColor = color;
    }
    
    if (strengthText) {
        strengthText.textContent = text;
        strengthText.style.color = color;
    }
}

/*
   Register form submission
   CONNECTS TO: Python Django Backend - /api/register/
   HOW IT WORKS: Send all registration data to backend to create account
*/
document.addEventListener('DOMContentLoaded', function() {
    // Initialize professions dropdown
    initializeProfessions();
    
    // Add click outside listener to close profession dropdown
    document.addEventListener('click', closeProfessionDropdown);
    
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Collect all form data
            const formData = {
                fullName: document.getElementById('fullName').value,
                email: document.getElementById('registerEmail').value,
                profession: document.getElementById('profession').value,
                licenseNumber: document.getElementById('licenseNumber').value,
                country: document.getElementById('country').value,
                countryCode: document.getElementById('countryCode').value,
                phoneNumber: document.getElementById('phoneNumber').value,
                state: document.getElementById('state').value,
                city: document.getElementById('city').value,
                password: document.getElementById('registerPassword').value,
                twoFactor: document.getElementById('enableTwoFactor').checked
            };
            
            // CONNECT HERE: backend/api/register/
            console.log('Registration data:', formData);
            
            // FOR DEMO: Show success and redirect
            alert('Registration successful! Redirecting to login...');
            window.location.href = 'index.html';
        });
    }
});

/*
   Update license field requirement based on profession
   SHOWS: License field as required for medical professionals
   NOTE: Patients do NOT need a license. Only medical practitioners require one.
*/
function updateLicenseFieldRequirement() {
    const professionSelect = document.getElementById('profession');
    const licenseField = document.getElementById('licenseNumber');
    const licenseGroup = licenseField ? licenseField.closest('.input-group') : null;
    
    if (!professionSelect || !licenseField) return;
    
    // Find the profession object based on current select value
    const selectedProf = medicalProfessions.find(p => p.value === professionSelect.value);
    const isRequired = selectedProf ? selectedProf.requiresLicense : false;
    
    // Update license field visibility and requirements
    if (licenseGroup) {
        if (isRequired) {
            // Show and make required for medical professionals
            licenseGroup.style.display = 'block';
            licenseField.required = true;
            licenseField.setAttribute('required', 'required');
            licenseField.placeholder = 'Your professional license number (required)';
            
            // Update label with red asterisk
            const label = licenseGroup.querySelector('label');
            if (label && !label.textContent.includes('*')) {
                label.textContent = 'License Number ';
                const asterisk = document.createElement('span');
                asterisk.textContent = '*';
                asterisk.style.color = 'red';
                label.appendChild(asterisk);
            }
        } else {
            // Hide for patients - license not needed
            licenseGroup.style.display = 'none';
            licenseField.required = false;
            licenseField.removeAttribute('required');
            licenseField.value = '';
            licenseField.placeholder = 'Your professional license number (optional)';
            
            // Update label without asterisk
            const label = licenseGroup.querySelector('label');
            if (label) {
                label.textContent = 'License Number ';
                const asterisk = label.querySelector('span[style*="color"]');
                if (asterisk) {
                    asterisk.remove();
                }
            }
        }
    }
}

/*
   Validate license number format
*/
function validateLicenseNumber() {
    const licenseNumber = document.getElementById('licenseNumber').value;
    const licenseError = document.getElementById('licenseError');
    
    if (licenseNumber.trim() && licenseNumber.length < 5) {
        licenseError.textContent = 'License number must be at least 5 characters long';
    } else if (licenseNumber.trim()) {
        licenseError.textContent = '';
    }
}

// ==================== CHAT PAGE FUNCTIONS ====================

/*
   Send message in chat
   CONNECTS TO: Message storage system in Python Django
   HOW IT WORKS: Takes what you typed, sends it to the doctor, and displays it
*/
function sendMessage() {
    const messageInput = document.getElementById('messageInput');
    const message = messageInput.value.trim();
    
    if (!message) return;
    
    const messagesContainer = document.getElementById('messagesContainer');
    
    // Create message element
    const messageGroup = document.createElement('div');
    messageGroup.className = 'message-group sent';
    
    const currentTime = new Date().toLocaleTimeString('en-US', { 
        hour: 'numeric', 
        minute: '2-digit',
        hour12: true 
    });
    
    messageGroup.innerHTML = `
        <div class="message-item">
            <div class="message-bubble sent-message">
                <p>${message}</p>
                <div class="message-footer">
                    <span class="message-time">${currentTime}</span>
                    <span class="message-status" title="Sent">
                        <i class="fas fa-check"></i> <!-- ✓ -->
                    </span>
                </div>
            </div>
        </div>
        <div class="message-actions">
            <button class="edit-msg-btn" onclick="editMessage(this)" title="Edit"><i class="fas fa-edit"></i> <!-- ✏️ --></button>
            <button class="delete-msg-btn" onclick="deleteMessage(this)" title="Delete"><i class="fas fa-trash"></i> <!-- 🗑️ --></button>
        </div>
    `;
    
    messagesContainer.appendChild(messageGroup);
    
    // Simulate delivery status update
    setTimeout(() => {
        const statusIcon = messageGroup.querySelector('.message-status i');
        if (statusIcon) {
            statusIcon.classList.remove('fa-check');
            statusIcon.classList.add('fa-check-double');
        }
    }, 1500);
    
    // Simulate "seen" status update (in real app, wait for backend response)
    setTimeout(() => {
        const statusSpan = messageGroup.querySelector('.message-status');
        if (statusSpan) {
            statusSpan.classList.add('seen');
            const statusIcon = statusSpan.querySelector('i');
            if (statusIcon) {
                statusIcon.classList.remove('fa-check-double');
                statusIcon.classList.add('fa-check-double');
            }
        }
    }, 3000);
    
    // Clear input
    messageInput.value = '';
    messageInput.style.height = 'auto';
    
    // Scroll to bottom
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
    
    // CONNECT HERE: backend/api/messages/send/
    console.log('Message sent:', message);
}

/*
   Handle Enter key in message input
   HOW IT WORKS: Send message when user presses Enter, add new line with Shift+Enter
*/
function handleMessageKeyPress(event) {
    if (event.key === 'Enter' && !event.shiftKey) {
        event.preventDefault();
        sendMessage();
    }
}

/*
   Auto-resize textarea as user types
   IMPORTANT: Prevents screen enlargement
   HOW IT WORKS: As you type more, the input box grows but stays within limits
*/
function autoResizeInput() {
    const textarea = document.getElementById('messageInput');
    if (textarea) {
        textarea.style.height = 'auto';
        const newHeight = Math.min(textarea.scrollHeight, 120); // Max 120px
        textarea.style.height = newHeight + 'px';
    }
}

/*
   Edit message
   HOW IT WORKS: Let user modify what they wrote
*/
function editMessage(button) {
    const bubble = button.closest('.message-group').querySelector('.message-bubble');
    const messageText = bubble.querySelector('p').textContent;
    
    const modal = document.getElementById('editModal');
    const editInput = document.getElementById('editMessageInput');
    
    editInput.value = messageText;
    modal.classList.remove('hidden');
    
    // Store reference to the message for saving
    window.messageToEdit = bubble.querySelector('p');
}

/*
   Save edited message
   CONNECTS TO: Backend message update system
*/
function saveEditMessage() {
    const editInput = document.getElementById('editMessageInput');
    const newText = editInput.value.trim();
    
    if (!newText) {
        alert('Message cannot be empty');
        return;
    }
    
    if (window.messageToEdit) {
        window.messageToEdit.textContent = newText;
        window.messageToEdit.parentElement.innerHTML += '<span class="edited-indicator">(edited)</span>';
    }
    
    closeModal('editModal');
    
    // CONNECT HERE: backend/api/messages/update/
    console.log('Message edited:', newText);
}

/*
   Delete message
   HOW IT WORKS: Show user options to delete for everyone or just for them
*/
function deleteMessage(button) {
    const modal = document.getElementById('deleteModal');
    modal.classList.remove('hidden');
    
    // Store reference to message
    window.messageToDelete = button.closest('.message-group');
}

/*
   Delete message for everyone
   CONNECTS TO: Message deletion in backend
   HOW IT WORKS: Removes message completely for all users
*/
function deleteForEveryone() {
    if (window.messageToDelete) {
        window.messageToDelete.remove();
    }
    closeModal('deleteModal');
    
    // CONNECT HERE: backend/api/messages/delete-everyone/
    console.log('Message deleted for everyone');
}

/*
   Delete message for me only
   HOW IT WORKS: Hides message on your device but others can still see it
*/
function deleteForMe() {
    if (window.messageToDelete) {
        window.messageToDelete.style.opacity = '0.5';
        const bubble = window.messageToDelete.querySelector('.message-bubble');
        bubble.innerHTML = '<p style="font-style: italic; opacity: 0.5;">This message was deleted</p>';
    }
    closeModal('deleteModal');
    
    // CONNECT HERE: backend/api/messages/delete-me/
    console.log('Message deleted for me');
}

/*
   Attach file to message
   CONNECTS TO: File upload system
   HOW IT WORKS: Click to send photos, documents, or other files
*/
function attachFile() {
    const input = document.createElement('input');
    input.type = 'file';
    input.onchange = function(e) {
        const file = e.target.files[0];
        console.log('File selected:', file.name);
        
        // CONNECT HERE: backend/api/messages/upload-file/
        alert('File upload: ' + file.name + ' - Would be sent to backend');
    };
    input.click();
}

/*
   Show emoji picker
   CONNECTS TO: Emoji library
*/
function showEmojiPicker() {
    // CONNECT HERE: Emoji picker library or modal
    alert('Emoji picker would open here');
}

/*
   Start voice call
   CONNECTS TO: WebRTC audio streaming
   HOW IT WORKS: Initiates a phone call through the internet
*/
function startVoiceCall() {
    const modal = document.getElementById('voiceCallModal');
    modal.classList.remove('hidden');
    
    // CONNECT HERE: WebRTC library (PeerJS or similar)
    console.log('Voice call initiated');
    
    // Simulate call duration
    let seconds = 0;
    const interval = setInterval(() => {
        seconds++;
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        const durationEl = document.getElementById('callDuration');
        if (durationEl) {
            durationEl.textContent = `${mins}:${secs < 10 ? '0' : ''}${secs}`;
        }
    }, 1000);
    
    window.callInterval = interval;
}

/*
   End voice call
*/
function endVoiceCall() {
    if (window.callInterval) clearInterval(window.callInterval);
    closeModal('voiceCallModal');
    console.log('Voice call ended');
}

/*
   Toggle microphone
*/
function toggleMicrophone() {
    // CONNECT HERE: Audio stream control
    console.log('Microphone toggled');
}

/*
   Toggle speaker
*/
function toggleSpeaker() {
    // CONNECT HERE: Audio output control
    console.log('Speaker toggled');
}

/*
   Start video call
   CONNECTS TO: WebRTC video streaming
   HOW IT WORKS: Shows video of both people
*/
function startVideoCall() {
    const modal = document.getElementById('videoCallModal');
    modal.classList.remove('hidden');
    
    // CONNECT HERE: WebRTC video library
    console.log('Video call initiated');
}

/*
   End video call
*/
function endVideoCall() {
    closeModal('videoCallModal');
    console.log('Video call ended');
}

/*
   Toggle camera
*/
function toggleCamera() {
    // CONNECT HERE: Camera stream control
    console.log('Camera toggled');
}

/*
   Share screen
*/
function shareScreen() {
    // CONNECT HERE: Screen sharing API
    console.log('Screen sharing initiated');
}

/*
   Filter conversations
*/
function filterConversations() {
    const searchTerm = document.getElementById('searchConversations').value.toLowerCase();
    const conversations = document.querySelectorAll('.conversation-item');
    
    conversations.forEach(conv => {
        const name = conv.querySelector('h3').textContent.toLowerCase();
        if (name.includes(searchTerm)) {
            conv.style.display = 'flex';
        } else {
            conv.style.display = 'none';
        }
    });
}

/*
   Open chat with specific doctor
   CONNECTS TO: Backend to fetch conversation history
   HOW IT WORKS: Updates the chat display when user clicks on a conversation
*/
function openChat(doctorId) {
    console.log('Opening chat with doctor ID:', doctorId);
    
    // Update active conversation highlight
    document.querySelectorAll('.conversation-item').forEach(item => {
        item.classList.remove('active');
    });
    
    const conversationItem = event.target.closest('.conversation-item');
    if (conversationItem) {
        conversationItem.classList.add('active');
        
        // Extract doctor info from the conversation item
        const doctorName = conversationItem.querySelector('h3').textContent;
        const doctorAvatar = conversationItem.querySelector('.avatar-text').textContent;
        
        // Update chat header with selected doctor info
        document.querySelector('.chat-header-info h2').textContent = doctorName;
        document.querySelector('.chat-avatar .avatar-text').textContent = doctorAvatar;
        
        // Load conversation messages (in real app, fetch from backend)
        loadConversationMessages(doctorId);
    }
}

/*
   Load conversation messages for selected doctor
   CONNECTS TO: Backend API to fetch message history
*/
function loadConversationMessages(doctorId) {
    const messagesContainer = document.getElementById('messagesContainer');
    
    // Sample conversations data (in production, fetch from backend)
    const conversationsData = {
        1: [ // Dr. Heritage
            { type: 'received', text: 'Hi! How are you feeling today?', time: '2:28 PM', name: 'Dr. H', sender: 'Dr. Heritage' },
            { type: 'sent', text: 'I\'m doing better, thanks for checking up', time: '2:29 PM', status: 'seen' },
            { type: 'received', text: 'Great! Remember to take your medication regularly.', time: '2:30 PM', name: 'Dr. H', sender: 'Dr. Heritage' },
            { type: 'sent', text: 'Will do, thank you doctor!', time: '2:31 PM', status: 'seen' }
        ],
        2: [ // Dr. Paulfaith
            { type: 'received', text: 'Your prescription is ready', time: 'Yesterday', name: 'Dr. P', sender: 'Dr. Paulfaith' },
            { type: 'received', text: 'You can pick it up at the pharmacy', time: 'Yesterday', name: 'Dr. P', sender: 'Dr. Paulfaith' }
        ]
    };
    
    // Get messages for this doctor, or empty array if not found
    const messages = conversationsData[doctorId] || [];
    
    // Clear existing messages
    messagesContainer.innerHTML = '';
    
    // Render messages
    messages.forEach(msg => {
        const messageGroup = document.createElement('div');
        messageGroup.className = `message-group ${msg.type}`;
        
        const currentTime = msg.time;
        
        if (msg.type === 'received') {
            messageGroup.innerHTML = `
                <div class="message-item">
                    <div class="message-avatar">
                        <span class="avatar-text">${msg.name}</span>
                    </div>
                    <div class="message-bubble received-message">
                        <p>${msg.text}</p>
                        <span class="message-time">${currentTime}</span>
                    </div>
                </div>
            `;
        } else {
            // Determine status icon based on message status
            let statusIcon = '<i class="fas fa-check"></i> <!-- ✓ -->';
            let statusClass = '';
            
            if (msg.status === 'delivered') {
                statusIcon = '<i class="fas fa-check-double"></i> <!-- ✓✓ -->';
            } else if (msg.status === 'seen') {
                statusIcon = '<i class="fas fa-check-double"></i> <!-- ✓✓ -->';
                statusClass = 'seen';
            }
            
            messageGroup.innerHTML = `
                <div class="message-item">
                    <div class="message-bubble sent-message">
                        <p>${msg.text}</p>
                        <div class="message-footer">
                            <span class="message-time">${currentTime}</span>
                            <span class="message-status ${statusClass}" title="${msg.status || 'sent'}">
                                ${statusIcon}
                            </span>
                        </div>
                    </div>
                </div>
                <div class="message-actions">
                    <button class="edit-msg-btn" onclick="editMessage(this)" title="Edit"><i class="fas fa-edit"></i> <!-- ✏️ --></button>
                    <button class="delete-msg-btn" onclick="deleteMessage(this)" title="Delete"><i class="fas fa-trash"></i> <!-- 🗑️ --></button>
                </div>
            `;
        }
        
        messagesContainer.appendChild(messageGroup);
    });
    
    // Scroll to bottom
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

/*
   Open doctor directory
*/
function openDirectory() {
    window.location.href = 'directory.html';
}

/*
   Open user profile from chat
*/
function openUserProfile() {
    window.location.href = 'profile.html';
}

/*
   Toggle chat menu
*/
function toggleChatMenu() {
    const menu = document.getElementById('chatMenu');
    menu.classList.toggle('hidden');
}

/*
   Block user
*/
function blockUser() {
    if (confirm('Are you sure you want to block this user?')) {
        console.log('User blocked');
        // CONNECT HERE: backend/api/users/block/
        alert('User has been blocked');
        toggleChatMenu();
    }
}

/*
   Mute notifications
*/
function muteNotifications() {
    console.log('Notifications muted');
    // CONNECT HERE: backend/api/notifications/mute/
    alert('Notifications muted for 1 hour');
    toggleChatMenu();
}

/*
   Clear chat history
*/
function clearChat() {
    if (confirm('Are you sure? This cannot be undone.')) {
        const messagesContainer = document.getElementById('messagesContainer');
        const messageElements = messagesContainer.querySelectorAll('.message-group');
        messageElements.forEach(msg => msg.remove());
        
        // CONNECT HERE: backend/api/messages/clear/
        console.log('Chat cleared');
        toggleChatMenu();
    }
}

// ==================== HEALTH TRACKING FUNCTIONS ====================

/*
   Switch health tracking tabs
   HOW IT WORKS: Shows different sections like Vitals, Medications, Appointments
*/
function switchHealthTab(tabName) {
    // Hide all tabs
    document.querySelectorAll('.health-tab').forEach(tab => {
        tab.classList.add('hidden');
    });
    
    // Remove active class from all buttons
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Show selected tab
    const tab = document.getElementById(tabName + 'Tab');
    if (tab) tab.classList.remove('hidden');
    
    // Activate button
    event.target.classList.add('active');
}

/*
   Add vital sign modal
*/
function openAddVital() {
    const modal = document.getElementById('addVitalModal');
    if (modal) modal.classList.remove('hidden');
}

/*
   Save vital sign
*/
function saveVital(event) {
    event.preventDefault();
    // CONNECT HERE: backend/api/health/vitals/add/
    console.log('Vital saved');
    closeModal('addVitalModal');
    alert('Vital sign recorded successfully');
}

/*
   Add medication modal
*/
function openAddMedication() {
    const modal = document.getElementById('addMedicationModal');
    if (modal) modal.classList.remove('hidden');
}

/*
   Save medication
*/
function saveMedication(event) {
    event.preventDefault();
    // CONNECT HERE: backend/api/health/medications/add/
    console.log('Medication added');
    closeModal('addMedicationModal');
    alert('Medication added successfully');
}

/*
   Schedule appointment modal
*/
function openScheduleAppointment() {
    const modal = document.getElementById('scheduleAppointmentModal');
    if (modal) modal.classList.remove('hidden');
}

/*
   Schedule appointment
*/
function scheduleAppointment(event) {
    event.preventDefault();
    // CONNECT HERE: backend/api/appointments/schedule/
    console.log('Appointment scheduled');
    closeModal('scheduleAppointmentModal');
    alert('Appointment scheduled successfully');
}

/*
   Back to chat
*/
function backToChat() {
    window.location.href = 'chat.html';
}

// ==================== PROFILE PAGE FUNCTIONS ====================

/*
   Switch profile tabs
*/
function switchTab(tabName) {
    // Hide all tabs
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Remove active from buttons
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Show selected tab
    const tab = document.getElementById(tabName + 'Tab');
    if (tab) tab.classList.add('active');
    
    // Activate button
    event.target.classList.add('active');
}

/*
   Start chat with doctor
*/
function startChat() {
    window.location.href = 'chat.html';
}

/*
   Initiate voice call from profile
*/
function initiateVoiceCall() {
    startVoiceCall();
}

/*
   Initiate video call from profile
*/
function initiateVideoCall() {
    startVideoCall();
}

/*
   Toggle profile menu
*/
function toggleProfileMenu() {
    const menu = document.getElementById('profileMenu');
    menu.classList.toggle('hidden');
}

/*
   Add to contacts
*/
function addToContacts() {
    // CONNECT HERE: backend/api/contacts/add/
    alert('Doctor added to contacts');
    toggleProfileMenu();
}

/*
   Report user modal
   IMPORTANT: Safety feature to report inappropriate behavior
   HOW IT WORKS: Users can report harassment, spam, fake profiles, etc.
*/
function reportUser() {
    const modal = document.getElementById('reportModal');
    if (modal) modal.classList.remove('hidden');
    toggleProfileMenu();
}

/*
   Update report reason details
*/
function updateReportReasonDetails() {
    const reason = document.getElementById('reportReason').value;
    const details = {
        'harassment': 'Is this person harassing or bullying you?',
        'inappropriate': 'What inappropriate content or behavior did you see?',
        'spam': 'How is this person spamming you?',
        'fake': 'Why do you think this is a fake profile?',
        'professional': 'What unprofessional conduct did you witness?',
        'abuse': 'What abusive behavior or threats did you receive?',
        'other': 'Please describe the issue'
    };
    
    // You can update placeholder text here if needed
}

/*
   Submit report
   CONNECTS TO: Report management system
   HOW IT WORKS: Sends report to administrators who review and take action
*/
function submitReport(event) {
    event.preventDefault();
    
    const reportData = {
        reason: document.getElementById('reportReason').value,
        description: document.getElementById('reportDescription').value,
        email: document.getElementById('reportEmail').value,
        anonymous: document.getElementById('reportAnonymous').checked
    };
    
    // CONNECT HERE: backend/api/reports/submit/
    console.log('Report submitted:', reportData);
    
    closeModal('reportModal');
    alert('Thank you for your report. Our team will review it shortly.');
}

/*
   Book appointment from profile
*/
function bookAppointment(day, time) {
    const modal = document.getElementById('bookAppointmentModal');
    if (modal) {
        modal.classList.remove('hidden');
        const dateTimeEl = document.getElementById('selectedDateTime');
        if (dateTimeEl) {
            dateTimeEl.value = `${day} at ${time}`;
        }
    }
}

/*
   Confirm appointment booking
*/
function confirmAppointmentBooking(event) {
    event.preventDefault();
    // CONNECT HERE: backend/api/appointments/book/
    console.log('Appointment booked');
    closeModal('bookAppointmentModal');
    alert('Appointment booked successfully. You will receive a confirmation email.');
}

/*
   Go back from profile
*/
function goBack() {
    window.history.back();
}

// ==================== DIRECTORY PAGE FUNCTIONS ====================

/*
   Update state filter when country changes
   HOW IT WORKS: Populates state dropdown based on selected country
*/
function updateStateFilter() {
    const countrySelect = document.getElementById('filterCountry');
    const stateSelect = document.getElementById('filterState');
    const citySelect = document.getElementById('filterCity');
    const selectedCountry = countrySelect.value;
    
    // Reset state and city selects
    stateSelect.innerHTML = '<option value="">All States</option>';
    citySelect.innerHTML = '<option value="">All Cities</option>';
    
    if (!selectedCountry || !countriesData[selectedCountry]) {
        return;
    }
    
    const states = countriesData[selectedCountry].states;
    Object.keys(states).forEach(state => {
        const option = document.createElement('option');
        option.value = state;
        option.textContent = state;
        stateSelect.appendChild(option);
    });
}

/*
   Update city filter when state changes
   HOW IT WORKS: Populates city dropdown based on selected state
*/
function updateCityFilter() {
    const countrySelect = document.getElementById('filterCountry');
    const stateSelect = document.getElementById('filterState');
    const citySelect = document.getElementById('filterCity');
    const selectedCountry = countrySelect.value;
    const selectedState = stateSelect.value;
    
    // Reset city select
    citySelect.innerHTML = '<option value="">All Cities</option>';
    
    if (!selectedCountry || !selectedState || !countriesData[selectedCountry]) {
        return;
    }
    
    const cities = countriesData[selectedCountry].states[selectedState];
    if (!cities) return;
    
    cities.forEach(city => {
        const option = document.createElement('option');
        option.value = city;
        option.textContent = city;
        citySelect.appendChild(option);
    });
    
    filterDoctors();
}

/*
   Filter doctors based on criteria
   HOW IT WORKS: Shows/hides doctors based on selected filters
*/
function filterDoctors() {
    const searchTerm = document.getElementById('doctorSearch').value.toLowerCase();
    const country = document.getElementById('filterCountry').value;
    const state = document.getElementById('filterState').value;
    const city = document.getElementById('filterCity').value;
    const specialty = document.getElementById('filterSpecialization').value;
    const rating = document.getElementById('filterRating').value;
    const availability = document.getElementById('filterAvailability').value;
    
    const cards = document.querySelectorAll('.doctor-card');
    let visibleCount = 0;
    
    cards.forEach(card => {
        let show = true;
        
        // Check search term
        const name = card.querySelector('h3').textContent.toLowerCase();
        if (searchTerm && !name.includes(searchTerm)) show = false;
        
        // Check country (would need data attributes)
        // Check state (would need data attributes)
        // Check city (would need data attributes)
        // Check specialty (would need data attributes)
        // Check rating (would need data attributes)
        // Check availability (would need data attributes)
        
        if (show) {
            card.style.display = 'block';
            visibleCount++;
        } else {
            card.style.display = 'none';
        }
    });
    
    // Show/hide no results message
    const noResults = document.getElementById('noResults');
    if (visibleCount === 0 && noResults) {
        noResults.classList.remove('hidden');
    } else if (noResults) {
        noResults.classList.add('hidden');
    }
}

/*
   Clear all filters
*/
function clearAllFilters() {
    document.getElementById('doctorSearch').value = '';
    document.getElementById('filterCountry').value = '';
    document.getElementById('filterState').value = '';
    document.getElementById('filterCity').value = '';
    document.getElementById('filterSpecialization').value = '';
    document.getElementById('filterRating').value = '';
    document.getElementById('filterAvailability').value = '';
    
    filterDoctors();
}

// ==================== MOBILE NAVIGATION ====================

/*
   Navigate to different pages on mobile
   SHOWS: Chat, Health, Settings tabs
*/
function navigateTo(page) {
    // Update active nav button
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    event.target.closest('.nav-btn').classList.add('active');
    
    // Navigate to appropriate page
    switch(page) {
        case 'chat':
            window.location.href = 'chat.html';
            break;
        case 'health':
            window.location.href = 'health.html';
            break;
        case 'settings':
            window.location.href = 'settings.html';
            break;
        default:
            console.log('Unknown page:', page);
    }
}

// ==================== SETTINGS PAGE FUNCTIONS ====================

/*
   Save setting to local storage
   CONNECTS TO: Backend API to persist settings
*/
function saveSetting(setting, value) {
    localStorage.setItem('setting_' + setting, JSON.stringify(value));
    console.log('Setting saved:', setting, value);
    // CONNECT HERE: backend/api/settings/save/
}

/*
   View blocked contacts
*/
function viewBlockedContacts() {
    alert('Blocked contacts:\n\n- Dr. Smith\n- Dr. Johnson');
    // CONNECT HERE: backend/api/blocked-contacts/
}

/*
   Enable two-factor authentication
*/
function enableTwoFactor() {
    const phone = prompt('Enter your phone number for two-factor authentication:');
    if (phone) {
        alert('Two-factor authentication enabled!\nWe\'ve sent a code to ' + phone);
        // CONNECT HERE: backend/api/auth/2fa/enable/
    }
}

/*
   Change email address
*/
function changeEmail() {
    const newEmail = prompt('Enter your new email address:');
    if (newEmail && newEmail.includes('@')) {
        alert('A verification link has been sent to ' + newEmail);
        // CONNECT HERE: backend/api/settings/email/change/
    } else if (newEmail) {
        alert('Please enter a valid email address');
    }
}

/*
   Change password
*/
function changePassword() {
    const currentPassword = prompt('Enter your current password:');
    if (currentPassword) {
        const newPassword = prompt('Enter your new password:');
        if (newPassword && newPassword.length >= 8) {
            const confirmPassword = prompt('Confirm your new password:');
            if (confirmPassword === newPassword) {
                alert('Password changed successfully!');
                // CONNECT HERE: backend/api/auth/password/change/
            } else {
                alert('Passwords do not match');
            }
        } else {
            alert('Password must be at least 8 characters long');
        }
    }
}

/*
   Clear app cache
*/
function clearCache() {
    if (confirm('This will clear all cached data. Continue?')) {
        localStorage.clear();
        sessionStorage.clear();
        alert('Cache cleared successfully!');
        // CONNECT HERE: backend/api/settings/clear-cache/
    }
}

/*
   Show about page
*/
function showAbout() {
    alert('MedicChat v1.0.0\n\nA secure platform connecting patients with healthcare professionals.\n\nFor more information, visit www.medic-consult.com');
}

/*
   Show privacy policy
*/
function showPrivacyPolicy() {
    window.open('privacy-policy.html', '_blank');
}

/*
   Logout user
*/
function logoutUser() {
    if (confirm('Are you sure you want to logout from all devices?')) {
        // Clear session data
        localStorage.clear();
        sessionStorage.clear();
        
        alert('Logged out successfully!');
        window.location.href = 'index.html';
        // CONNECT HERE: backend/api/auth/logout/
    }
}

/*
   Delete account
*/
function deleteAccount() {
    if (confirm('This action cannot be undone. Are you absolutely sure you want to delete your account?\n\nAll your data will be permanently deleted.')) {
        const password = prompt('Enter your password to confirm account deletion:');
        if (password) {
            alert('Your account has been deleted. We\'re sorry to see you go!');
            window.location.href = 'index.html';
            // CONNECT HERE: backend/api/users/delete-account/
        }
    }
}

/*
   Filter invite list
*/
function filterInviteList() {
    const searchTerm = document.getElementById('inviteSearch').value.toLowerCase();
    // Filter logic here
}

/*
   Start chat with doctor from directory
*/
function startChatWithDoctor(doctorId) {
    // CONNECT HERE: Initialize chat and redirect
    window.location.href = 'chat.html';
}

/*
   View doctor profile
*/
function viewDoctorProfile(doctorId) {
    window.location.href = 'profile.html';
}

/*
   Pagination - Track current page
*/
let currentPage = 1;
const itemsPerPage = 6; // 6 doctors per page

function nextPage() {
    const totalPages = Math.ceil(document.querySelectorAll('.doctor-card:not([style*="display: none"])').length / itemsPerPage);
    if (currentPage < totalPages) {
        currentPage++;
        updatePagination();
    }
}

function previousPage() {
    if (currentPage > 1) {
        currentPage--;
        updatePagination();
    }
}

/*
   Update pagination display
*/
function updatePagination() {
    const cards = document.querySelectorAll('.doctor-card');
    const visibleCards = Array.from(cards).filter(card => card.style.display !== 'none');
    const totalPages = Math.ceil(visibleCards.length / itemsPerPage);
    
    // Update page info
    document.getElementById('currentPage').textContent = currentPage;
    document.getElementById('totalPages').textContent = totalPages;
    
    // Show/hide pagination buttons
    const prevBtn = document.querySelector('.pagination .page-btn:first-of-type');
    const nextBtn = document.querySelector('.pagination .page-btn:last-of-type');
    
    if (prevBtn) prevBtn.disabled = currentPage === 1;
    if (nextBtn) nextBtn.disabled = currentPage >= totalPages;
    
    // Hide/show cards based on current page
    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    
    visibleCards.forEach((card, index) => {
        if (index >= start && index < end) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// ==================== MODAL FUNCTIONS ====================

/*
   Close modal
   HOW IT WORKS: Click outside or on close button to close the popup
*/
function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('hidden');
    }
}

// Close modals when clicking outside
document.addEventListener('click', function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.classList.add('hidden');
    }
});

// ==================== UTILITY FUNCTIONS ====================

/*
   Format time
*/
function formatTime(date) {
    return date.toLocaleTimeString('en-US', { 
        hour: 'numeric', 
        minute: '2-digit',
        hour12: true 
    });
}

/*
   Format date
*/
function formatDate(date) {
    return date.toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric',
        year: 'numeric'
    });
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    console.log('MedicChat Frontend Initialized');
    
    // Any initialization code goes here
    updateProgress();
});
