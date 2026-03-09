// Sample Data
const sampleData = {
    patient: {
        patientId: "PAT001",
        name: "Arun Kumar",
        age: 32,
        mobile: "+919876543210",
        city: "Coimbatore",
        district: "Tamil Nadu",
        bloodGroup: "O+",
        healthScore: 87
    },
    
    appointments: [
        {
            id: "APT001",
            patientId: "PAT001",
            doctorId: "DOC101",
            doctorName: "Dr. Priya Sharma",
            specialization: "Cardiologist",
            hospital: "City Care Hospital",
            date: "2023-10-25",
            time: "11:00",
            status: "confirmed",
            reason: "Routine checkup for hypertension"
        },
        {
            id: "APT002",
            patientId: "PAT001",
            doctorId: "DOC102",
            doctorName: "Dr. Rajesh Kumar",
            specialization: "Orthopedist",
            hospital: "Apollo Hospital",
            date: "2023-10-26",
            time: "15:30",
            status: "pending",
            reason: "Knee pain consultation"
        },
        {
            id: "APT003",
            patientId: "PAT001",
            doctorId: "DOC103",
            doctorName: "Dr. Meena Patel",
            specialization: "Neurologist",
            hospital: "Fortis Hospital",
            date: "2023-10-20",
            time: "14:00",
            status: "completed",
            reason: "Migraine follow-up"
        }
    ],
    
    healthRecords: [
        {
            id: "REC001",
            type: "prescription",
            title: "Hypertension Medication",
            date: "2023-10-15",
            doctor: "Dr. Priya Sharma",
            fileSize: "2.1 MB",
            description: "Monthly prescription for blood pressure control"
        },
        {
            id: "REC002",
            type: "lab",
            title: "Complete Blood Count",
            date: "2023-10-10",
            doctor: "Dr. Sharma",
            fileSize: "1.5 MB",
            description: "Routine blood test results"
        },
        {
            id: "REC003",
            type: "scan",
            title: "Knee X-Ray",
            date: "2023-10-05",
            doctor: "Dr. Rajesh Kumar",
            fileSize: "3.2 MB",
            description: "Right knee X-ray report"
        },
        {
            id: "REC004",
            type: "prescription",
            title: "Migraine Treatment",
            date: "2023-09-28",
            doctor: "Dr. Meena Patel",
            fileSize: "1.8 MB",
            description: "Medication for chronic migraine"
        }
    ],
    
    hospitals: [
        {
            id: "HOSP01",
            name: "City Care Hospital",
            city: "Coimbatore",
            rating: 4.5,
            distance: "2.5 km",
            departments: ["Cardiology", "Orthopedics", "General Medicine"],
            features: ["24/7 Emergency", "ICU", "Pharmacy"],
            doctors: [
                { id: "DOC101", name: "Dr. Priya Sharma", specialization: "Cardiologist", experience: 10, availability: "10:00-12:00, 15:00-17:00" },
                { id: "DOC104", name: "Dr. Sanjay Verma", specialization: "General Medicine", experience: 8, availability: "09:00-13:00" }
            ]
        },
        {
            id: "HOSP02",
            name: "Apollo Hospital",
            city: "Coimbatore",
            rating: 4.8,
            distance: "5.2 km",
            departments: ["Orthopedics", "Neurology", "Pediatrics"],
            features: ["Advanced ICU", "Ambulance", "Cafeteria"],
            doctors: [
                { id: "DOC102", name: "Dr. Rajesh Kumar", specialization: "Orthopedist", experience: 12, availability: "14:00-18:00" },
                { id: "DOC103", name: "Dr. Meena Patel", specialization: "Neurologist", experience: 15, availability: "11:00-16:00" }
            ]
        },
        {
            id: "DOC105", 
            name: "Fortis Hospital",
            city: "Coimbatore",
            rating: 4.6,
            distance: "7.8 km",
            departments: ["Cardiology", "Oncology", "Dermatology"],
            features: ["Cancer Center", "Rehabilitation", "Health Checkup"],
            doctors: [
                { id: "DOC106", name: "Dr. Anil Kapoor", specialization: "Oncologist", experience: 20, availability: "10:00-14:00" },
                { id: "DOC107", name: "Dr. Sunita Reddy", specialization: "Dermatologist", experience: 9, availability: "13:00-17:00" }
            ]
        }
    ]
};

