const categories = [
  {
    name: "Curriculum & Cognitive",
    items: [
      { id: "books", label: "High-performance book bundles", desc: "Curated reading sets aligned to grade-level benchmarks.", icon: "📚" },
      { id: "chess", label: "Chess & logic kits", desc: "Boards, puzzle sets, and structured logic curricula.", icon: "♟️" },
      { id: "literacy", label: "Literacy packs", desc: "Phonics and early-reading materials for foundational grades.", icon: "🔤" },
      { id: "coding", label: "Coding workbooks", desc: "Offline-friendly computational thinking workbooks.", icon: "💻" },
      { id: "speaking", label: "Public speaking tools", desc: "Debate kits, microphones, and presentation training aids.", icon: "🎤" },
    ]
  },
  {
    name: "Science & Digital",
    items: [
      { id: "stem", label: "STEM kits", desc: "Hands-on experiment kits for physics, chemistry, and biology.", icon: "🧪" },
      { id: "raspi", label: "Raspberry Pi lab fund", desc: "Low-cost computing hardware for a school computer lab.", icon: "🖥️" },
      { id: "projectors", label: "AV projectors", desc: "Digital projectors for interactive classroom lessons.", icon: "📽️" },
      { id: "mathlab", label: "Math lab tools", desc: "Manipulatives and visual aids for concept-based math.", icon: "📐" },
      { id: "wifi", label: "Wi-Fi connectivity", desc: "Campus-wide internet access for digital learning.", icon: "📡" },
    ]
  },
  {
    name: "Health, Sports & Arts",
    items: [
      { id: "athletic", label: "Athletic equipment", desc: "Sports gear for PE classes and inter-school events.", icon: "🏃" },
      { id: "music", label: "Music & rhythm station", desc: "Instruments and a dedicated practice space.", icon: "🎵" },
      { id: "art", label: "Fine arts supplies", desc: "Paints, materials, and tools for visual arts education.", icon: "🎨" },
      { id: "firstaid", label: "First-aid station", desc: "On-campus medical kits and trained-volunteer support.", icon: "⛑️" },
      { id: "water", label: "RO water filters", desc: "Safe drinking water systems across the campus.", icon: "💧" },
    ]
  },
  {
    name: "Environment & Safety",
    items: [
      { id: "safety", label: "Automated safety check-in", desc: "Digital entry/exit logging for student safety.", icon: "🛡️" },
      { id: "desks", label: "Desk refurbishment", desc: "Repair and replacement of classroom furniture.", icon: "🪑" },
      { id: "trees", label: "Green campus trees", desc: "Native sapling planting for shade and air quality.", icon: "🌳" },
      { id: "library", label: "Library setups", desc: "Shelving, seating, and reading-corner construction.", icon: "📖" },
      { id: "sanitation", label: "Sanitation & hygiene", desc: "Washroom upgrades and hygiene supply stations.", icon: "🧼" },
    ]
  }
];

// Seed vote counts per school so the leaderboard feels alive
const schoolVotes = {};
function seedSchool(school) {
  if (schoolVotes[school]) return;
  const votes = {};
  categories.forEach(cat => cat.items.forEach(item => {
    votes[item.id] = Math.floor(Math.random() * 40) + 5;
  }));
  schoolVotes[school] = votes;
}

let currentSchool = null;
let currentTab = 0;
let votedOptionId = null;
let chart = null;

const donorNameInput = document.getElementById('donorName');
const schoolSelect = document.getElementById('schoolSelect');
const simulateBtn = document.getElementById('simulateBtn');
const btnLabel = document.getElementById('btnLabel');
const donateForm = document.getElementById('donateForm');
const ledgerResult = document.getElementById('ledgerResult');
const ledgerSteps = document.getElementById('ledgerSteps');
const receiptName = document.getElementById('receiptName');
const receiptSchool = document.getElementById('receiptSchool');
const proceedVoteBtn = document.getElementById('proceedVoteBtn');
const voteSection = document.getElementById('vote');
const voteSchoolName = document.getElementById('voteSchoolName');
const leaderboardSchool = document.getElementById('leaderboardSchool');

