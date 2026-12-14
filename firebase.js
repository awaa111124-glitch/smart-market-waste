
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";

import {
  getDatabase,
  ref,
  onValue
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-database.js";

// FIREBASE CONFIG
const firebaseConfig = {
  apiKey: "AIzaSyBP_kGJ1W3KDMgbXEFYOAkiAU4Hzmzt3dY",
  authDomain: "smart-market-waste.firebaseapp.com",
  databaseURL: "https://smart-market-waste-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "smart-market-waste",
  storageBucket: "smart-market-waste.firebasestorage.app",
  messagingSenderId: "856275588356",
  appId: "1:856275588356:web:2e72ae14bf11548858ac51",
  measurementId: "G-PYWFFJP38H"
};

// INITIALIZE FIREBASE
const app = initializeApp(firebaseConfig);
const database = getDatabase(app);
const sensorRef = ref(database, "sensor_data");

// STATUS SAMPAH
function getStatus(value) {
  if (value >= 80) {
    return {
      text: "Penuh",
      className: "status-danger"
    };
  }

  if (value >= 50) {
    return {
      text: "Hampir Penuh",
      className: "status-warning"
    };
  }

  return {
    text: "Normal",
    className: "status-normal"
  };
}

// UPDATE DASHBOARD
function updateWaste(name, value) {
  const status = getStatus(value);

  // SUMMARY CARD
  const valueElement = document.getElementById(`${name}-value`);
  const barElement = document.getElementById(`${name}-bar`);

  if (valueElement) {
    valueElement.textContent = `${value}%`;
  }

  if (barElement) {
    barElement.style.width = `${value}%`;
  }

  // STATUS SUMMARY
  const card = valueElement?.closest(".summary-card");
  const cardStatus = card?.querySelector("small");

  if (cardStatus) {
    cardStatus.textContent = status.text;
  }

  // MONITORING
  const monitorValue = document.getElementById(`${name}-monitor-value`);
  const monitorBar = document.getElementById(`${name}-monitor-bar`);

  if (monitorValue) {
    monitorValue.textContent = `${value}% Capacity`;
  }

  if (monitorBar) {
    monitorBar.style.width = `${value}%`;
  }

  // STATUS MONITORING
  const monitor = monitorValue?.closest(".monitor-item");
  const monitorStatus = monitor?.querySelector(
    ".status-normal, .status-warning, .status-danger"
  );

  if (monitorStatus) {
    monitorStatus.textContent = status.text;

    monitorStatus.classList.remove(
      "status-normal",
      "status-warning",
      "status-danger"
    );

    monitorStatus.classList.add(status.className);
  }

  console.log(`${name}: ${value}% - ${status.text}`);
}

// AMBIL DATA REALTIME DARI FIREBASE
onValue(
  sensorRef,
  (snapshot) => {
    const data = snapshot.val();

    if (!data) {
      console.log("Data Firebase masih kosong");
      return;
    }

    ["organic", "inorganic", "residual"].forEach((name) => {
      const value = Math.min(
        100,
        Math.max(0, Number(data[name]) || 0)
      );

      updateWaste(name, value);
    });

    console.log("Dashboard diperbarui:", data);
  },
  (error) => {
    console.error("Firebase error:", error);
  }
);