// DOM Elements
let currentRole = 'patient';
let currentPage = 'dashboard';
let healthChart = null;

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    // Remove preloader after 2 seconds
    setTimeout(() => {
        document.querySelector('.preloader').classList.add('hidden');
    }, 2000);
    
    // Initialize event listeners
    initEventListeners();
    
    // Initialize demo data
    loadDashboardData();
});

// Initialize all event listeners
function initEventListeners() {
    // Role selection
    document.querySelectorAll('.role-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.role-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentRole = btn.dataset.role;
            updateRoleUI(currentRole);
        });
    });
    
    // Demo login buttons
    document.querySelector('.patient-demo').addEventListener('click', () => demoLogin('patient'));
    document.querySelector('.doctor-demo').addEventListener('click', () => demoLogin('doctor'));
    document.querySelector('.admin-demo').addEventListener('click', () => demoLogin('admin'));
    
    // Send OTP button
    document.getElementById('sendOtpBtn').addEventListener('click', sendOTP);
    
    // Login button
    document.getElementById('loginBtn').addEventListener('click', login);
    
    // Resend OTP button
    document.getElementById('resendOtpBtn').addEventListener('click', resendOTP);
    
    // Logout button
    document.getElementById('logoutBtn').addEventListener('click', logout);
    
    // Navigation links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const page = link.dataset.page;
            navigateToPage(page);
        });
    });
    
    // Tab buttons
    document.querySelectorAll('.tab-btn').forEach(tab => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('.tab-btn').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            loadAppointments(tab.dataset.tab);
        });
    });
    
    // Book appointment button
    document.getElementById('bookAppointmentBtn').addEventListener('click', openBookingModal);
    
    // Upload record button
    document.getElementById('uploadRecordBtn').addEventListener('click', uploadRecord);
    
    // Time slot selection
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('time-slot')) {
            document.querySelectorAll('.time-slot').forEach(slot => slot.classList.remove('selected'));
            e.target.classList.add('selected');
        }
    });
    
    // Modal close buttons
    document.querySelectorAll('.modal-close, .chatbot-close').forEach(btn => {
        btn.addEventListener('click', closeModal);
    });
    
    // Close modal on outside click
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            closeModal();
        }
    });
    
    // Language selector
    document.getElementById('languageSelect').addEventListener('change', changeLanguage);
    
    // Chatbot input
    document.querySelector('.chatbot-input button').addEventListener('click', sendChatMessage);
    document.querySelector('.chatbot-input input').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendChatMessage();
    });
    
    // Voice button
    document.querySelector('.voice-btn').addEventListener('click', voiceInput);
}

