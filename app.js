const STORAGE_KEY = "qatarHrOps.v2";
const LEGACY_STORAGE_KEY = "qatarHrOps.v1";
const ALL_COMPANIES = "all-companies";

const defaultSettings = {
  companyName: "Doha Horizon Trading W.L.L.",
  establishmentId: "EST-782114",
  bankCode: "QNB",
  annualLeaveDays: 21,
  gratuityDaysPerYear: 21,
  warningDays: 90,
  currency: "QAR",
  defaultWorkingDays: 26
};

const demoEmployees = [
  {
    id: "emp-1001",
    name: "Aisha Al-Kuwari",
    arabicName: "",
    qid: "28663451234",
    nationality: "Qatari",
    department: "Finance",
    role: "Payroll Officer",
    contractType: "Unlimited",
    status: "Active",
    joinDate: "2021-03-14",
    basicSalary: 14500,
    allowances: 4200,
    bank: "QNB",
    iban: "QA58QNBA000000000012345678001",
    mobile: "+974 5500 1172",
    docs: {
      rp: "2027-04-12",
      passport: "2030-09-03",
      permit: "2027-04-12",
      health: "2026-08-15"
    }
  },
  {
    id: "emp-1002",
    name: "Rohit Menon",
    arabicName: "",
    qid: "29144091231",
    nationality: "Indian",
    department: "Operations",
    role: "Warehouse Supervisor",
    contractType: "Fixed-term",
    status: "Active",
    joinDate: "2022-08-01",
    basicSalary: 6200,
    allowances: 1800,
    bank: "CBQ",
    iban: "QA36CBQA000000000045001283004",
    mobile: "+974 6621 3490",
    docs: {
      rp: "2026-05-24",
      passport: "2028-11-21",
      permit: "2026-05-24",
      health: "2026-05-07"
    }
  },
  {
    id: "emp-1003",
    name: "Mariam Hassan",
    arabicName: "",
    qid: "29411237890",
    nationality: "Jordanian",
    department: "People",
    role: "Recruitment Lead",
    contractType: "Unlimited",
    status: "On Leave",
    joinDate: "2020-01-19",
    basicSalary: 11200,
    allowances: 2800,
    bank: "QIB",
    iban: "QA93QIBA000000000007700112344",
    mobile: "+974 3033 9021",
    docs: {
      rp: "2026-12-30",
      passport: "2029-02-11",
      permit: "2026-12-30",
      health: "2027-01-09"
    }
  },
  {
    id: "emp-1004",
    name: "Luis Pereira",
    arabicName: "",
    qid: "28977880221",
    nationality: "Portuguese",
    department: "Sales",
    role: "Account Executive",
    contractType: "Probation",
    status: "Probation",
    joinDate: "2026-02-10",
    basicSalary: 9000,
    allowances: 2500,
    bank: "Dukhan Bank",
    iban: "QA12BDQX000000000066002318777",
    mobile: "+974 7718 1249",
    docs: {
      rp: "2028-02-10",
      passport: "2027-06-18",
      permit: "2028-02-10",
      health: "2026-06-04"
    }
  },
  {
    id: "emp-1005",
    name: "Fatima Noor",
    arabicName: "",
    qid: "29099340119",
    nationality: "Pakistani",
    department: "Customer Care",
    role: "Team Lead",
    contractType: "Fixed-term",
    status: "Active",
    joinDate: "2019-10-06",
    basicSalary: 7200,
    allowances: 2100,
    bank: "QNB",
    iban: "QA47QNBA000000000054001786611",
    mobile: "+974 5599 0182",
    docs: {
      rp: "2026-07-17",
      passport: "2026-11-25",
      permit: "2026-07-17",
      health: "2026-07-02"
    }
  }
];

const demoLeaves = [
  {
    id: "leave-1",
    employeeId: "emp-1003",
    type: "Annual",
    start: "2026-04-15",
    end: "2026-04-24",
    reason: "Family travel",
    status: "Approved"
  },
  {
    id: "leave-2",
    employeeId: "emp-1002",
    type: "Emergency",
    start: "2026-04-27",
    end: "2026-04-28",
    reason: "Family matter",
    status: "Pending"
  },
  {
    id: "leave-3",
    employeeId: "emp-1005",
    type: "Sick",
    start: "2026-04-20",
    end: "2026-04-21",
    reason: "Medical certificate received",
    status: "Approved"
  }
];

