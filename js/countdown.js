/**
 * ==========================================================================
 * COUNTDOWN.JS - TEMPORIZADOR Y ENLACE A GOOGLE CALENDAR
 * BODA OLIVIA & DANIEL
 * ==========================================================================
 */

document.addEventListener("DOMContentLoaded", () => {
  const configDate = window.WEDDING_CONFIG?.fecha?.fechaHoraISO || "2026-11-24T19:00:00";
  const weddingDate = new Date(configDate);

  const daysEl = document.getElementById("days");
  const hoursEl = document.getElementById("hours");
  const minutesEl = document.getElementById("minutes");
  const secondsEl = document.getElementById("seconds");

  let timerInterval = null;

  function updateCountdown() {
    const now = new Date();
    const diff = weddingDate.getTime() - now.getTime();

    // Si la fecha llegó al final o ya pasó, quedarse en 0 sin reiniciarse
    if (diff <= 0) {
      if (daysEl) daysEl.textContent = "00";
      if (hoursEl) hoursEl.textContent = "00";
      if (minutesEl) minutesEl.textContent = "00";
      if (secondsEl) secondsEl.textContent = "00";
      if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
      }
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    const pad = (n) => (n < 10 ? "0" + n : n.toString());

    if (daysEl) daysEl.textContent = pad(days);
    if (hoursEl) hoursEl.textContent = pad(hours);
    if (minutesEl) minutesEl.textContent = pad(minutes);
    if (secondsEl) secondsEl.textContent = pad(seconds);
  }

  updateCountdown();
  if (weddingDate.getTime() - new Date().getTime() > 0) {
    timerInterval = setInterval(updateCountdown, 1000);
  }

  // Generación dinámica del enlace a Google Calendar
  const calendarBtn = document.getElementById("google-calendar-btn");
  if (calendarBtn && window.WEDDING_CONFIG) {
    const title = encodeURIComponent(`Boda ${window.WEDDING_CONFIG.novios.tituloPareja}`);
    const details = encodeURIComponent(
      `Acompáñanos a celebrar nuestra boda. Ceremonia: ${window.WEDDING_CONFIG.ceremonia.lugar} (${window.WEDDING_CONFIG.ceremonia.hora}). Recepción: ${window.WEDDING_CONFIG.recepcion.lugar} (${window.WEDDING_CONFIG.recepcion.hora}).`
    );
    const location = encodeURIComponent(
      `${window.WEDDING_CONFIG.ceremonia.lugar}, ${window.WEDDING_CONFIG.ceremonia.direccion}`
    );
    // 24 de Noviembre de 2026: 19:00 a 23:59
    const dates = "20261124T230000Z/20261125T035900Z";
    calendarBtn.href = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${dates}&details=${details}&location=${location}`;
  }
});