// Update UI based on selected role
function updateRoleUI(role) {
    const roleBtns = document.querySelectorAll('.role-btn');
    roleBtns.forEach(btn => {
        if (btn.dataset.role === role) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
    
    // Update demo buttons text
    const demoBtns = document.querySelectorAll('.demo-btn');
    demoBtns[0].textContent = `${role.charAt(0).toUpperCase() + role.slice(1)} Demo`;
}

// Simulate OTP sending
function sendOTP() {
    const mobileInput = document.getElementById('mobileNumber');
    const mobile = mobileInput.value;
    
    if (!mobile || mobile.length < 10) {
        showNotification('Please enter a valid mobile number', 'error');
        return;
    }
    
    // Show OTP container
    document.querySelector('.otp-container').classList.remove('hidden');
    
    // Start OTP timer
    startOTPTimer();
    
    // Simulate API call
    showNotification(`OTP sent to ${mobile}`, 'success');
    
    // Auto-fill OTP for demo
    if (mobile.includes('9876543210')) {
        setTimeout(() => {
            document.getElementById('otpInput').value = '123456';
        }, 1000);
    }
}

// Start OTP timer (2 minutes)
function startOTPTimer() {
    let timeLeft = 120; // 2 minutes in seconds
    const timerElement = document.getElementById('otpTimer');
    const resendBtn = document.getElementById('resendOtpBtn');
    
    resendBtn.disabled = true;
    resendBtn.style.opacity = '0.5';
    
    const timer = setInterval(() => {
        const minutes = Math.floor(timeLeft / 60);
        const seconds = timeLeft % 60;
        
        timerElement.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        
        if (timeLeft <= 0) {
            clearInterval(timer);
            resendBtn.disabled = false;
            resendBtn.style.opacity = '1';
            timerElement.textContent = '00:00';
        }
        
        timeLeft--;
    }, 1000);
}

// Resend OTP
function resendOTP() {
    const mobile = document.getElementById('mobileNumber').value;
    showNotification(`New OTP sent to ${mobile}`, 'success');
    startOTPTimer();
}

// Login function
function login() {
    const otp = document.getElementById('otpInput').value;
    
    if (!otp || otp.length !== 6) {
        showNotification('Please enter a valid 6-digit OTP', 'error');
        return;
    }
    
    // Simulate login process
    showNotification('Login successful!', 'success');
    
    // Switch to dashboard after delay
    setTimeout(() => {
        document.getElementById('loginScreen').classList.remove('active');
        document.getElementById('patientDashboard').classList.add('active');
        
        // Load dashboard data
        loadDashboardData();
    }, 1000);
}

// Demo login
function demoLogin(role) {
    currentRole = role;
    
    // Auto-fill mobile number based on role
    const mobileNumbers = {
        patient: '+919876543210',
        doctor: '+919876543211',
        admin: '+919876543212'
    };
    
    document.getElementById('mobileNumber').value = mobileNumbers[role];
    
    // Simulate OTP sending
    sendOTP();
    
    // Auto-fill OTP
    setTimeout(() => {
        document.getElementById('otpInput').value = '123456';
        
        // Auto-login after 1 second
        setTimeout(() => {
            login();
            
            // Update user info based on role
            const userInfo = {
                patient: { name: 'Arun Kumar', role: 'Patient' },
                doctor: { name: 'Dr. Priya Sharma', role: 'Doctor' },
                admin: { name: 'Hospital Admin', role: 'Admin' }
            };
            
            const user = userInfo[role];
            document.querySelector('.user-name').textContent = user.name;
            document.querySelector('.user-role').textContent = user.role;
            
        }, 500);
    }, 500);
}

// Logout function
function logout() {
    if (confirm('Are you sure you want to logout?')) {
        document.getElementById('patientDashboard').classList.remove('active');
        document.getElementById('loginScreen').classList.add('active');
        
        // Reset form
        document.getElementById('mobileNumber').value = '';
        document.getElementById('otpInput').value = '';
        document.querySelector('.otp-container').classList.add('hidden');
        
        showNotification('Logged out successfully', 'success');
    }
}

// Navigate to different pages
function navigateToPage(page) {
    currentPage = page;
    
    // Update active navigation link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.dataset.page === page) {
            link.classList.add('active');
        }
    });
    
    // Show selected page
    document.querySelectorAll('.dashboard-page').forEach(pageEl => {
        pageEl.classList.remove('active');
    });
    document.getElementById(`${page}Page`).classList.add('active');
    
    // Load page-specific data
    switch(page) {
        case 'appointments':
            loadAppointments('upcoming');
            break;
        case 'records':
            loadHealthRecords();
            break;
        case 'hospitals':
            loadHospitals();
            break;
    }
}