const lusailEmployees = [
  {
    id: "lus-2001",
    name: "Hamad Al-Mansoori",
    arabicName: "",
    qid: "28521094567",
    nationality: "Qatari",
    department: "Administration",
    role: "Government Relations Manager",
    contractType: "Unlimited",
    status: "Active",
    joinDate: "2018-05-20",
    basicSalary: 16800,
    allowances: 5200,
    bank: "CBQ",
    iban: "QA21CBQA000000000020018765431",
    mobile: "+974 5551 8200",
    docs: {
      rp: "2028-05-20",
      passport: "2031-03-14",
      permit: "2028-05-20",
      health: "2027-02-11"
    }
  },
  {
    id: "lus-2002",
    name: "Noura Khaled",
    arabicName: "",
    qid: "29287654321",
    nationality: "Egyptian",
    department: "Facilities",
    role: "Soft Services Coordinator",
    contractType: "Fixed-term",
    status: "Active",
    joinDate: "2023-01-08",
    basicSalary: 7800,
    allowances: 2200,
    bank: "CBQ",
    iban: "QA64CBQA000000000020022246810",
    mobile: "+974 6654 2108",
    docs: {
      rp: "2026-06-18",
      passport: "2029-12-04",
      permit: "2026-06-18",
      health: "2026-05-29"
    }
  },
  {
    id: "lus-2003",
    name: "Jerson D'Souza",
    arabicName: "",
    qid: "28966550177",
    nationality: "Filipino",
    department: "Maintenance",
    role: "MEP Technician",
    contractType: "Unlimited",
    status: "Active",
    joinDate: "2020-09-12",
    basicSalary: 4300,
    allowances: 1400,
    bank: "QNB",
    iban: "QA88QNBA000000000020033357913",
    mobile: "+974 3308 7441",
    docs: {
      rp: "2026-09-22",
      passport: "2027-10-10",
      permit: "2026-09-22",
      health: "2026-08-19"
    }
  },
  {
    id: "lus-2004",
    name: "Samira Rahman",
    arabicName: "",
    qid: "29471005563",
    nationality: "Bangladeshi",
    department: "Cleaning",
    role: "Site Supervisor",
    contractType: "Fixed-term",
    status: "On Leave",
    joinDate: "2021-11-03",
    basicSalary: 3600,
    allowances: 1100,
    bank: "Dukhan Bank",
    iban: "QA30BDQX000000000020044468024",
    mobile: "+974 7712 5090",
    docs: {
      rp: "2026-04-30",
      passport: "2028-01-17",
      permit: "2026-04-30",
      health: "2026-04-27"
    }
  }
];

const lusailLeaves = [
  {
    id: "lus-leave-1",
    employeeId: "lus-2004",
    type: "Annual",
    start: "2026-04-18",
    end: "2026-04-25",
    reason: "Home travel",
    status: "Approved"
  },
  {
    id: "lus-leave-2",
    employeeId: "lus-2003",
    type: "Sick",
    start: "2026-04-23",
    end: "2026-04-24",
    reason: "Clinic appointment",
    status: "Pending"
  }
];

const defaultData = {
  activeCompanyId: "company-1",
  companies: [
    {
      id: "company-1",
      settings: structuredClone(defaultSettings),
      employees: structuredClone(demoEmployees),
      leaves: structuredClone(demoLeaves),
      payroll: []
    },
    {
      id: "company-2",
      settings: {
        ...structuredClone(defaultSettings),
        companyName: "Lusail Facilities Services W.L.L.",
        establishmentId: "EST-448210",
        bankCode: "CBQ"
      },
      employees: structuredClone(lusailEmployees),
      leaves: structuredClone(lusailLeaves),
      payroll: []
    }
  ]
};

let state = loadState();
let activeView = "dashboard";
let employeeFilter = "all";
let docFilter = "all";
let searchTerm = "";

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));

document.addEventListener("DOMContentLoaded", () => {
  bindEvents();
  setTodayLabel();
  setDefaultPayrollMonth();
  render();
});

function loadState() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) return normalizeState(JSON.parse(saved));

  const legacy = localStorage.getItem(LEGACY_STORAGE_KEY);
  if (legacy) {
    const legacyState = JSON.parse(legacy);
    return normalizeState({
      activeCompanyId: "company-1",
      companies: [
        {
          id: "company-1",
          settings: legacyState.settings || structuredClone(defaultSettings),
          employees: legacyState.employees || [],
          leaves: legacyState.leaves || [],
          payroll: legacyState.payroll || []
        },
        defaultData.companies[1]
      ]
    });
  }

  return structuredClone(defaultData);
}

