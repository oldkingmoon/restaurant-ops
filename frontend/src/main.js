const out = document.getElementById('out');

async function run() {
  try {
    const res = await fetch('http://localhost:3000/health');
    const json = await res.json();
    out.textContent = JSON.stringify(json, null, 2);
  } catch (e) {
    out.textContent = `backend not reachable: ${e.message}`;
  }
}

run();