// Load dashboard data
function loadDashboardData() {
    // Update patient info
    const patient = sampleData.patient;
    document.querySelector('.user-name').textContent = patient.name;
    
    // Load upcoming appointments
    loadAppointments('upcoming');
    
    // Load recent records
    loadHealthRecords();
    
    // Initialize health chart
    initHealthChart();
}

// Initialize health chart
function initHealthChart() {
    const ctx = document.getElementById('healthChart').getContext('2d');
    
    if (healthChart) {
        healthChart.destroy();
    }
    
    healthChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'],
            datasets: [{
                label: 'Health Score',
                data: [78, 82, 80, 85, 83, 86, 84, 87, 85, 87],
                borderColor: '#4a6de5',
                backgroundColor: 'rgba(74, 109, 229, 0.1)',
                borderWidth: 3,
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: false,
                    min: 70,
                    max: 100,
                    grid: {
                        color: 'rgba(0, 0, 0, 0.05)'
                    }
                },
                x: {
                    grid: {
                        color: 'rgba(0, 0, 0, 0.05)'
                    }
                }
            }
        }
    });
}

// Load appointments based on filter
function loadAppointments(filter) {
    const container = document.querySelector('.appointments-grid');
    let appointments = [...sampleData.appointments];
    
    // Filter appointments
    if (filter === 'upcoming') {
        appointments = appointments.filter(apt => apt.status !== 'completed');
    } else if (filter === 'past') {
        appointments = appointments.filter(apt => apt.status === 'completed');
    } else if (filter === 'cancelled') {
        appointments = appointments.filter(apt => apt.status === 'cancelled');
    }
    
    // Clear container
    container.innerHTML = '';
    
    // Add appointments
    appointments.forEach(appointment => {
        const statusClass = appointment.status === 'confirmed' ? 'confirmed' : 
                           appointment.status === 'pending' ? 'pending' : 'completed';
        
        const appointmentCard = `
            <div class="appointment-item">
                <div class="appointment-icon">
                    <i class="fas fa-user-md"></i>
                </div>
                <div class="appointment-details">
                    <h4>${appointment.doctorName}</h4>
                    <p>${appointment.specialization} • ${appointment.hospital}</p>
                    <div class="appointment-meta">
                        <span><i class="far fa-calendar"></i> ${formatDate(appointment.date)} • ${appointment.time}</span>
                        <span class="status ${statusClass}">${appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1)}</span>
                    </div>
                    <p class="appointment-reason">${appointment.reason}</p>
                </div>
                <div class="appointment-actions">
                    <button class="btn-view" onclick="viewAppointment('${appointment.id}')">View</button>
                    ${appointment.status === 'pending' ? 
                        `<button class="btn-cancel" onclick="cancelAppointment('${appointment.id}')">Cancel</button>` : ''}
                </div>
            </div>
        `;
        
        container.innerHTML += appointmentCard;
    });
    
    // If no appointments
    if (appointments.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-calendar-times"></i>
                <h3>No ${filter} appointments</h3>
                <p>You don't have any ${filter} appointments</p>
                ${filter === 'upcoming' ? '<button class="btn-primary" onclick="openBookingModal()">Book Now</button>' : ''}
            </div>
        `;
    }
}

// Load health records
function loadHealthRecords() {
    const container = document.querySelector('.records-list');
    const records = sampleData.healthRecords;
    
    // Clear container
    container.innerHTML = '';
    
    // Add records
    records.forEach(record => {
        const icon = record.type === 'prescription' ? 'fas fa-prescription' :
                    record.type === 'lab' ? 'fas fa-vial' :
                    'fas fa-file-image';
        
        const recordCard = `
            <div class="record-item">
                <i class="${icon}"></i>
                <div>
                    <h4>${record.title}</h4>
                    <p>${formatDate(record.date)} • ${record.doctor}</p>
                    <small>${record.description} • ${record.fileSize}</small>
                </div>
                <div class="record-actions">
                    <button class="icon-btn" onclick="viewRecord('${record.id}')">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="icon-btn" onclick="downloadRecord('${record.id}')">
                        <i class="fas fa-download"></i>
                    </button>
                    <button class="icon-btn" onclick="shareRecord('${record.id}')">
                        <i class="fas fa-share-alt"></i>
                    </button>
                </div>
            </div>
        `;
        
        container.innerHTML += recordCard;
    });
}

// Load hospitals
function loadHospitals() {
    const container = document.querySelector('.hospitals-grid');
    const hospitals = sampleData.hospitals;
    
    // Clear container
    container.innerHTML = '';
    
    // Add hospitals
    hospitals.forEach(hospital => {
        const features = hospital.features.map(feature => 
            `<span class="feature-tag">${feature}</span>`
        ).join('');
        
        const doctors = hospital.doctors.map(doctor => `
            <div class="doctor-item">
                <i class="fas fa-user-md"></i>
                <div>
                    <strong>${doctor.name}</strong>
                    <p>${doctor.specialization} • ${doctor.experience} years</p>
                    <div class="availability">
                        <i class="far fa-clock"></i>
                        <span>Available: ${doctor.availability}</span>
                    </div>
                </div>
                <button class="btn-view" onclick="bookWithDoctor('${doctor.id}')">Book</button>
            </div>
        `).join('');
        
        const hospitalCard = `
            <div class="hospital-card card-3d">
                <div class="hospital-header">
                    <h3>${hospital.name}</h3>
                    <div class="hospital-rating">
                        <i class="fas fa-star"></i>
                        <span>${hospital.rating}</span>
                        <span class="distance">${hospital.distance} away</span>
                    </div>
                </div>
                <p><i class="fas fa-map-marker-alt"></i> ${hospital.city}</p>
                
                <div class="hospital-departments">
                    <h4>Departments:</h4>
                    <p>${hospital.departments.join(', ')}</p>
                </div>
                
                <div class="hospital-features">
                    ${features}
                </div>
                
                <div class="doctors-list">
                    <h4>Available Doctors:</h4>
                    ${doctors}
                </div>
                
                <button class="btn-primary" style="margin-top: 20px; width: 100%;" 
                        onclick="viewHospital('${hospital.id}')">
                    View Hospital Details
                </button>
            </div>
        `;
        
        container.innerHTML += hospitalCard;
    });
}

// Open booking modal
function openBookingModal() {
    document.getElementById('bookingModal').classList.add('active');
}

// Close modal
function closeModal() {
    document.getElementById('bookingModal').classList.remove('active');
}

// Book appointment
function bookAppointment() {
    const hospital = document.getElementById('hospitalSelect').value;
    const doctor = document.getElementById('doctorSelect').value;
    const date = document.getElementById('appointmentDate').value;
    const reason = document.getElementById('visitReason').value;
    const selectedTime = document.querySelector('.time-slot.selected');
    
    if (!hospital || !doctor || !date || !reason || !selectedTime) {
        showNotification('Please fill all required fields', 'error');
        return;
    }
    
    const time = selectedTime.textContent;
    
    // Simulate booking
    showNotification('Appointment booked successfully!', 'success');
    
    // Create new appointment object
    const newAppointment = {
        id: 'APT' + Math.random().toString(36).substr(2, 9).toUpperCase(),
        patientId: sampleData.patient.patientId,
        doctorName: doctor.split(' - ')[0],
        specialization: doctor.split(' - ')[1],
        hospital: hospital,
        date: date,
        time: time,
        status: 'pending',
        reason: reason
    };
    
    // Add to sample data
    sampleData.appointments.push(newAppointment);
    
    // Close modal
    closeModal();
    
    // Reload appointments
    if (currentPage === 'appointments') {
        loadAppointments('upcoming');
    }
    
    // Show confirmation
    setTimeout(() => {
        showNotification(`Appointment confirmed with ${newAppointment.doctorName} on ${formatDate(date)} at ${time}`, 'success');
    }, 500);
}

// Upload record
function uploadRecord() {
    // Create file input element
    const fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.accept = '.pdf,.jpg,.jpeg,.png,.doc,.docx';
    
    fileInput.onchange = (e) => {
        const file = e.target.files[0];
        if (file) {
            if (file.size > 10 * 1024 * 1024) { // 10MB limit
                showNotification('File size should be less than 10MB', 'error');
                return;
            }
            
            // Simulate upload
            showNotification('Uploading file...', 'info');
            
            setTimeout(() => {
                // Create new record
                const newRecord = {
                    id: 'REC' + Math.random().toString(36).substr(2, 9).toUpperCase(),
                    type: getFileType(file.name),
                    title: file.name.split('.')[0],
                    date: new Date().toISOString().split('T')[0],
                    doctor: 'Self-uploaded',
                    fileSize: formatFileSize(file.size),
                    description: 'Uploaded by patient'
                };
                
                // Add to sample data
                sampleData.healthRecords.unshift(newRecord);
                
                // Reload records
                if (currentPage === 'records') {
                    loadHealthRecords();
                }
                
                showNotification('File uploaded successfully!', 'success');
            }, 1500);
        }
    };
    
    fileInput.click();
}

// View appointment
function viewAppointment(appointmentId) {
    const appointment = sampleData.appointments.find(apt => apt.id === appointmentId);
    if (appointment) {
        alert(`
            Appointment Details:
            --------------------
            Doctor: ${appointment.doctorName}
            Specialization: ${appointment.specialization}
            Hospital: ${appointment.hospital}
            Date: ${formatDate(appointment.date)}
            Time: ${appointment.time}
            Status: ${appointment.status}
            Reason: ${appointment.reason}
            
            Actions:
            1. Reschedule
            2. Cancel Appointment
            3. View Doctor Profile
        `);
    }
}

// Cancel appointment
function cancelAppointment(appointmentId) {
    if (confirm('Are you sure you want to cancel this appointment?')) {
        const appointmentIndex = sampleData.appointments.findIndex(apt => apt.id === appointmentId);
        if (appointmentIndex !== -1) {
            sampleData.appointments[appointmentIndex].status = 'cancelled';
            loadAppointments('upcoming');
            showNotification('Appointment cancelled successfully', 'success');
        }
    }
}

// View record
function viewRecord(recordId) {
    const record = sampleData.healthRecords.find(rec => rec.id === recordId);
    if (record) {
        alert(`
            Medical Record:
            ---------------
            Title: ${record.title}
            Type: ${record.type.charAt(0).toUpperCase() + record.type.slice(1)}
            Date: ${formatDate(record.date)}
            Doctor: ${record.doctor}
            Size: ${record.fileSize}
            Description: ${record.description}
            
            Options:
            1. Download
            2. Share with Doctor
            3. Print
        `);
    }
}

// Download record
function downloadRecord(recordId) {
    showNotification('Downloading record...', 'info');
    setTimeout(() => {
        showNotification('Record downloaded successfully!', 'success');
    }, 1000);
}

// Share record
function shareRecord(recordId) {
    const doctors = ['Dr. Priya Sharma', 'Dr. Rajesh Kumar', 'Dr. Meena Patel'];
    const doctorSelect = doctors.map(doctor => `<option value="${doctor}">${doctor}</option>`).join('');
    
    const shareModal = `
        <div class="modal active" id="shareModal">
            <div class="modal-content">
                <div class="modal-header">
                    <h2>Share Medical Record</h2>
                    <button class="modal-close"><i class="fas fa-times"></i></button>
                </div>
                <div class="modal-body">
                    <div class="form-group">
                        <label>Select Doctor to Share With:</label>
                        <select id="shareDoctorSelect">
                            ${doctorSelect}
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Access Duration:</label>
                        <select id="accessDuration">
                            <option value="24">24 hours</option>
                            <option value="72">3 days</option>
                            <option value="168">1 week</option>
                            <option value="permanent">Permanent</option>
                        </select>
                    </div>
                    <button class="btn-primary" onclick="confirmShare('${recordId}')">Share Record</button>
                </div>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', shareModal);
}

function confirmShare(recordId) {
    const doctor = document.getElementById('shareDoctorSelect').value;
    const duration = document.getElementById('accessDuration').value;
    
    // Remove modal
    document.getElementById('shareModal').remove();
    
    showNotification(`Record shared with ${doctor} for ${duration === 'permanent' ? 'permanent access' : duration + ' hours'}`, 'success');
}

// Book with specific doctor
function bookWithDoctor(doctorId) {
    openBookingModal();
    
    // Find doctor details
    let doctorName = '';
    sampleData.hospitals.forEach(hospital => {
        const doctor = hospital.doctors.find(doc => doc.id === doctorId);
        if (doctor) {
            doctorName = `${doctor.name} - ${doctor.specialization}`;
        }
    });
    
    // Auto-select doctor if found
    if (doctorName) {
        setTimeout(() => {
            document.getElementById('doctorSelect').value = doctorName;
        }, 100);
    }
}

// View hospital details
function viewHospital(hospitalId) {
    const hospital = sampleData.hospitals.find(hosp => hosp.id === hospitalId);
    if (hospital) {
        alert(`
            Hospital Details:
            -----------------
            Name: ${hospital.name}
            Location: ${hospital.city}
            Rating: ${hospital.rating}/5
            Distance: ${hospital.distance}
            
            Departments:
            ${hospital.departments.join(', ')}
            
            Features:
            ${hospital.features.join(', ')}
            
            Available Doctors:
            ${hospital.doctors.map(doc => `• ${doc.name} (${doc.specialization})`).join('\n')}
            
            Contact: 0422-XXXXXXX
            Emergency: 1066
        `);
    }
}

// Change language
function changeLanguage() {
    const lang = document.getElementById('languageSelect').value;
    const translations = {
        en: {
            welcome: 'Welcome Back',
            login: 'Sign in to access your health portal',
            patient: 'Patient',
            doctor: 'Doctor',
            admin: 'Hospital Admin'
        },
        ta: {
            welcome: 'மீண்டும் வருக',
            login: 'உங்கள் ஆரோக்கிய போர்ட்டலை அணுக உள்நுழைக',
            patient: 'நோயாளி',
            doctor: 'மருத்துவர்',
            admin: 'மருத்துவமனை நிர்வாகி'
        },
        hi: {
            welcome: 'वापसी पर स्वागत है',
            login: 'अपने स्वास्थ्य पोर्टल तक पहुंचने के लिए साइन इन करें',
            patient: 'रोगी',
            doctor: 'डॉक्टर',
            admin: 'हॉस्पिटल एडमिन'
        }
    };
    
    const t = translations[lang];
    
    // Update login screen text
    document.querySelector('.login-card h2').textContent = t.welcome;
    document.querySelector('.login-subtitle').textContent = t.login;
    document.querySelector('[data-role="patient"] span').textContent = t.patient;
    document.querySelector('[data-role="doctor"] span').textContent = t.doctor;
    document.querySelector('[data-role="admin"] span').textContent = t.admin;
    
    showNotification(`Language changed to ${lang === 'en' ? 'English' : lang === 'ta' ? 'Tamil' : 'Hindi'}`, 'info');
}

// Send chatbot message
function sendChatMessage() {
    const input = document.querySelector('.chatbot-input input');
    const message = input.value.trim();
    
    if (!message) return;
    
    // Add user message
    addChatMessage(message, 'user');
    
    // Clear input
    input.value = '';
    
    // Simulate AI response
    setTimeout(() => {
        const responses = [
            "I can help you with that. Based on your symptoms, I recommend consulting a general physician.",
            "For appointment booking, you can use the 'Book Appointment' button on your dashboard.",
            "To upload medical records, go to the Health Records page and click 'Upload New Record'.",
            "I'm an AI assistant and cannot provide medical advice. Please consult a doctor for medical concerns.",
            "You can search for hospitals and specialists in your area using the Hospitals page."
        ];
        
        const randomResponse = responses[Math.floor(Math.random() * responses.length)];
        addChatMessage(randomResponse, 'ai');
    }, 1000);
}

// Add chat message
function addChatMessage(text, sender) {
    const messagesContainer = document.querySelector('.chatbot-messages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}`;
    messageDiv.innerHTML = `<p>${text}</p>`;
    messagesContainer.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// Voice input
function voiceInput() {
    showNotification('Voice input activated. Speak now...', 'info');
    
    // Simulate voice recognition
    setTimeout(() => {
        const commands = [
            "Book an appointment with a cardiologist",
            "Show my upcoming appointments",
            "Upload my latest medical report",
            "Find hospitals near me",
            "What is my health score?"
        ];
        
        const randomCommand = commands[Math.floor(Math.random() * commands.length)];
        document.querySelector('.chatbot-input input').value = randomCommand;
        showNotification(`Recognized: "${randomCommand}"`, 'success');
    }, 2000);
}

// Show notification
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notif => notif.remove());
    
    // Create notification
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
        <span>${message}</span>
    `;
    
    document.body.appendChild(notification);
    
    // Show notification
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Utility functions
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
        weekday: 'short', 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric' 
    });
}

function formatFileSize(bytes) {
    if (bytes < 1024) return bytes + ' bytes';
    else if (bytes < 1048576) return (bytes / 1024).toFixed(1) + ' KB';
    else return (bytes / 1048576).toFixed(1) + ' MB';
}

function getFileType(filename) {
    const ext = filename.split('.').pop().toLowerCase();
    if (['jpg', 'jpeg', 'png', 'gif'].includes(ext)) return 'scan';
    if (ext === 'pdf') return 'lab';
    return 'prescription';
}

// Add notification styles
const notificationStyles = `
    .notification {
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        background: white;
        border-radius: 10px;
        box-shadow: var(--shadow-3);
        display: flex;
        align-items: center;
        gap: 10px;
        transform: translateX(150%);
        transition: transform 0.3s ease;
        z-index: 10000;
        max-width: 350px;
    }
    
    .notification.show {
        transform: translateX(0);
    }
    
    .notification.success {
        border-left: 4px solid var(--success-color);
    }
    
    .notification.error {
        border-left: 4px solid var(--danger-color);
    }
    
    .notification.info {
        border-left: 4px solid var(--primary-color);
    }
    
    .notification.success i {
        color: var(--success-color);
    }
    
    .notification.error i {
        color: var(--danger-color);
    }
    
    .notification.info i {
        color: var(--primary-color);
    }
    
    .empty-state {
        text-align: center;
        padding: 40px 20px;
        grid-column: 1 / -1;
    }
    
    .empty-state i {
        font-size: 48px;
        color: var(--gray-color);
        margin-bottom: 20px;
    }
    
    .empty-state h3 {
        margin-bottom: 10px;
        color: var(--dark-color);
    }
    
    .empty-state p {
        color: var(--gray-color);
        margin-bottom: 20px;
    }
    
    .btn-cancel {
        padding: 8px 20px;
        background: #f8f9fa;
        color: var(--danger-color);
        border: 2px solid var(--danger-color);
        border-radius: 5px;
        cursor: pointer;
        transition: all 0.3s ease;
    }
    
    .btn-cancel:hover {
        background: var(--danger-color);
        color: white;
    }
`;

// Add styles to document
const styleSheet = document.createElement('style');
styleSheet.textContent = notificationStyles;
document.head.appendChild(styleSheet);

// Attach bookAppointment function to form submit
document.getElementById('bookingForm').addEventListener('submit', function(e) {
    e.preventDefault();
    bookAppointment();
});

// Initialize with sample data
console.log('Decentralized Patient Portal loaded with sample data');
console.log('Sample Data:', sampleData);