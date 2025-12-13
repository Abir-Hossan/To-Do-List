(function () {
  const el = document.getElementById("datetime");
  if (!el) return;

  // Auto locale; optionally pin a timezone (e.g., "Asia/Dhaka").
  const fmt = new Intl.DateTimeFormat(undefined, {
    weekday: "short",
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
    // timeZone: "Asia/Dhaka",
  });

  function tick() {
    el.textContent = fmt.format(new Date());
  }

  tick(); // paint immediately
  setInterval(tick, 1000); // keep it live
})();