simulateBtn.addEventListener('click', () => {
  const name = donorNameInput.value.trim() || "Anonymous Sponsor";
  const school = schoolSelect.value;
  currentSchool = school;
  seedSchool(school);

  simulateBtn.disabled = true;
  btnLabel.textContent = "Processing transaction...";

  const steps = [
    { label: "Verifying sponsor details", sub: name },
    { label: "Connecting to split-payment gateway", sub: "Secure channel established" },
    { label: "Routing ₹450 to school development account", sub: school },
    { label: "Ledger entry recorded", sub: "Transaction ID: VV-" + Math.floor(100000 + Math.random()*900000) },
  ];

  ledgerSteps.innerHTML = "";

  steps.forEach((step, i) => {
    setTimeout(() => {
      const row = document.createElement('div');
      row.className = "flex items-start gap-3 ledger-fade";
      row.innerHTML = `
        <div class="mt-0.5 w-5 h-5 rounded-full bg-emerald-500 flex items-center justify-center flex-shrink-0">
          <svg class="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="3"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" /></svg>
        </div>
        <div>
          <p class="text-sm font-semibold text-slate-900">${step.label}</p>
          <p class="text-xs text-slate-500 mt-0.5">${step.sub}</p>
        </div>
      `;
      ledgerSteps.appendChild(row);

      if (i === steps.length - 1) {
        receiptName.textContent = name;
        receiptSchool.textContent = school;
        donateForm.classList.add('hide');
        ledgerResult.classList.remove('hide');
        simulateBtn.disabled = false;
        btnLabel.textContent = "Simulate Payment";
      }
    }, i * 550);
  });
});

proceedVoteBtn.addEventListener('click', () => {
  voteSchoolName.textContent = currentSchool;
  leaderboardSchool.textContent = currentSchool;
  voteSection.classList.remove('hide');
  renderOptions();
  renderChart();
  voteSection.scrollIntoView({ behavior: 'smooth' });
});

// Tabs
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach(b => {
      b.classList.remove('active', 'text-slate-700');
      b.classList.add('text-slate-700');
    });
    btn.classList.add('active');
    btn.classList.remove('text-slate-700');
    currentTab = parseInt(btn.dataset.tab);
    renderOptions();
  });
});

function renderOptions() {
  const grid = document.getElementById('optionsGrid');
  grid.innerHTML = "";
  const cat = categories[currentTab];
  cat.items.forEach(item => {
    const votes = schoolVotes[currentSchool][item.id];
    const isVoted = votedOptionId === item.id;
    const card = document.createElement('button');
    card.className = `vote-card text-left bg-white border-2 rounded-xl p-4 ${isVoted ? 'voted' : 'border-slate-200'}`;
    card.innerHTML = `
      <div class="flex items-start justify-between gap-2">
        <div class="flex items-start gap-3">
          <span class="text-xl leading-none">${item.icon}</span>
          <div>
            <p class="font-semibold text-slate-900 text-sm">${item.label}</p>
            <p class="text-xs text-slate-500 mt-1 leading-relaxed">${item.desc}</p>
          </div>
        </div>
        ${isVoted ? '<span class="text-xs font-bold text-emerald-600 whitespace-nowrap">Your vote ✓</span>' : ''}
      </div>
      <div class="mt-3 flex items-center justify-between">
        <div class="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden mr-3">
          <div class="progress-bar-inner h-full bg-emerald-500" style="width:${Math.min(100, votes)}%"></div>
        </div>
        <span class="text-xs font-semibold text-slate-600 whitespace-nowrap">${votes} votes</span>
      </div>
    `;
    card.addEventListener('click', () => castVote(item.id, item.label));
    grid.appendChild(card);
  });
}

function castVote(itemId, label) {
  // remove previous vote if any
  if (votedOptionId && schoolVotes[currentSchool][votedOptionId] !== undefined) {
    schoolVotes[currentSchool][votedOptionId] = Math.max(0, schoolVotes[currentSchool][votedOptionId] - 1);
  }
  votedOptionId = itemId;
  schoolVotes[currentSchool][itemId] += 1;

  document.getElementById('voteStatus').textContent = "Vote cast: " + label;
  document.getElementById('voteStatus').classList.remove('bg-emerald-50','text-emerald-600','border-emerald-200');
  document.getElementById('voteStatus').classList.add('bg-slate-900','text-white');

  renderOptions();
  renderChart();
}

function renderChart() {
  const votes = schoolVotes[currentSchool];
  const allItems = categories.flatMap(c => c.items.map(i => ({...i, cat: c.name})));
  const sorted = [...allItems].sort((a,b) => votes[b.id] - votes[a.id]).slice(0, 6);

  const labels = sorted.map(i => i.label);
  const data = sorted.map(i => votes[i.id]);
  const total = Object.values(votes).reduce((a,b) => a+b, 0);
  const leader = sorted[0];

  document.getElementById('totalVotes').textContent = total;
  document.getElementById('leadingOption').textContent = leader.label;

  const colors = sorted.map(i => i.id === votedOptionId ? '#10b981' : '#33486e');

  if (chart) {
    chart.data.labels = labels;
    chart.data.datasets[0].data = data;
    chart.data.datasets[0].backgroundColor = colors;
    chart.update();
    return;
  }

  chart = new Chart(document.getElementById('leaderboardChart'), {
    type: 'bar',
    data: {
      labels: labels,
      datasets: [{
        label: 'Votes',
        data: data,
        backgroundColor: colors,
        borderRadius: 4,
      }]
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { beginAtZero: true, ticks: { precision: 0 } },
        y: { ticks: { font: { size: 11 } } }
      }
    }
  });
}