function normalizeState(value) {
  const next = {
    activeCompanyId: value.activeCompanyId || value.companies?.[0]?.id || "company-1",
    companies: Array.isArray(value.companies) && value.companies.length ? value.companies : structuredClone(defaultData.companies)
  };
  next.companies = next.companies.map((company, index) => ({
    id: company.id || `company-${index + 1}`,
    settings: { ...structuredClone(defaultSettings), ...(company.settings || {}) },
    employees: Array.isArray(company.employees) ? company.employees : [],
    leaves: Array.isArray(company.leaves) ? company.leaves : [],
    payroll: Array.isArray(company.payroll) ? company.payroll : []
  }));
  const lusailCompany = next.companies.find((company) => company.id === "company-2");
  if (lusailCompany && !lusailCompany.employees.length) {
    lusailCompany.employees = structuredClone(lusailEmployees);
    lusailCompany.leaves = structuredClone(lusailLeaves);
  }
  if (next.activeCompanyId !== ALL_COMPANIES && !next.companies.some((company) => company.id === next.activeCompanyId)) {
    next.activeCompanyId = next.companies[0].id;
  }
  return next;
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function currentCompany() {
  return state.companies.find((company) => company.id === state.activeCompanyId) || state.companies[0];
}

function isAllCompaniesView() {
  return state.activeCompanyId === ALL_COMPANIES;
}

function settings() {
  return currentCompany().settings;
}

function employees() {
  if (isAllCompaniesView()) return allEmployees();
  return currentCompany().employees;
}

function leaves() {
  if (isAllCompaniesView()) return allLeaves();
  return currentCompany().leaves;
}

function payroll() {
  return currentCompany().payroll;
}

function allEmployees() {
  return state.companies.flatMap((company) => company.employees.map((employee) => ({
    ...employee,
    companyId: company.id,
    companyName: company.settings.companyName
  })));
}

function allLeaves() {
  return state.companies.flatMap((company) => company.leaves.map((leave) => ({
    ...leave,
    companyId: company.id,
    companyName: company.settings.companyName
  })));
}

function bindEvents() {
  $$(".nav-item").forEach((button) => {
    button.addEventListener("click", () => switchView(button.dataset.view));
  });
  $$("[data-view-jump]").forEach((button) => {
    button.addEventListener("click", () => switchView(button.dataset.viewJump));
  });
  $("#companySelect").addEventListener("change", (event) => {
    state.activeCompanyId = event.target.value;
    employeeFilter = "all";
    docFilter = "all";
    searchTerm = "";
    $("#globalSearch").value = "";
    $("#settlementResult").innerHTML = "";
    setDefaultPayrollMonth();
    saveState();
    render();
    toast(isAllCompaniesView() ? "Showing all companies" : `Switched to ${settings().companyName}`);
  });
  $("#addCompanyBtn").addEventListener("click", () => openCompanyDialog());
  $("#companyForm").addEventListener("submit", saveCompanyFromForm);
  $("#cancelCompanyBtn").addEventListener("click", closeCompanyDialog);
  $("#closeCompanyDialog").addEventListener("click", closeCompanyDialog);
  $("#quickAddBtn").addEventListener("click", () => openEmployeeDialog());
  $("#addEmployeeBtn").addEventListener("click", () => openEmployeeDialog());
  $("#globalSearch").addEventListener("input", (event) => {
    searchTerm = event.target.value.trim().toLowerCase();
    renderPeople();
  });
  $("#employeeFilters").addEventListener("click", (event) => {
    if (!event.target.matches("button")) return;
    employeeFilter = event.target.dataset.filter;
    setSegmentActive("#employeeFilters", employeeFilter);
    renderPeople();
  });
  $("#docFilters").addEventListener("click", (event) => {
    if (!event.target.matches("button")) return;
    docFilter = event.target.dataset.filter;
    setSegmentActive("#docFilters", docFilter);
    renderDocuments();
  });
  $("#employeeForm").addEventListener("submit", saveEmployeeFromForm);
  $("#cancelEmployeeBtn").addEventListener("click", closeEmployeeDialog);
  $("#closeEmployeeDialog").addEventListener("click", closeEmployeeDialog);
  $("#deleteEmployeeBtn").addEventListener("click", deleteCurrentEmployee);
  $("#newLeaveBtn").addEventListener("click", openLeaveDialog);
  $("#leaveForm").addEventListener("submit", saveLeaveFromForm);
  $("#cancelLeaveBtn").addEventListener("click", closeLeaveDialog);
  $("#closeLeaveDialog").addEventListener("click", closeLeaveDialog);
  $("#payrollForm").addEventListener("submit", generatePayroll);
  $("#exportWpsBtn").addEventListener("click", exportWps);
  $("#exportLeaveBtn").addEventListener("click", () => exportCsv(`${exportScopeSlug()}-leave-requests.csv`, getLeaveCsv()));
  $("#exportDocsBtn").addEventListener("click", () => exportCsv(`${exportScopeSlug()}-document-expiry.csv`, getDocumentCsv()));
  $("#settlementForm").addEventListener("submit", calculateSettlement);
  $("#settingsForm").addEventListener("submit", saveSettings);
  $("#exportBackupBtn").addEventListener("click", exportBackup);
  $("#importBackupBtn").addEventListener("click", () => $("#backupFile").click());
  $("#backupFile").addEventListener("change", importBackup);
}

function setTodayLabel() {
  const formatter = new Intl.DateTimeFormat("en-QA", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Qatar"
  });
  $("#todayLabel").textContent = formatter.format(new Date());
}

function setDefaultPayrollMonth() {
  const now = new Date();
  $("#payrollMonth").value = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
  $("#workingDaysInput").value = isAllCompaniesView() ? defaultSettings.defaultWorkingDays : settings().defaultWorkingDays;
  $("#settlementDate").value = toDateInput(new Date());
}

function render() {
  renderCompanies();
  renderDashboard();
  renderPeople();
  renderLeave();
  renderPayroll();
  renderDocuments();
  renderSettlementOptions();
  renderSettings();
}

function renderCompanies() {
  $("#companySelect").innerHTML = `
    <option value="${ALL_COMPANIES}" ${isAllCompaniesView() ? "selected" : ""}>All companies</option>
    ${state.companies.map((company) => `
      <option value="${company.id}" ${company.id === state.activeCompanyId ? "selected" : ""}>${company.settings.companyName}</option>
    `).join("")}
  `;
}

function switchView(view) {
  activeView = view;
  $$(".view").forEach((section) => section.classList.remove("active"));
  $(`#${view}View`).classList.add("active");
  $$(".nav-item").forEach((button) => button.classList.toggle("active", button.dataset.view === view));
  $("#pageTitle").textContent = {
    dashboard: "Dashboard",
    people: "Employees",
    leave: "Leave",
    payroll: "Payroll",
    documents: "Documents",
    settlement: "Settlement",
    settings: "Settings"
  }[view];
}

