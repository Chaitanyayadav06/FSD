// ============ Data Storage ============
let doctors = [
    { id: 1, name: 'Rajesh Kumar', speciality: 'Cardiology', email: 'rajesh@hospital.com', password: 'doctor1', phone: '9876543210', experience: 10, availability: 'Available' },
    { id: 2, name: 'Priya Singh', speciality: 'Neurology', email: 'priya@hospital.com', password: 'doctor2', phone: '9876543211', experience: 8, availability: 'Available' },
    { id: 3, name: 'Amit Patel', speciality: 'Dermatology', email: 'amit@hospital.com', password: 'doctor3', phone: '9876543212', experience: 6, availability: 'Available' },
    { id: 4, name: 'Neha Sharma', speciality: 'Pediatrics', email: 'neha@hospital.com', password: 'doctor4', phone: '9876543213', experience: 7, availability: 'Available' },
    { id: 5, name: 'Vikram Gupta', speciality: 'Orthopedics', email: 'vikram@hospital.com', password: 'doctor5', phone: '9876543214', experience: 12, availability: 'Available' }
];

let patients = [];
let appointments = [];
let currentUser = null;
let doctorIdCounter = doctors.length + 1;
let patientIdCounter = 1;
let appointmentIdCounter = 1;

// ============ Navigation Functions ============
function hideAllPages() {
    document.querySelectorAll('.page').forEach(page => page.style.display = 'none');
    document.getElementById('bookingModal').style.display = 'none';
}

function showPage(pageId) {
    hideAllPages();
    document.getElementById(pageId).style.display = 'block';
}

function showHome() {
    showPage('homePage');
    currentUser = null;
    document.getElementById('logoutBtn').style.display = 'none';
}

function showDoctorSignup() {
    showPage('doctorSignupPage');
}

function showDoctorLogin() {
    showPage('doctorLoginPage');
}

function showPatientSignup() {
    showPage('patientSignupPage');
}

function showPatientLogin() {
    showPage('patientLoginPage');
}

function logout() {
    currentUser = null;
    document.getElementById('logoutBtn').style.display = 'none';
    showHome();
}

// ============ Doctor Functions ============
function doctorSignup(event) {
    event.preventDefault();

    const name = document.getElementById('doctorName').value;
    const email = document.getElementById('doctorEmail').value;
    const phone = document.getElementById('doctorPhone').value;
    const speciality = document.getElementById('doctorSpeciality').value;
    const experience = parseInt(document.getElementById('doctorExperience').value);
    const password = document.getElementById('doctorSignupPassword').value;
    const confirmPassword = document.getElementById('doctorConfirmPassword').value;

    if (password !== confirmPassword) {
        alert('Passwords do not match!');
        return;
    }

    if (doctors.find(d => d.email === email)) {
        alert('Email already registered!');
        return;
    }

    const newDoctor = {
        id: doctorIdCounter++,
        name,
        email,
        phone,
        speciality,
        experience,
        password,
        availability: 'Available'
    };

    doctors.push(newDoctor);
    alert('Doctor registered successfully! Please login.');
    showDoctorLogin();
}

function doctorLogin(event) {
    event.preventDefault();

    const email = document.getElementById('doctorLoginEmail').value;
    const password = document.getElementById('doctorLoginPassword').value;

    const doctor = doctors.find(d => d.email === email && d.password === password);

    if (!doctor) {
        alert('Invalid email or password!');
        return;
    }

    currentUser = { ...doctor, userType: 'doctor' };
    document.getElementById('logoutBtn').style.display = 'block';

    // Show doctor dashboard
    showDoctorDashboard();
}

function showDoctorDashboard() {
    showPage('doctorDashboardPage');
    document.getElementById('doctorDashboardName').textContent = currentUser.name;
    document.getElementById('doctorDashboardSpeciality').textContent = currentUser.speciality;
    displayDoctorAppointments();
}

