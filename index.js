// Simulate real-time bus movement
function simulateBusMovement() {
    const buses = document.querySelectorAll('.bus');
    setInterval(() => {
        buses.forEach(bus => {
            const currentTop = parseFloat(bus.style.top) || 50;
            const currentLeft = parseFloat(bus.style.left) || 50;
            bus.style.top = (currentTop + (Math.random() - 0.5) * 2) + '%';
            bus.style.left = (currentLeft + (Math.random() - 0.5) * 2) + '%';
        });
        document.getElementById('bus-count').textContent = buses.length + ' buses';
    }, 5000); // Update every 5 seconds
}

// Search buses (simulate)
function searchBuses() {
    const query = document.getElementById('search-input').value.toLowerCase();
    const results = document.getElementById('search-results');
    results.innerHTML = '';
    const buses = document.querySelectorAll('.bus');
    buses.forEach(bus => {
        if (bus.textContent.toLowerCase().includes(query)) {
            results.innerHTML += `<p>Found bus: ${bus.textContent}</p>`;
        }
    });
    if (results.innerHTML === '') {
        results.innerHTML = '<p>No buses found.</p>';
    }
}

// Submit alert (simulate)
function submitAlert() {
    const query = document.getElementById('alert-query').value;
    if (query) {
        const list = document.getElementById('alerts-list');
        list.innerHTML += `<p>User alert: ${query}</p>`;
        document.getElementById('alert-query').value = '';
    }
}

// Toggle admin panel
function toggleAdminPanel() {
    const panel = document.getElementById('admin-panel');
    panel.classList.toggle('hidden');
}

// Send admin message (simulate)
function sendAdminMessage() {
    const message = document.getElementById('admin-message').value;
    if (message) {
        const sent = document.getElementById('admin-sent');
        sent.innerHTML += `<p>Sent: ${message}</p>`;
        document.getElementById('admin-message').value = '';
        // Simulate broadcasting to alerts
        const list = document.getElementById('alerts-list');
        list.innerHTML += `<p>Admin update: ${message}</p>`;
    }
}
// ===================== SETTINGS PANEL =====================
function toggleSettings() {
    let panel = document.getElementById('settings-panel');
    if (!panel) {
        // Create a simple panel if not already present
        panel = document.createElement('div');
        panel.id = 'settings-panel';
        panel.className = 'settings-panel';
        panel.innerHTML = `
            <h3>Settings</h3>
            <label><input type="checkbox" id="dark-mode"> Dark Mode</label>
        `;
        document.body.appendChild(panel);

        // Dark mode toggle
        panel.querySelector('#dark-mode').addEventListener('change', (e) => {
            document.body.classList.toggle('dark', e.target.checked);
        });
    }
    panel.classList.toggle('hidden');
}
// ===================== ADD NEW BUS =====================
function saveBus() {
    const form = document.getElementById('add-bus-form');
    const route = form.routeNumber.value.trim();
    const destination = form.destination.value.trim();
    const driver = form.driverName.value.trim();
    const capacity = form.capacity.value.trim();

    if (!route || !destination) {
        alert('Please fill at least Route Number and Destination.');
        return;
    }

    // Add a new bus marker at a random map position
    const map = document.querySelector('.map');
    const newBus = document.createElement('div');
    newBus.className = 'bus green';
    newBus.style.top = (Math.random() * 90 + 5) + '%';
    newBus.style.left = (Math.random() * 90 + 5) + '%';
    newBus.textContent = route;
    map.appendChild(newBus);

    // Confirmation & reset form
    alert(`✅ Bus ${route} to ${destination} added! Driver: ${driver || 'N/A'}, Capacity: ${capacity || 'N/A'}`);
    form.reset();
}

// ===================== TAB SWITCHING (Buses/Stops/Routes) =====================
document.querySelectorAll('.tab').forEach(tab => {
    tab.addEventListener('click', () => {
        document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        const type = tab.textContent.toLowerCase();
        const buses = document.querySelectorAll('.bus');
        const stops = document.querySelectorAll('.stop');
        const routes = document.querySelector('.routes-section');

        if (type.includes('buses')) {
            buses.forEach(b => b.style.display = 'block');
            stops.forEach(s => s.style.display = 'none');
            routes.style.display = 'none';
        } else if (type.includes('stops')) {
            buses.forEach(b => b.style.display = 'none');
            stops.forEach(s => s.style.display = 'block');
            routes.style.display = 'none';
        } else {
            buses.forEach(b => b.style.display = 'none');
            stops.forEach(s => s.style.display = 'none');
            routes.style.display = 'block';
        }
    });
});

// ===================== INITIALIZE =====================
simulateBusMovement();
// Track bus (simulate)
function trackBus(route) {
    alert(`Tracking Route ${route}. View on the map!`);
    // Simulate focusing on the bus (e.g., center map on the bus)
    const bus = document.querySelector(`.bus:contains(${route})`);
    if (bus) {
        bus.style.backgroundColor = '#ff0'; // Highlight tracked bus
        setTimeout(() => bus.style.backgroundColor = '', 2000); // Reset after 2 seconds
    }
}
// Toggle settings panel
function toggleSettings() {
    const panel = document.getElementById('settings-panel');
    panel.classList.toggle('hidden');
}
// Close admin panel if user clicks outside of it
document.addEventListener('click', function (e) {
    const panel = document.getElementById('admin-panel');
    const adminBtn = document.querySelector('.icon.admin'); // the 🛡️ Admin button

    // If panel is visible AND click is not inside panel or on the admin button → hide it
    if (panel && !panel.classList.contains('hidden')) {
        if (!panel.contains(e.target) && !adminBtn.contains(e.target)) {
            panel.classList.add('hidden');
        }
    }
});
const toggleBtn = document.getElementById("modeToggle");
const body = document.body;

// Remember last choice (optional)
if (localStorage.getItem("mode") === "dark") {
  body.classList.add("dark");
  toggleBtn.textContent = "☀️ Light";
}

toggleBtn.addEventListener("click", () => {
  body.classList.toggle("dark");
  if (body.classList.contains("dark")) {
    toggleBtn.textContent = "☀️ Light";
    localStorage.setItem("mode", "dark");
  } else {
    toggleBtn.textContent = "🌙 Dark";
    localStorage.setItem("mode", "light");
  }
});
function openAdminPanel() {
    const panel = document.getElementById('admin-panel');
    panel.classList.remove('hidden');
    // Scroll to top when opened
    panel.scrollTop = 0;
}

// Example toggle using a button with class 'icon admin'
document.querySelector('.icon.admin').addEventListener('click', openAdminPanel);
const settingsBtn = document.getElementById('settingsBtn');
const settingsPanel = document.getElementById('settings-panel');
const sections = document.querySelectorAll('.section');

// Toggle settings panel visibility
settingsBtn.addEventListener('click', () => {
  settingsPanel.classList.toggle('hidden');
});

// Handle option clicks
settingsPanel.querySelectorAll('li').forEach(item => {
  item.addEventListener('click', () => {
    const target = item.getAttribute('data-section');

    // Hide all sections
    sections.forEach(sec => sec.classList.add('hidden'));

    // Show the selected section
    const selected = document.getElementById(target);
    if (selected) selected.classList.remove('hidden');

    // Close the settings panel after selection
    settingsPanel.classList.add('hidden');
  });
});

// Close panel if user clicks outside
document.addEventListener('click', e => {
  if (!settingsPanel.contains(e.target) && !settingsBtn.contains(e.target)) {
    settingsPanel.classList.add('hidden');
  }
});

// Initialize
simulateBusMovement();