function renderDashboard() {
  const activeEmployees = employees().filter((employee) => employee.status !== "Inactive");
  const pendingLeave = leaves().filter((leave) => leave.status === "Pending").length;
  const warningDays = isAllCompaniesView() ? defaultSettings.warningDays : settings().warningDays;
  const expiringDocs = getDocumentRows().filter((doc) => doc.days <= warningDays).length;
  const payrollTotal = activeEmployees.reduce((sum, employee) => sum + employee.basicSalary + employee.allowances, 0);
  const metrics = [
    ["Companies", state.companies.length, isAllCompaniesView() ? "consolidated view" : `${settings().companyName}`],
    ["Employees", activeEmployees.length, `${employees().length} total records`],
    ["Monthly payroll", formatMoney(payrollTotal), "basic plus allowances"],
    ["Expiring docs", expiringDocs, `within ${warningDays} days`]
  ];
  $("#metricGrid").innerHTML = metrics.map(([label, value, sub]) => `
    <article class="metric-card">
      <span>${label}</span>
      <strong>${value}</strong>
      <em>${sub}</em>
    </article>
  `).join("");

  const byDepartment = groupBy(activeEmployees, "department");
  const max = Math.max(...Object.values(byDepartment), 1);
  $("#departmentChart").innerHTML = Object.entries(byDepartment).length ? Object.entries(byDepartment).map(([department, count]) => `
    <div class="bar-row">
      <strong>${department}</strong>
      <div class="bar-track"><div class="bar-fill" style="width:${(count / max) * 100}%"></div></div>
      <span>${count}</span>
    </div>
  `).join("") : emptyText("No employees in this company yet.");

  const expiring = getDocumentRows()
    .filter((doc) => doc.days <= warningDays)
    .sort((a, b) => a.days - b.days)
    .slice(0, 5);
  $("#expiryList").innerHTML = expiring.length ? expiring.map((doc) => `
    <div class="list-item">
      <strong>${doc.employee.name} - ${doc.label}</strong>
      <span>${formatDate(doc.date)} - ${doc.daysLabel}</span>
    </div>
  `).join("") : emptyText("No document alerts.");

  const pending = leaves()
    .filter((leave) => leave.status === "Pending")
    .map((leave) => ({ ...leave, employee: findEmployee(leave.employeeId, leave.companyId) }))
    .filter((leave) => leave.employee);
  $("#leaveQueue").innerHTML = pending.length ? pending.map((leave) => `
    <div class="list-item">
      <strong>${leave.employee.name} - ${leave.type}</strong>
      <span>${formatDate(leave.start)} to ${formatDate(leave.end)} - ${leaveDays(leave)} days</span>
    </div>
  `).join("") : emptyText("No pending leave.");
}

function renderPeople() {
  const rows = filteredEmployees().map((employee) => {
    const rp = daysUntil(employee.docs.rp);
    const pay = employee.basicSalary + employee.allowances;
    return `
      <tr>
        <td>
          <div class="person-cell">
            <div class="avatar">${initials(employee.name)}</div>
            <div><strong>${employee.name}</strong><br><span>${employee.role}</span></div>
          </div>
        </td>
        <td>${employee.qid}</td>
        <td>${isAllCompaniesView() ? `<strong>${employee.companyName}</strong><br><span>${employee.department}</span>` : employee.department}</td>
        <td><span class="badge ${employee.status === "Active" ? "ok" : "warn"}">${employee.contractType}</span></td>
        <td>${formatMoney(pay)}</td>
        <td><span class="badge ${statusClass(rp)}">${formatDate(employee.docs.rp)}</span></td>
        <td><button class="ghost-btn small" data-edit-employee="${employee.id}" data-edit-company="${employee.companyId || state.activeCompanyId}">Edit</button></td>
      </tr>
    `;
  }).join("");
  $("#employeeRows").innerHTML = rows || `<tr><td colspan="7">${emptyText("No employees match this filter.")}</td></tr>`;
  $$("[data-edit-employee]").forEach((button) => {
    button.addEventListener("click", () => openEmployeeDialog(button.dataset.editEmployee, button.dataset.editCompany));
  });
}

function filteredEmployees() {
  return employees().filter((employee) => {
    const searchMatch = !searchTerm || [
      employee.name,
      employee.arabicName,
      employee.qid,
      employee.department,
      employee.role,
      employee.nationality
    ].join(" ").toLowerCase().includes(searchTerm);
    const filterMatch = employeeFilter === "all" ||
      (employeeFilter === "active" && employee.status === "Active") ||
      (employeeFilter === "probation" && (employee.status === "Probation" || employee.contractType === "Probation")) ||
      (employeeFilter === "expiring" && Object.values(employee.docs).some((date) => daysUntil(date) <= (isAllCompaniesView() ? defaultSettings.warningDays : settings().warningDays)));
    return searchMatch && filterMatch;
  });
}

