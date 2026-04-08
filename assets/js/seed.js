(function seedDemoData() {
  const defaults = {
    users: [
      { email: 'admin@dentalpoint.pk', password: 'Admin123!', name: 'Clinic Admin', role: 'Admin' },
      { email: 'reception@dentalpoint.pk', password: 'Reception123!', name: 'Front Desk', role: 'Receptionist' }
    ],
    leads: [
      { id: 1, name: 'Areeba S', phone: '03011234567', email: 'areeba@example.com', interest: 'Teeth Whitening', status: 'New Inquiry', package: 'Premium Smile', source: 'Website', notes: 'Wants cosmetic consult.' },
      { id: 2, name: 'Usman R', phone: '03021234567', email: 'usman@example.com', interest: 'Braces / Aligners', status: 'Consultation Booked', package: 'Braces Package', source: 'WhatsApp', notes: 'Budget discussion needed.' },
      { id: 3, name: 'Hina M', phone: '03031234567', email: 'hina@example.com', interest: 'Emergency Care', status: 'Treatment Plan Sent', package: 'Need consultation', source: 'Call', notes: 'Pain in lower molar.' },
      { id: 4, name: 'Bilal K', phone: '03041234567', email: 'bilal@example.com', interest: 'Dental Implant', status: 'Approved', package: 'Need consultation', source: 'Referral', notes: 'Interested in implant timeline.' }
    ],
    patients: [
      { id: 101, name: 'Areeba S', phone: '03011234567', lastVisit: '2026-03-26', nextVisit: '2026-04-04', treatment: 'Whitening + Cleaning', balance: 2500 },
      { id: 102, name: 'Usman R', phone: '03021234567', lastVisit: '2026-03-20', nextVisit: '2026-04-09', treatment: 'Braces Consultation', balance: 5000 },
      { id: 103, name: 'Hina M', phone: '03031234567', lastVisit: '2026-03-30', nextVisit: '2026-04-02', treatment: 'RCT', balance: 2000 },
      { id: 104, name: 'Bilal K', phone: '03041234567', lastVisit: '2026-03-18', nextVisit: '2026-04-12', treatment: 'Implant Planning', balance: 15000 }
    ],
    appointments: [
      { id: 201, patient: 'Areeba S', date: '2026-04-02', time: '11:00 AM', type: 'Cleaning', status: 'Confirmed', dentist: 'Dr. Zahid' },
      { id: 202, patient: 'Usman R', date: '2026-04-03', time: '02:00 PM', type: 'Ortho Consult', status: 'Pending', dentist: 'Dr. Ayesha' },
      { id: 203, patient: 'Hina M', date: '2026-04-02', time: '04:00 PM', type: 'Emergency', status: 'Confirmed', dentist: 'Dr. Zahid' },
      { id: 204, patient: 'Bilal K', date: '2026-04-08', time: '01:30 PM', type: 'Implant Review', status: 'Booked', dentist: 'Dr. Muneeb' }
    ],
    invoices: [
      { id: 'INV-1001', patient: 'Areeba S', total: 16000, paid: 8000, due: 8000, status: 'Pending' },
      { id: 'INV-1002', patient: 'Usman R', total: 55000, paid: 15000, due: 40000, status: 'Pending' },
      { id: 'INV-1003', patient: 'Hina M', total: 10000, paid: 10000, due: 0, status: 'Paid' },
      { id: 'INV-1004', patient: 'Bilal K', total: 45000, paid: 10000, due: 35000, status: 'Overdue' }
    ],
    deals: [
      { name: 'Free First Consultation', period: 'Always On', summary: 'Entry-level lead magnet for new visitors.' },
      { name: 'Eid Smile Campaign', period: 'Seasonal', summary: 'Whitening + cleaning promotion.' },
      { name: 'Student Discount', period: 'Limited', summary: '25% off selected preventive care.' }
    ],
    packages: [
      { name: 'Basic Smile', price: 'PKR 5,500', includes: 'Checkup, scaling, X-ray, hygiene note' },
      { name: 'Premium Smile', price: 'PKR 16,000', includes: 'Cleaning, whitening, 3 follow-ups' },
      { name: 'Braces Package', price: 'PKR 55,000+', includes: 'Consultation, setup, adjustment flow' }
    ],
    staff: [
      { name: 'Dr. Zahid', role: 'Lead Dentist', shift: '10 AM - 6 PM', focus: 'General + Emergency', status: 'Available' },
      { name: 'Dr. Ayesha', role: 'Orthodontist', shift: '12 PM - 8 PM', focus: 'Braces + Aligners', status: 'Booked' },
      { name: 'Sana', role: 'Receptionist', shift: '10 AM - 7 PM', focus: 'Calls + Leads', status: 'Active' },
      { name: 'Ali', role: 'Assistant', shift: '11 AM - 8 PM', focus: 'Chairside Support', status: 'Active' }
    ],
    settings: {
      clinicName: 'Dental Point',
      branch: 'Bahawalpur, Punjab, Pakistan',
      phone: '0300 1234567',
      email: 'info@dentalpoint.pk',
      hours: 'Mon-Sat, 10 AM - 8 PM',
      emergency: 'Available by call'
    }
  };

  Object.keys(defaults).forEach((key) => {
    if (!localStorage.getItem(`dp_${key}`)) {
      localStorage.setItem(`dp_${key}`, JSON.stringify(defaults[key]));
    }
  });
})();

window.DP = {
  get(key) {
    return JSON.parse(localStorage.getItem(`dp_${key}`) || '[]');
  },
  set(key, value) {
    localStorage.setItem(`dp_${key}`, JSON.stringify(value));
  }
};