function displayDoctorAppointments() {
    const doctorAppts = appointments.filter(a => a.doctorId === currentUser.id);
    const list = document.getElementById('doctorAppointmentsList');

    if (doctorAppts.length === 0) {
        list.innerHTML = '<p>No appointments yet</p>';
        return;
    }

    list.innerHTML = doctorAppts.map(apt => {
        const patient = patients.find(p => p.id === apt.patientId);
        const statusClass = apt.status.toLowerCase();
        return `
            <div class="appointment-card">
                <h5>Patient: ${patient.name}</h5>
                <div class="appointment-detail">📧 Email: ${patient.email}</div>
                <div class="appointment-detail">📞 Phone: ${patient.phone}</div>
                <div class="appointment-detail">📅 Date: ${new Date(apt.date).toLocaleDateString()}</div>
                <div class="appointment-detail">⏰ Time: ${apt.timeSlot}</div>
                <div class="appointment-detail">💬 Reason: ${apt.reason}</div>
                <span class="status ${statusClass}">${apt.status}</span>
                <div class="appointment-actions">
                    <button class="btn btn-primary" onclick="updateAppointmentStatus(${apt.id}, 'Confirmed')" style="flex: 1; padding: 0.5rem; font-size: 0.9rem;">Confirm</button>
                    <button class="btn btn-secondary" onclick="updateAppointmentStatus(${apt.id}, 'Cancelled')" style="flex: 1; padding: 0.5rem; font-size: 0.9rem;">Cancel</button>
                </div>
            </div>
        `;
    }).join('');
}

function updateAppointmentStatus(appointmentId, newStatus) {
    const appointment = appointments.find(a => a.id === appointmentId);
    if (appointment) {
        appointment.status = newStatus;
        displayDoctorAppointments();
        alert(`Appointment ${newStatus.toLowerCase()} successfully!`);
    }
}

// ============ Patient Functions ============
function patientSignup(event) {
    event.preventDefault();

    const name = document.getElementById('patientName').value;
    const email = document.getElementById('patientEmail').value;
    const phone = document.getElementById('patientPhone').value;
    const age = parseInt(document.getElementById('patientAge').value);
    const gender = document.getElementById('patientGender').value;
    const password = document.getElementById('patientSignupPassword').value;
    const confirmPassword = document.getElementById('patientConfirmPassword').value;

    if (password !== confirmPassword) {
        alert('Passwords do not match!');
        return;
    }

    if (patients.find(p => p.email === email)) {
        alert('Email already registered!');
        return;
    }

    const newPatient = {
        id: patientIdCounter++,
        name,
        email,
        phone,
        age,
        gender,
        password
    };

    patients.push(newPatient);
    alert('Patient registered successfully! Please login.');
    showPatientLogin();
}

function patientLogin(event) {
    event.preventDefault();

    const email = document.getElementById('patientLoginEmail').value;
    const password = document.getElementById('patientLoginPassword').value;

    const patient = patients.find(p => p.email === email && p.password === password);

    if (!patient) {
        alert('Invalid email or password!');
        return;
    }

    currentUser = { ...patient, userType: 'patient' };
    document.getElementById('logoutBtn').style.display = 'block';

    // Show patient dashboard
    showPatientDashboard();
}

function showPatientDashboard() {
    showPage('patientDashboardPage');
    document.getElementById('patientDashboardName').textContent = currentUser.name;
    displayDoctors();
    displayPatientAppointments();

    // Set minimum date to today
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('appointmentDate').setAttribute('min', today);
}