function renderLeave() {
  const statuses = ["Pending", "Approved", "Rejected"];
  $("#leaveBoard").innerHTML = statuses.map((status) => {
    const statusLeaves = leaves().filter((leave) => leave.status === status);
    return `
      <section class="lane">
        <div class="lane-title"><span>${status}</span><span class="badge">${statusLeaves.length}</span></div>
        ${statusLeaves.map(renderLeaveCard).join("") || emptyText("No requests.")}
      </section>
    `;
  }).join("");
  $$("[data-leave-action]").forEach((button) => {
    button.addEventListener("click", () => updateLeaveStatus(button.dataset.leaveId, button.dataset.leaveAction));
  });
}

function renderLeaveCard(leave) {
  const employee = findEmployee(leave.employeeId, leave.companyId);
  if (!employee) return "";
  const actions = leave.status === "Pending" && !isAllCompaniesView() ? `
    <div class="card-actions">
      <button class="primary-btn small" data-leave-id="${leave.id}" data-leave-action="Approved">Approve</button>
      <button class="danger-btn small" data-leave-id="${leave.id}" data-leave-action="Rejected">Reject</button>
    </div>
  ` : "";
  return `
    <article class="leave-card">
      <div>
        <strong>${employee.name}</strong>
        <p>${isAllCompaniesView() ? `${leave.companyName} - ` : ""}${employee.department} - ${leave.type}</p>
      </div>
      <span>${formatDate(leave.start)} to ${formatDate(leave.end)} - ${leaveDays(leave)} days</span>
      <span>${leave.reason || "No reason entered"}</span>
      ${actions}
    </article>
  `;
}

function renderPayroll() {
  if (isAllCompaniesView()) {
    $("#payrollRows").innerHTML = `<tr><td colspan="6">${emptyText("Select a company to generate or export payroll.")}</td></tr>`;
    return;
  }
  const latest = getLatestPayroll();
  if (!latest.length) {
    $("#payrollRows").innerHTML = `<tr><td colspan="6">${emptyText("Generate payroll to see salary lines.")}</td></tr>`;
    return;
  }
  $("#payrollRows").innerHTML = latest.map((line) => {
    const employee = findEmployee(line.employeeId);
    return `
      <tr>
        <td>${employee ? employee.name : line.employeeId}</td>
        <td>${line.bank}</td>
        <td>${line.iban}</td>
        <td>${formatMoney(line.basic)}</td>
        <td>${formatMoney(line.allowances + line.additions)}</td>
        <td><strong>${formatMoney(line.net)}</strong></td>
      </tr>
    `;
  }).join("");
}

function renderDocuments() {
  const docs = getDocumentRows().filter((doc) => {
    if (docFilter === "critical") return doc.days <= 30;
    if (docFilter === "soon") return doc.days > 30 && doc.days <= 90;
    if (docFilter === "valid") return doc.days > 90;
    return true;
  });
  $("#documentGrid").innerHTML = docs.map((doc) => `
    <article class="document-card">
      <div class="person-cell">
        <div class="avatar">${initials(doc.employee.name)}</div>
        <div>
          <strong>${doc.employee.name}</strong>
          <p>${isAllCompaniesView() ? `${doc.companyName} - ` : ""}${doc.employee.qid}</p>
        </div>
      </div>
      <div class="doc-row">
        <span>${doc.label}</span>
        <strong>${formatDate(doc.date)}</strong>
      </div>
      <span class="badge ${statusClass(doc.days)}">${doc.daysLabel}</span>
    </article>
  `).join("") || emptyText("No documents in this filter.");
}

function renderSettlementOptions() {
  $("#settlementEmployee").innerHTML = isAllCompaniesView() ? "" : employees()
    .filter((employee) => employee.status !== "Inactive")
    .map((employee) => `<option value="${employee.id}">${employee.name}</option>`)
    .join("");
  if (!$("#settlementResult").innerHTML.trim()) {
    $("#settlementResult").innerHTML = isAllCompaniesView() ? `
      <h2>Final Settlement</h2>
      <p>Switch to a specific company to calculate a settlement because EOS settings can differ by entity.</p>
    ` : `
      <h2>Final Settlement</h2>
      <p>Select an employee and calculate a draft settlement. The estimate uses this company's configured EOS days per year and basic salary.</p>
    `;
  }
  $("#leaveEmployee").innerHTML = isAllCompaniesView() ? "" : employees()
    .filter((employee) => employee.status !== "Inactive")
    .map((employee) => `<option value="${employee.id}">${employee.name}</option>`)
    .join("");
}

function renderSettings() {
  if (isAllCompaniesView()) {
    $("#companyNameInput").value = "All companies";
    $("#establishmentInput").value = "";
    $("#bankCodeInput").value = "";
    $("#annualLeaveInput").value = defaultSettings.annualLeaveDays;
    $("#gratuityDaysInput").value = defaultSettings.gratuityDaysPerYear;
    $("#warningDaysInput").value = defaultSettings.warningDays;
    $("#currencyInput").value = defaultSettings.currency;
    $("#defaultWorkingDaysInput").value = defaultSettings.defaultWorkingDays;
    return;
  }
  $("#companyNameInput").value = settings().companyName;
  $("#establishmentInput").value = settings().establishmentId;
  $("#bankCodeInput").value = settings().bankCode;
  $("#annualLeaveInput").value = settings().annualLeaveDays;
  $("#gratuityDaysInput").value = settings().gratuityDaysPerYear;
  $("#warningDaysInput").value = settings().warningDays;
  $("#currencyInput").value = settings().currency;
  $("#defaultWorkingDaysInput").value = settings().defaultWorkingDays;
}

