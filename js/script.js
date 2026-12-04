/* ==========================================================================
   StudyNest - Main JavaScript File (js/script.js)
   Features:
   1. Responsive mobile navigation toggle
   2. Pomodoro focus timer (Start, Pause, Reset)
   3. Daily study checklist progress tracker
   4. Study goal form handler
   5. Feedback form validation and friendly success message
   ========================================================================== */

/* Run setup scripts once the HTML document has finished loading */
document.addEventListener("DOMContentLoaded", function () {
  initMobileMenu();
  initVideoEmbed();
  initPomodoroTimer();
  initStudyChecklist();
  initGoalForm();
  initFeedbackForm();
});

/**
 * Extracts a YouTube video ID from an embed URL.
 * @param {string} embedUrl - Full iframe embed URL.
 * @returns {string} Video ID or empty string when not matched.
 */
function extractYouTubeVideoId(embedUrl) {
  var match = embedUrl.match(/\/embed\/([A-Za-z0-9_-]+)/);
  return match ? match[1] : "";
}

/**
 * Prevents YouTube Error 153 on file:// opens by showing a rich YouTube link card,
 * since browsers omit HTTP Referer headers from local file:// URLs.
 */
function initVideoEmbed() {
  var wrapper = document.getElementById("video-embed-wrapper");
  var iframe = document.getElementById("cornell-video-frame");
  var fallback = document.getElementById("video-embed-fallback");
  var thumb = document.getElementById("video-fallback-thumb");
  var fallbackLink = document.getElementById("video-fallback-link");
  var directLink = document.getElementById("video-direct-link");

  if (!wrapper || !iframe || !fallback) {
    return;
  }

  var rawSrc = iframe.getAttribute("src") || "";
  var videoId = extractYouTubeVideoId(rawSrc);

  if (videoId) {
    var watchUrl = "https://www.youtube.com/watch?v=" + videoId;
    if (fallbackLink) {
      fallbackLink.href = watchUrl;
    }
    if (directLink) {
      directLink.href = watchUrl;
    }
  }

  var isLocalFileOrigin =
    window.location.protocol === "file:" || window.location.origin === "null";

  if (!isLocalFileOrigin) {
    return;
  }

  // Abort/avoid unauthenticated file:// YouTube iframe request that triggers Error 153
  iframe.setAttribute("data-embed-src", rawSrc);
  iframe.removeAttribute("src");
  iframe.hidden = true;

  if (thumb && videoId) {
    thumb.addEventListener("error", function handleThumbError() {
      thumb.removeEventListener("error", handleThumbError);
      thumb.src = "images/video-poster.png";
    });
    thumb.src = "https://i.ytimg.com/vi/" + videoId + "/hqdefault.jpg";
  }

  wrapper.classList.add("is-fallback");
  fallback.hidden = false;
}

/**
 * Toggles the mobile navigation menu on smaller screens.
 */
