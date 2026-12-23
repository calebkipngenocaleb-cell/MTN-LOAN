const fs = require("fs");
const path = require("path");

const DB_PATH = path.join(__dirname, "sessions.json");

function loadSessions() {
  try {
    if (!fs.existsSync(DB_PATH)) return {};
    return JSON.parse(fs.readFileSync(DB_PATH, "utf8"));
  } catch {
    return {};
  }
}

function saveSessions(data) {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), "utf8");
}

function upsertSession(id, payload) {
  const db = loadSessions();
  db[id] = { ...(db[id] || {}), ...payload, updatedAt: new Date().toISOString() };
  saveSessions(db);
  return db[id];
}

function getSession(id) {
  const db = loadSessions();
  return db[id] || null;
}

module.exports = { upsertSession, getSession };