function openCompanyDialog() {
  $("#companyDialogTitle").textContent = "Add Company";
  $("#companyId").value = "";
  $("#companyDialogName").value = "";
  $("#companyDialogEstablishment").value = "";
  $("#companyDialogBank").value = settings().bankCode || "QNB";
  $("#companyDialogCurrency").value = settings().currency || "QAR";
  $("#companyDialog").showModal();
}

function closeCompanyDialog() {
  $("#companyDialog").close();
}

function saveCompanyFromForm(event) {
  event.preventDefault();
  const id = $("#companyId").value || `company-${Date.now()}`;
  const company = {
    id,
    settings: {
      ...structuredClone(defaultSettings),
      companyName: $("#companyDialogName").value.trim(),
      establishmentId: $("#companyDialogEstablishment").value.trim(),
      bankCode: $("#companyDialogBank").value.trim(),
      currency: $("#companyDialogCurrency").value.trim()
    },
    employees: [],
    leaves: [],
    payroll: []
  };
  state.companies.push(company);
  state.activeCompanyId = id;
  saveState();
  closeCompanyDialog();
  $("#settlementResult").innerHTML = "";
  setDefaultPayrollMonth();
  render();
  toast("Company added");
}

function openEmployeeDialog(id = "", companyId = state.activeCompanyId) {
  if (!id && isAllCompaniesView()) {
    toast("Select a company before adding employees");
    return;
  }
  if (id && isAllCompaniesView()) {
    state.activeCompanyId = companyId;
    render();
  }
  const employee = id ? findEmployee(id, companyId) : null;
  $("#employeeDialogTitle").textContent = employee ? "Edit Employee" : "Add Employee";
  $("#deleteEmployeeBtn").style.visibility = employee ? "visible" : "hidden";
  $("#employeeId").value = employee?.id || "";
  $("#employeeName").value = employee?.name || "";
  $("#employeeArabicName").value = employee?.arabicName || "";
  $("#employeeQid").value = employee?.qid || "";
  $("#employeeNationality").value = employee?.nationality || "";
  $("#employeeDepartment").value = employee?.department || "";
  $("#employeeRole").value = employee?.role || "";
  $("#employeeContract").value = employee?.contractType || "Unlimited";
  $("#employeeStatus").value = employee?.status || "Active";
  $("#employeeJoinDate").value = employee?.joinDate || toDateInput(new Date());
  $("#employeeBasic").value = employee?.basicSalary || 0;
  $("#employeeAllowance").value = employee?.allowances || 0;
  $("#employeeBank").value = employee?.bank || settings().bankCode;
  $("#employeeIban").value = employee?.iban || "";
  $("#employeeMobile").value = employee?.mobile || "+974 ";
  $("#employeeRpExpiry").value = employee?.docs.rp || "";
  $("#employeePassportExpiry").value = employee?.docs.passport || "";
  $("#employeePermitExpiry").value = employee?.docs.permit || "";
  $("#employeeHealthExpiry").value = employee?.docs.health || "";
  $("#employeeDialog").showModal();
}

function closeEmployeeDialog() {
  $("#employeeDialog").close();
}

function saveEmployeeFromForm(event) {
  event.preventDefault();
  const id = $("#employeeId").value || `emp-${Date.now()}`;
  const employee = {
    id,
    name: $("#employeeName").value.trim(),
    arabicName: $("#employeeArabicName").value.trim(),
    qid: $("#employeeQid").value.trim(),
    nationality: $("#employeeNationality").value.trim(),
    department: $("#employeeDepartment").value.trim(),
    role: $("#employeeRole").value.trim(),
    contractType: $("#employeeContract").value,
    status: $("#employeeStatus").value,
    joinDate: $("#employeeJoinDate").value,
    basicSalary: Number($("#employeeBasic").value),
    allowances: Number($("#employeeAllowance").value),
    bank: $("#employeeBank").value.trim(),
    iban: $("#employeeIban").value.trim(),
    mobile: $("#employeeMobile").value.trim(),
    docs: {
      rp: $("#employeeRpExpiry").value,
      passport: $("#employeePassportExpiry").value,
      permit: $("#employeePermitExpiry").value,
      health: $("#employeeHealthExpiry").value
    }
  };
  const existingIndex = employees().findIndex((item) => item.id === id);
  if (existingIndex >= 0) employees()[existingIndex] = employee;
  else employees().push(employee);
  saveState();
  closeEmployeeDialog();
  render();
  toast("Employee saved");
}

function deleteCurrentEmployee() {
  const id = $("#employeeId").value;
  if (!id) return;
  currentCompany().employees = employees().filter((employee) => employee.id !== id);
  currentCompany().leaves = leaves().filter((leave) => leave.employeeId !== id);
  currentCompany().payroll = payroll().filter((line) => line.employeeId !== id);
  saveState();
  closeEmployeeDialog();
  render();
  toast("Employee deleted");
}

