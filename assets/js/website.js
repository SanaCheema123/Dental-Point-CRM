const leadForm = document.getElementById('leadForm');

if (leadForm) {
  leadForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const leads = DP.get('leads');
    const appointments = DP.get('appointments');
    const patients = DP.get('patients');

    const name = document.getElementById('fullName').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const email = document.getElementById('email').value.trim();
    const interest = document.getElementById('service').value;
    const date = document.getElementById('date').value || new Date().toISOString().slice(0, 10);
    const selectedPackage = document.getElementById('package').value;
    const notes = document.getElementById('notes').value.trim();

    const lead = {
      id: Date.now(),
      name,
      phone,
      email,
      interest,
      status: 'New Inquiry',
      package: selectedPackage,
      source: 'Website',
      notes
    };

    const patient = {
      id: Date.now() + 1,
      name,
      phone,
      lastVisit: '-',
      nextVisit: date,
      treatment: interest,
      balance: 0
    };

    const appointment = {
      id: Date.now() + 2,
      patient: name,
      date,
      time: 'Pending Confirmation',
      type: interest,
      status: 'Pending',
      dentist: 'Assign Later'
    };

    leads.unshift(lead);
    patients.unshift(patient);
    appointments.unshift(appointment);

    DP.set('leads', leads);
    DP.set('patients', patients);
    DP.set('appointments', appointments);

    leadForm.reset();
    document.getElementById('formMessage').textContent = 'Appointment request saved and added to the CRM dashboard.';
  });
}
