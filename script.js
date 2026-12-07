// Paws & Pause: demo reservation form. Nothing is sent anywhere; it only validates and shows a confirmation.
(function () {
  "use strict";

  var MAX_GUESTS = 4;

  var form = document.getElementById("reservation-form");
  var feedback = document.getElementById("feedback");
  var tplError = document.getElementById("tpl-error");
  var tplSuccess = document.getElementById("tpl-success");

  var fields = {
    name: document.getElementById("full-name"),
    email: document.getElementById("email"),
    date: document.getElementById("reservation-date"),
    time: document.getElementById("time-slot"),
    guests: document.getElementById("guests"),
    requests: document.getElementById("requests")
  };

  // ---------- helpers ----------

  function pad(n) { return String(n).padStart(2, "0"); }

  function todayString(now) {
    return now.getFullYear() + "-" + pad(now.getMonth() + 1) + "-" + pad(now.getDate());
  }

  // "2026-12-14" -> local Date (avoids the UTC shift of new Date("2026-12-14"))
  function parseLocalDate(value) {
    var p = value.split("-").map(Number);
    return new Date(p[0], p[1] - 1, p[2]);
  }

  function formatDate(value) {
    return parseLocalDate(value).toLocaleDateString("en-US", {
      weekday: "long", year: "numeric", month: "long", day: "numeric"
    });
  }

  function supportedSlots() {
    return Array.prototype.map.call(fields.time.options, function (o) { return o.value; })
      .filter(Boolean);
  }

  function read() {
    return {
      name: fields.name.value.trim().replace(/\s+/g, " "),
      email: fields.email.value.trim(),
      date: fields.date.value,
      time: fields.time.value,
      timeLabel: fields.time.selectedOptions[0] ? fields.time.selectedOptions[0].textContent : "",
      guestsRaw: fields.guests.value.trim(),
      requests: fields.requests.value.trim()
    };
  }

  // ---------- validation ----------

  // Returns { field, message } for the first problem, or null when everything is valid.
  function validate(v, now) {
    if (!v.name) {
      return { field: fields.name, message: "Please enter your full name." };
    }
    if (!v.email) {
      return { field: fields.email, message: "Please enter your email address." };
    }
    if (!v.date) {
      return { field: fields.date, message: "Please choose a reservation date." };
    }
    if (v.date < todayString(now)) {
      return { field: fields.date, message: "That date has already passed. Please choose today or a later date." };
    }
    if (supportedSlots().indexOf(v.time) === -1) {
      return { field: fields.time, message: "Please choose one of the available time slots." };
    }
    if (v.date === todayString(now)) {
      var parts = v.time.split(":").map(Number);
      if (parts[0] * 60 + parts[1] <= now.getHours() * 60 + now.getMinutes()) {
        return { field: fields.time, message: "That session has already started today. Please choose a later time slot or another date." };
      }
    }
    var guests = Number(v.guestsRaw);
    if (v.guestsRaw === "" || !isFinite(guests)) {
      return { field: fields.guests, message: "Please enter the number of guests as a number, like 2." };
    }
    if (guests < 1) {
      return { field: fields.guests, message: "A reservation needs at least 1 guest. Please enter a number from 1 to " + MAX_GUESTS + "." };
    }
    if (Math.floor(guests) !== guests) {
      return { field: fields.guests, message: "Please enter a whole number of guests (no decimals), like 2." };
    }
    if (guests > MAX_GUESTS) {
      return { field: fields.guests, message: "Our little café can accommodate up to 4 guests per reservation. Please reduce your group size." };
    }
    return null;
  }

  // ---------- rendering (user text only ever goes in via textContent) ----------

  function clearInvalid() {
    Object.keys(fields).forEach(function (key) {
      fields[key].removeAttribute("aria-invalid");
      fields[key].removeAttribute("aria-describedby");
    });
  }

  function showError(problem) {
    clearInvalid();
    var node = tplError.content.cloneNode(true);
    node.querySelector(".feedback-message").textContent = problem.message;
    feedback.replaceChildren(node);
    problem.field.setAttribute("aria-invalid", "true");
    problem.field.setAttribute("aria-describedby", "feedback");
    problem.field.focus();
  }

  function showSuccess(v) {
    clearInvalid();
    var node = tplSuccess.content.cloneNode(true);
    var values = {
      name: v.name,
      email: v.email,
      date: formatDate(v.date),
      time: v.timeLabel,
      guests: String(Number(v.guestsRaw)),
      requests: v.requests
    };
    Object.keys(values).forEach(function (key) {
      node.querySelector('[data-field="' + key + '"]').textContent = values[key];
    });
    if (!v.requests) {
      node.querySelector("[data-requests]").remove();
    }
    feedback.replaceChildren(node);
    feedback.querySelector(".feedback-success").focus();
  }

  // ---------- events (each registered once) ----------

  form.addEventListener("submit", function (event) {
    event.preventDefault(); // stay on the page; native required/email checks run before this fires
    var values = read();
    var problem = validate(values, new Date());
    if (problem) {
      showError(problem);
    } else {
      showSuccess(values);
    }
  });

  // Typing in a flagged field removes its red state; values are never cleared.
  form.addEventListener("input", function (event) {
    if (event.target.getAttribute("aria-invalid")) {
      event.target.removeAttribute("aria-invalid");
      event.target.removeAttribute("aria-describedby");
    }
  });

  // One delegated listener handles the "Make another reservation" button, however many times it is re-rendered.
  feedback.addEventListener("click", function (event) {
    if (event.target.closest('[data-action="reset"]')) {
      form.reset();
      clearInvalid();
      feedback.replaceChildren();
      fields.name.focus();
    }
  });
})();