function openLeaveDialog() {
  if (isAllCompaniesView()) {
    toast("Select a company before creating leave");
    return;
  }
  if (!employees().length) {
    toast("Add an employee first");
    return;
  }
  $("#leaveStart").value = toDateInput(new Date());
  $("#leaveEnd").value = toDateInput(new Date());
  $("#leaveReason").value = "";
  $("#leaveDialog").showModal();
}

function closeLeaveDialog() {
  $("#leaveDialog").close();
}

function saveLeaveFromForm(event) {
  event.preventDefault();
  const leave = {
    id: `leave-${Date.now()}`,
    employeeId: $("#leaveEmployee").value,
    type: $("#leaveType").value,
    start: $("#leaveStart").value,
    end: $("#leaveEnd").value,
    reason: $("#leaveReason").value.trim(),
    status: "Pending"
  };
  leaves().push(leave);
  saveState();
  closeLeaveDialog();
  render();
  toast("Leave request submitted");
}

function updateLeaveStatus(id, status) {
  const leave = leaves().find((item) => item.id === id);
  if (!leave) return;
  leave.status = status;
  saveState();
  render();
  toast(`Leave ${status.toLowerCase()}`);
}

function generatePayroll(event) {
  event.preventDefault();
  if (isAllCompaniesView()) {
    toast("Select a company before running payroll");
    return;
  }
  const month = $("#payrollMonth").value;
  const additions = Number($("#additionInput").value);
  const deductions = Number($("#deductionInput").value);
  currentCompany().payroll = payroll().filter((line) => line.month !== month);
  const lines = employees()
    .filter((employee) => employee.status !== "Inactive")
    .map((employee) => ({
      id: `pay-${month}-${employee.id}`,
      companyId: currentCompany().id,
      companyName: settings().companyName,
      month,
      employeeId: employee.id,
      qid: employee.qid,
      bank: employee.bank,
      iban: employee.iban,
      basic: employee.basicSalary,
      allowances: employee.allowances,
      additions,
      deductions,
      net: employee.basicSalary + employee.allowances + additions - deductions
    }));
  currentCompany().payroll.push(...lines);
  saveState();
  renderPayroll();
  renderDashboard();
  toast(`Payroll generated for ${month}`);
}

function exportWps() {
  if (isAllCompaniesView()) {
    toast("Select a company before exporting WPS");
    return;
  }
  const rows = getLatestPayroll();
  if (!rows.length) {
    toast("Generate payroll first");
    return;
  }
  const headers = ["Company", "Establishment ID", "Month", "Employee QID", "Employee Name", "Bank", "IBAN", "Basic Salary", "Allowances", "Additions", "Deductions", "Net Salary"];
  const csvRows = rows.map((line) => {
    const employee = findEmployee(line.employeeId);
    return [
      settings().companyName,
      settings().establishmentId,
      line.month,
      line.qid,
      employee?.name || "",
      line.bank,
      line.iban,
      line.basic,
      line.allowances,
      line.additions,
      line.deductions,
      line.net
    ];
  });
  exportCsv(`${fileSlug(settings().companyName)}-wps-${rows[0].month}.csv`, [headers, ...csvRows]);
}

function calculateSettlement(event) {
  event.preventDefault();
  if (isAllCompaniesView()) {
    toast("Select a company before calculating settlement");
    return;
  }
  const employee = findEmployee($("#settlementEmployee").value);
  if (!employee) return;
  const endDate = new Date($("#settlementDate").value);
  const startDate = new Date(employee.joinDate);
  const years = Math.max(0, (endDate - startDate) / (1000 * 60 * 60 * 24 * 365.25));
  const dailyBasic = employee.basicSalary / 30;
  const gratuity = dailyBasic * settings().gratuityDaysPerYear * years;
  const unpaidDeduction = Number($("#unpaidLeaveDays").value) * dailyBasic;
  const otherDeductions = Number($("#settlementDeductions").value);
  const net = Math.max(0, gratuity - unpaidDeduction - otherDeductions);
  $("#settlementResult").innerHTML = `
    <h2>${employee.name}</h2>
    <p>${employee.role} - joined ${formatDate(employee.joinDate)} - ${years.toFixed(2)} years of service</p>
    <div class="result-number">${formatMoney(net)}</div>
    <div class="result-grid">
      <div><span>EOS gratuity</span><strong>${formatMoney(gratuity)}</strong></div>
      <div><span>Unpaid leave</span><strong>${formatMoney(unpaidDeduction)}</strong></div>
      <div><span>Other deductions</span><strong>${formatMoney(otherDeductions)}</strong></div>
    </div>
    <p class="fine-print">Draft estimate only for ${settings().companyName}. Review contract terms, approved leave, notice, loans, benefits, and current Qatar labour requirements before issuing a final settlement.</p>
  `;
}

function saveSettings(event) {
  event.preventDefault();
  if (isAllCompaniesView()) {
    toast("Select a company before editing settings");
    return;
  }
  currentCompany().settings = {
    companyName: $("#companyNameInput").value.trim(),
    establishmentId: $("#establishmentInput").value.trim(),
    bankCode: $("#bankCodeInput").value.trim(),
    annualLeaveDays: Number($("#annualLeaveInput").value),
    gratuityDaysPerYear: Number($("#gratuityDaysInput").value),
    warningDays: Number($("#warningDaysInput").value),
    currency: $("#currencyInput").value.trim(),
    defaultWorkingDays: Number($("#defaultWorkingDaysInput").value)
  };
  $("#workingDaysInput").value = settings().defaultWorkingDays;
  saveState();
  render();
  toast("Company settings saved");
}

