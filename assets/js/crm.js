(function initCRM() {
  const currentUser = JSON.parse(localStorage.getItem('dp_currentUser') || 'null');
  const activeUserName = document.getElementById('activeUserName');
  if (activeUserName && currentUser) activeUserName.textContent = `${currentUser.name} (${currentUser.role})`;

  const tabs = document.querySelectorAll('.nav-tab');
  const sections = document.querySelectorAll('.dash-section');

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((item) => item.classList.remove('active'));
      sections.forEach((section) => section.classList.remove('active'));
      tab.classList.add('active');
      document.getElementById(tab.dataset.target).classList.add('active');
    });
  });

  const leads = DP.get('leads');
  const patients = DP.get('patients');
  const appointments = DP.get('appointments');
  const invoices = DP.get('invoices');
  const deals = DP.get('deals');
  const packages = DP.get('packages');
  const staff = DP.get('staff');
  const settings = DP.get('settings');

  document.getElementById('metricPatients').textContent = patients.length;
  document.getElementById('metricLeads').textContent = leads.filter((lead) => lead.status !== 'Approved').length;
  const today = new Date().toISOString().slice(0, 10);
  document.getElementById('metricAppointments').textContent = appointments.filter((appointment) => appointment.date === today).length;
  const pendingDue = invoices.reduce((sum, invoice) => sum + Number(invoice.due || 0), 0);
  document.getElementById('metricPending').textContent = `PKR ${pendingDue.toLocaleString()}`;

  const pipelineStatuses = ['New Inquiry', 'Consultation Booked', 'Treatment Plan Sent', 'Approved'];
  const pipelineBoard = document.getElementById('pipelineBoard');
  pipelineStatuses.forEach((status) => {
    const column = document.createElement('div');
    column.className = 'pipeline-column';
    column.innerHTML = `<h3>${status}</h3>`;
    leads.filter((lead) => lead.status === status).forEach((lead) => {
      const item = document.createElement('div');
      item.className = 'pipeline-item';
      item.innerHTML = `<strong>${lead.name}</strong><span>${lead.interest}</span><br><small>${lead.package}</small>`;
      column.appendChild(item);
    });
    pipelineBoard.appendChild(column);
  });

  const leadsTable = document.getElementById('leadsTable');
  leads.forEach((lead) => {
    const row = document.createElement('tr');
    row.innerHTML = `<td>${lead.name}</td><td>${lead.phone}</td><td>${lead.interest}</td><td>${statusBadge(lead.status)}</td><td>${lead.package}</td><td>${lead.source}</td>`;
    leadsTable.appendChild(row);
  });

  const patientsTable = document.getElementById('patientsTable');
  patients.forEach((patient) => {
    const row = document.createElement('tr');
    row.innerHTML = `<td>${patient.name}</td><td>${patient.phone}</td><td>${patient.lastVisit}</td><td>${patient.nextVisit}</td><td>${patient.treatment}</td><td>PKR ${Number(patient.balance).toLocaleString()}</td>`;
    patientsTable.appendChild(row);
  });

  const appointmentsTable = document.getElementById('appointmentsTable');
  appointments.forEach((appointment) => {
    const row = document.createElement('tr');
    row.innerHTML = `<td>${appointment.patient}</td><td>${appointment.date}</td><td>${appointment.time}</td><td>${appointment.type}</td><td>${statusBadge(appointment.status)}</td><td>${appointment.dentist}</td>`;
    appointmentsTable.appendChild(row);
  });

  const billingTable = document.getElementById('billingTable');
  invoices.forEach((invoice) => {
    const row = document.createElement('tr');
    row.innerHTML = `<td>${invoice.id}</td><td>${invoice.patient}</td><td>PKR ${invoice.total.toLocaleString()}</td><td>PKR ${invoice.paid.toLocaleString()}</td><td>PKR ${invoice.due.toLocaleString()}</td><td>${statusBadge(invoice.status)}</td>`;
    billingTable.appendChild(row);
  });

  const paymentSummary = document.getElementById('paymentSummary');
  const totalBilled = invoices.reduce((sum, invoice) => sum + invoice.total, 0);
  const totalCollected = invoices.reduce((sum, invoice) => sum + invoice.paid, 0);
  const summaryItems = [
    { label: 'Total billed', value: `PKR ${totalBilled.toLocaleString()}` },
    { label: 'Collected', value: `PKR ${totalCollected.toLocaleString()}` },
    { label: 'Outstanding', value: `PKR ${(totalBilled - totalCollected).toLocaleString()}` }
  ];
  summaryItems.forEach((item) => {
    const box = document.createElement('div');
    box.className = 'summary-box';
    box.innerHTML = `<strong>${item.label}</strong><span>${item.value}</span>`;
    paymentSummary.appendChild(box);
  });

  const dealsList = document.getElementById('dealsList');
  deals.forEach((deal) => {
    const item = document.createElement('div');
    item.className = 'stack-card';
    item.innerHTML = `<strong>${deal.name}</strong><span>${deal.period}</span><p>${deal.summary}</p>`;
    dealsList.appendChild(item);
  });

  const packagesList = document.getElementById('packagesList');
  packages.forEach((pack) => {
    const item = document.createElement('div');
    item.className = 'stack-card';
    item.innerHTML = `<strong>${pack.name}</strong><span>${pack.price}</span><p>${pack.includes}</p>`;
    packagesList.appendChild(item);
  });

  const staffTable = document.getElementById('staffTable');
  staff.forEach((member) => {
    const row = document.createElement('tr');
    row.innerHTML = `<td>${member.name}</td><td>${member.role}</td><td>${member.shift}</td><td>${member.focus}</td><td>${statusBadge(member.status)}</td>`;
    staffTable.appendChild(row);
  });

  const settingsList = document.getElementById('settingsList');
  Object.entries(settings).forEach(([key, value]) => {
    const box = document.createElement('div');
    box.className = 'setting-box';
    box.innerHTML = `<strong>${prettyKey(key)}</strong><span>${value}</span>`;
    settingsList.appendChild(box);
  });
})();

function prettyKey(key) {
  return key.replace(/([A-Z])/g, ' $1').replace(/^./, (char) => char.toUpperCase());
}

function statusBadge(status) {
  const normalized = String(status || '').toLowerCase().replace(/\s+/g, '-');
  return `<span class="status-chip ${normalized}">${status}</span>`;
}