function initMobileMenu() {
  var navToggle = document.getElementById("nav-toggle");
  var navLinks = document.getElementById("nav-links");

  if (!navToggle || !navLinks) {
    return;
  }

  navToggle.addEventListener("click", function () {
    var isOpen = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

/**
 * Converts a total number of seconds into a "MM:SS" formatted string.
 * @param {number} totalSeconds - Remaining seconds on the timer.
 * @returns {string} Formatted clock text such as "25:00".
 */
function formatTimerClock(totalSeconds) {
  var minutes = Math.floor(totalSeconds / 60);
  var seconds = totalSeconds % 60;
  var paddedMinutes = String(minutes).padStart(2, "0");
  var paddedSeconds = String(seconds).padStart(2, "0");
  return paddedMinutes + ":" + paddedSeconds;
}

/**
 * Plays a gentle short chime when a Pomodoro session ends (if supported).
 */
function playCompletionChime() {
  try {
    var AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) {
      return;
    }
    var ctx = new AudioCtx();
    var oscillator = ctx.createOscillator();
    var gainNode = ctx.createGain();
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(523.25, ctx.currentTime);
    gainNode.gain.setValueAtTime(0.1, ctx.currentTime);
    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);
    oscillator.start();
    oscillator.stop(ctx.currentTime + 0.35);
  } catch (err) {
    /* Ignore audio errors if browser blocks autoplay sound */
  }
}

/**
 * Initializes the 25-minute Pomodoro Focus Timer with Start, Pause, and Reset.
 */
function initPomodoroTimer() {
  var displayEl = document.getElementById("timer-display");
  var statusEl = document.getElementById("timer-status");
  var startBtn = document.getElementById("timer-start");
  var pauseBtn = document.getElementById("timer-pause");
  var resetBtn = document.getElementById("timer-reset");

  if (!displayEl || !statusEl || !startBtn || !pauseBtn || !resetBtn) {
    return;
  }

  var DEFAULT_SECONDS = 25 * 60;
  var remainingSeconds = DEFAULT_SECONDS;
  var timerId = null;

  function updateDisplay(statusText, isRunning) {
    displayEl.textContent = formatTimerClock(remainingSeconds);
    statusEl.textContent = statusText;
    startBtn.disabled = isRunning || remainingSeconds === 0;
    pauseBtn.disabled = !isRunning;
  }

  function stopInterval() {
    if (timerId !== null) {
      clearInterval(timerId);
      timerId = null;
    }
  }

  startBtn.addEventListener("click", function () {
    if (timerId !== null || remainingSeconds <= 0) {
      return;
    }

    updateDisplay("Focus session running — stay off distractions!", true);

    timerId = setInterval(function () {
      remainingSeconds -= 1;

      if (remainingSeconds <= 0) {
        remainingSeconds = 0;
        stopInterval();
        updateDisplay("Session complete! Take a 5-minute break.", false);
        playCompletionChime();
        return;
      }

      displayEl.textContent = formatTimerClock(remainingSeconds);
    }, 1000);
  });

  pauseBtn.addEventListener("click", function () {
    stopInterval();
    updateDisplay("Timer paused — press Start to resume.", false);
  });

  resetBtn.addEventListener("click", function () {
    stopInterval();
    remainingSeconds = DEFAULT_SECONDS;
    updateDisplay("Ready for a 25-minute focus sprint", false);
  });

  updateDisplay("Ready for a 25-minute focus sprint", false);
}

/**
 * Initializes the interactive daily study checklist and progress counter.
 */
function initStudyChecklist() {
  var checklistEl = document.getElementById("study-checklist");
  var progressEl = document.getElementById("checklist-progress");

  if (!checklistEl || !progressEl) {
    return;
  }

  var checkboxes = checklistEl.querySelectorAll(".study-checkbox");

  function refreshChecklistProgress() {
    var totalCount = checkboxes.length;
    var completedCount = 0;

    checkboxes.forEach(function (box) {
      var row = box.closest(".checklist-row");
      if (box.checked) {
        completedCount += 1;
        if (row) {
          row.classList.add("completed");
        }
      } else if (row) {
        row.classList.remove("completed");
      }
    });

    if (completedCount === totalCount && totalCount > 0) {
      progressEl.textContent =
        "All " + totalCount + " daily study tasks completed!";
    } else {
      progressEl.textContent =
        completedCount + " of " + totalCount + " tasks completed today";
    }
  }

  checkboxes.forEach(function (box) {
    box.addEventListener("change", refreshChecklistProgress);
  });

  refreshChecklistProgress();
}

/**
 * Displays a status banner message inside a form feedback element.
 * @param {HTMLElement} messageEl - Target banner container.
 * @param {string} type - "success" or "error".
 * @param {string} text - Friendly text to show the user.
 */
function showFormBanner(messageEl, type, text) {
  messageEl.textContent = text;
  messageEl.className = "form-message visible " + type;
}

/**
 * Sets or clears an inline error message for a specific form field.
 * @param {HTMLElement|null} inputEl - The input/select/textarea element.
 * @param {HTMLElement|null} errorEl - The span showing the error text.
 * @param {string} message - Error text (empty string clears the error).
 */
function setFieldError(inputEl, errorEl, message) {
  if (!inputEl || !errorEl) {
    return;
  }

  if (message) {
    inputEl.classList.add("input-error");
    inputEl.setAttribute("aria-invalid", "true");
    errorEl.textContent = message;
  } else {
    inputEl.classList.remove("input-error");
    inputEl.removeAttribute("aria-invalid");
    errorEl.textContent = "";
  }
}

/**
 * Handles the Study Goal Form so students can set and preview a weekly goal.
 */
function initGoalForm() {
  var goalForm = document.getElementById("study-goal-form");
  var goalTitleInput = document.getElementById("goal-title");
  var goalHoursInput = document.getElementById("goal-hours");
  var goalTitleError = document.getElementById("goal-title-error");
  var goalHoursError = document.getElementById("goal-hours-error");
  var goalBanner = document.getElementById("goal-message");
  var activeGoalText = document.getElementById("active-goal-text");

  if (!goalForm || !goalTitleInput || !goalHoursInput || !goalBanner || !activeGoalText) {
    return;
  }

  goalForm.addEventListener("submit", function (event) {
    event.preventDefault();

    var title = goalTitleInput.value.trim();
    var hoursValue = Number(goalHoursInput.value);
    var isValid = true;

    setFieldError(goalTitleInput, goalTitleError, "");
    setFieldError(goalHoursInput, goalHoursError, "");

    if (title.length < 3) {
      setFieldError(
        goalTitleInput,
        goalTitleError,
        "Please enter a study goal of at least 3 characters."
      );
      isValid = false;
    }

    if (!goalHoursInput.value || Number.isNaN(hoursValue) || hoursValue < 1 || hoursValue > 60) {
      setFieldError(
        goalHoursInput,
        goalHoursError,
        "Please enter target hours between 1 and 60."
      );
      isValid = false;
    }

    if (!isValid) {
      showFormBanner(
        goalBanner,
        "error",
        "Please fix the highlighted goal fields before saving."
      );
      return;
    }

    activeGoalText.textContent =
      "\"" + title + "\" — Target: " + hoursValue + " focused hours this week.";
    showFormBanner(
      goalBanner,
      "success",
      "Study goal updated! Stay consistent one Pomodoro block at a time."
    );
    goalForm.reset();
  });
}

/**
 * Validates the student feedback form using Vanilla JS and shows a success message.
 */
function initFeedbackForm() {
  var form = document.getElementById("feedback-form");
  var nameInput = document.getElementById("student-name");
  var emailInput = document.getElementById("student-email");
  var subjectSelect = document.getElementById("study-subject");
  var messageTextarea = document.getElementById("feedback-text");

  var nameError = document.getElementById("name-error");
  var emailError = document.getElementById("email-error");
  var subjectError = document.getElementById("subject-error");
  var messageError = document.getElementById("text-error");
  var statusBanner = document.getElementById("feedback-status");

  if (
    !form ||
    !nameInput ||
    !emailInput ||
    !subjectSelect ||
    !messageTextarea ||
    !statusBanner
  ) {
    return;
  }

  var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    var nameValue = nameInput.value.trim();
    var emailValue = emailInput.value.trim();
    var subjectValue = subjectSelect.value;
    var messageValue = messageTextarea.value.trim();

    var firstInvalidInput = null;

    setFieldError(nameInput, nameError, "");
    setFieldError(emailInput, emailError, "");
    setFieldError(subjectSelect, subjectError, "");
    setFieldError(messageTextarea, messageError, "");

    if (nameValue.length < 2) {
      setFieldError(
        nameInput,
        nameError,
        "Please enter your name (at least 2 characters)."
      );
      firstInvalidInput = firstInvalidInput || nameInput;
    }

    if (!emailPattern.test(emailValue)) {
      setFieldError(
        emailInput,
        emailError,
        "Please enter a valid email address (for example, student@college.edu)."
      );
      firstInvalidInput = firstInvalidInput || emailInput;
    }

    if (!subjectValue) {
      setFieldError(
        subjectSelect,
        subjectError,
        "Please choose a subject from the dropdown list."
      );
      firstInvalidInput = firstInvalidInput || subjectSelect;
    }

    if (messageValue.length < 10) {
      setFieldError(
        messageTextarea,
        messageError,
        "Please write at least 10 characters in your feedback message."
      );
      firstInvalidInput = firstInvalidInput || messageTextarea;
    }

    if (firstInvalidInput) {
      showFormBanner(
        statusBanner,
        "error",
        "Some fields need attention. Please check the messages below."
      );
      firstInvalidInput.focus();
      return;
    }

    showFormBanner(
      statusBanner,
      "success",
      "Thank you, " +
        nameValue +
        "! Your feedback about " +
        subjectValue +
        " was validated and submitted successfully."
    );
    form.reset();
  });
}