function displayDoctors() {
    const specialityFilter = document.getElementById('specialityFilter').value;
    let filteredDoctors = doctors;

    if (specialityFilter) {
        filteredDoctors = doctors.filter(d => d.speciality === specialityFilter);
    }

    const list = document.getElementById('doctorsList');

    if (filteredDoctors.length === 0) {
        list.innerHTML = '<p>No doctors found</p>';
        return;
    }

    list.innerHTML = filteredDoctors.map(doctor => `
        <div class="doctor-card">
            <h4>Dr. ${doctor.name}</h4>
            <div class="specialty">${doctor.speciality}</div>
            <div class="details">
                <div>📞 Phone: ${doctor.phone}</div>
                <div>⭐ Experience: ${doctor.experience} years</div>
            </div>
            <span class="availability ${doctor.availability.toLowerCase()}">${doctor.availability}</span>
            <button class="btn btn-primary" onclick="openBookingModal(${doctor.id})">Book Appointment</button>
        </div>
    `).join('');
}

function filterDoctors() {
    displayDoctors();
}

function displayPatientAppointments() {
    const patientAppts = appointments.filter(a => a.patientId === currentUser.id);
    const list = document.getElementById('patientAppointmentsList');

    if (patientAppts.length === 0) {
        list.innerHTML = '<p>No appointments booked yet</p>';
        return;
    }

    list.innerHTML = patientAppts.map(apt => {
        const doctor = doctors.find(d => d.id === apt.doctorId);
        const statusClass = apt.status.toLowerCase();
        return `
            <div class="appointment-card">
                <h5>Dr. ${doctor.name}</h5>
                <div class="appointment-detail">🏥 Specialty: ${doctor.speciality}</div>
                <div class="appointment-detail">📅 Date: ${new Date(apt.date).toLocaleDateString()}</div>
                <div class="appointment-detail">⏰ Time: ${apt.timeSlot}</div>
                <div class="appointment-detail">💬 Reason: ${apt.reason}</div>
                <span class="status ${statusClass}">${apt.status}</span>
                <div class="appointment-actions">
                    <button class="btn btn-secondary" onclick="cancelAppointment(${apt.id})" style="flex: 1; padding: 0.5rem; font-size: 0.9rem;">Cancel</button>
                </div>
            </div>
        `;
    }).join('');
}

// ============ Booking Modal ============
function openBookingModal(doctorId) {
    const doctor = doctors.find(d => d.id === doctorId);
    document.getElementById('selectedDoctorId').value = doctorId;
    document.getElementById('doctorDetails').innerHTML = `
        <p><strong>Doctor:</strong> Dr. ${doctor.name}</p>
        <p><strong>Specialty:</strong> ${doctor.speciality}</p>
        <p><strong>Phone:</strong> ${doctor.phone}</p>
    `;
    document.getElementById('bookingModal').style.display = 'flex';
}

function closeBookingModal() {
    document.getElementById('bookingModal').style.display = 'none';
}

function bookAppointment(event) {
    event.preventDefault();

    const doctorId = parseInt(document.getElementById('selectedDoctorId').value);
    const date = document.getElementById('appointmentDate').value;
    const timeSlot = document.getElementById('timeSlot').value;
    const reason = document.getElementById('appointmentReason').value;

    // Check if slot is already booked
    const isSlotBooked = appointments.some(a => 
        a.doctorId === doctorId && 
        a.date === date && 
        a.timeSlot === timeSlot &&
        a.status !== 'Cancelled'
    );

    if (isSlotBooked) {
        alert('This time slot is already booked! Please choose another.');
        return;
    }

    const newAppointment = {
        id: appointmentIdCounter++,
        doctorId,
        patientId: currentUser.id,
        date,
        timeSlot,
        reason: reason || 'General Checkup',
        status: 'Pending'
    };

    appointments.push(newAppointment);
    alert('Appointment booked successfully!');
    closeBookingModal();
    displayPatientAppointments();
}

function cancelAppointment(appointmentId) {
    if (confirm('Are you sure you want to cancel this appointment?')) {
        const appointment = appointments.find(a => a.id === appointmentId);
        if (appointment) {
            appointment.status = 'Cancelled';
            displayPatientAppointments();
            alert('Appointment cancelled successfully!');
        }
    }
}

// ============ Initialize ============
window.addEventListener('DOMContentLoaded', function() {
    showHome();
});