function exportBackup() {
  exportJson("qatar-hr-multicompany-backup.json", state);
}

function importBackup(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      state = normalizeState(JSON.parse(reader.result));
      saveState();
      $("#settlementResult").innerHTML = "";
      setDefaultPayrollMonth();
      render();
      toast("Backup imported");
    } catch {
      toast("Invalid backup file");
    }
  };
  reader.readAsText(file);
  event.target.value = "";
}

function getDocumentRows() {
  const labels = {
    rp: "Residence Permit",
    passport: "Passport",
    permit: "Work Permit",
    health: "Health Card"
  };
  return employees().flatMap((employee) => Object.entries(employee.docs).map(([key, date]) => {
    const days = daysUntil(date);
    return {
      employee,
      companyId: employee.companyId || state.activeCompanyId,
      companyName: employee.companyName || settings().companyName,
      key,
      label: labels[key],
      date,
      days,
      daysLabel: days < 0 ? `${Math.abs(days)} days overdue` : `${days} days left`
    };
  }));
}

function getLeaveCsv() {
  const headers = ["Company", "Employee", "QID", "Type", "Start", "End", "Days", "Status", "Reason"];
  const rows = leaves().map((leave) => {
    const employee = findEmployee(leave.employeeId, leave.companyId);
    return [
      leave.companyName || settings().companyName,
      employee?.name || "",
      employee?.qid || "",
      leave.type,
      leave.start,
      leave.end,
      leaveDays(leave),
      leave.status,
      leave.reason
    ];
  });
  return [headers, ...rows];
}

function getDocumentCsv() {
  const headers = ["Company", "Employee", "QID", "Document", "Expiry", "Days Remaining"];
  return [headers, ...getDocumentRows().map((doc) => [
    doc.companyName || settings().companyName,
    doc.employee.name,
    doc.employee.qid,
    doc.label,
    doc.date,
    doc.days
  ])];
}

function getLatestPayroll() {
  if (isAllCompaniesView()) return [];
  if (!payroll().length) return [];
  const month = payroll().map((line) => line.month).sort().at(-1);
  return payroll().filter((line) => line.month === month);
}

function findEmployee(id, companyId = state.activeCompanyId) {
  if (companyId && companyId !== ALL_COMPANIES) {
    const company = state.companies.find((item) => item.id === companyId);
    return company?.employees.find((employee) => employee.id === id);
  }
  return employees().find((employee) => employee.id === id);
}

function groupBy(items, key) {
  return items.reduce((acc, item) => {
    acc[item[key]] = (acc[item[key]] || 0) + 1;
    return acc;
  }, {});
}

function daysUntil(dateString) {
  const today = new Date();
  const start = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const target = new Date(dateString);
  return Math.ceil((target - start) / (1000 * 60 * 60 * 24));
}

function leaveDays(leave) {
  return Math.max(1, Math.ceil((new Date(leave.end) - new Date(leave.start)) / (1000 * 60 * 60 * 24)) + 1);
}

function statusClass(days) {
  if (days <= 30) return "danger";
  if (days <= 90) return "warn";
  return "ok";
}

function initials(name) {
  return name.split(" ").map((part) => part[0]).slice(0, 2).join("").toUpperCase();
}

function formatMoney(value) {
  return new Intl.NumberFormat("en-QA", {
    style: "currency",
    currency: isAllCompaniesView() ? defaultSettings.currency : settings().currency || "QAR",
    maximumFractionDigits: 0
  }).format(value);
}

function formatDate(dateString) {
  return new Intl.DateTimeFormat("en-QA", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  }).format(new Date(dateString));
}

function toDateInput(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function setSegmentActive(selector, value) {
  $$(`${selector} button`).forEach((button) => {
    button.classList.toggle("active", button.dataset.filter === value);
  });
}

function exportCsv(filename, rows) {
  const content = rows.map((row) => row.map(escapeCsv).join(",")).join("\n");
  download(filename, `data:text/csv;charset=utf-8,${encodeURIComponent(content)}`);
}

function exportJson(filename, data) {
  download(filename, `data:application/json;charset=utf-8,${encodeURIComponent(JSON.stringify(data, null, 2))}`);
}

function download(filename, href) {
  const link = document.createElement("a");
  link.href = href;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
}

function escapeCsv(value) {
  const text = String(value ?? "");
  return /[",\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
}

function fileSlug(value) {
  return String(value || "company")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "") || "company";
}

function exportScopeSlug() {
  return isAllCompaniesView() ? "all-companies" : fileSlug(settings().companyName);
}

function emptyText(text) {
  return `<p class="fine-print">${text}</p>`;
}

function toast(message) {
  const toastElement = $("#toast");
  toastElement.textContent = message;
  toastElement.classList.add("show");
  window.clearTimeout(toastElement.hideTimer);
  toastElement.hideTimer = window.setTimeout(() => toastElement.classList.remove("show"), 2200);
}
