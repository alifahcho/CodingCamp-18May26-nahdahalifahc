/**
 * To-Do List Life Dashboard — app.js
 * Zero-dependency, client-side SPA.
 * All state is persisted to localStorage under the `tld_` namespace.
 */
(function () {
  'use strict';

  // ============================================================
  // CONFIG — constants, defaults, limits
  // ============================================================
  const CONFIG = {
    NS: 'tld_',                  // localStorage namespace prefix
    KEYS: {
      NAME:          'tld_name',
      THEME:         'tld_theme',
      FOCUS_MINUTES: 'tld_focus_minutes',
      BREAK_MINUTES: 'tld_break_minutes',
      TASKS:         'tld_tasks',
      SORT:          'tld_sort',
      LINKS:         'tld_links',
    },
    DEFAULTS: {
      FOCUS_MINUTES: 25,
      BREAK_MINUTES: 5,
      THEME:         'light',
      SORT:          'insertion',
    },
    LIMITS: {
      NAME_MAX:       50,
      TASK_MAX:       200,
      LABEL_MAX:      100,
      FOCUS_MIN:      1,
      FOCUS_MAX:      120,
      BREAK_MIN:      1,
      BREAK_MAX:      60,
    },
  };

  // ============================================================
  // Storage — localStorage wrapper with error handling
  // ============================================================
  const Storage = {
    _available: null,

    isAvailable() {
      try {
        const testKey = '__tld_test__';
        localStorage.setItem(testKey, '1');
        localStorage.removeItem(testKey);
        this._available = true;
      } catch (e) {
        this._available = false;
      }
      return this._available;
    },

    get(key) {
      if (!this._available) return null;
      try {
        const raw = localStorage.getItem(key);
        return raw !== null ? JSON.parse(raw) : null;
      } catch (e) {
        return null;
      }
    },

    set(key, value) {
      if (!this._available) return false;
      try {
        localStorage.setItem(key, JSON.stringify(value));
        return true;
      } catch (e) {
        if (e.name === 'QuotaExceededError' || e.code === 22) {
          this.showWriteErrorBanner('Storage quota exceeded. Some data may not be saved.');
        }
        return false;
      }
    },

    remove(key) {
      if (!this._available) return;
      try {
        localStorage.removeItem(key);
      } catch (e) {
        // silently ignore
      }
    },

    showUnavailableBanner() {
      const banner = document.getElementById('storage-banner');
      if (banner) banner.classList.remove('banner--hidden');
    },

    showWriteErrorBanner(msg) {
      let banner = document.getElementById('write-error-banner');

      if (!banner) {
        // Create the banner element if it doesn't exist yet
        banner = document.createElement('div');
        banner.id = 'write-error-banner';
        banner.className = 'banner banner--hidden';
        banner.setAttribute('role', 'alert');
        banner.setAttribute('aria-live', 'polite');

        const msgSpan = document.createElement('span');
        msgSpan.className = 'banner__message';
        banner.appendChild(msgSpan);

        const dismissBtn = document.createElement('button');
        dismissBtn.className = 'banner__dismiss';
        dismissBtn.setAttribute('aria-label', 'Dismiss warning');
        dismissBtn.textContent = '✕';
        dismissBtn.addEventListener('click', function () {
          banner.classList.add('banner--hidden');
        });
        banner.appendChild(dismissBtn);

        // Insert after the storage-unavailable banner (or at top of body)
        const storageBanner = document.getElementById('storage-banner');
        if (storageBanner && storageBanner.parentNode) {
          storageBanner.parentNode.insertBefore(banner, storageBanner.nextSibling);
        } else {
          document.body.insertBefore(banner, document.body.firstChild);
        }
      }

      // Update the message and show the banner
      const msgSpan = banner.querySelector('.banner__message');
      if (msgSpan) msgSpan.textContent = '⚠ ' + msg;
      banner.classList.remove('banner--hidden');
    },
  };

  // ============================================================
  // State — in-memory application state (single source of truth)
  // ============================================================
  const State = {
    name:        '',
    theme:       'light',
    focusMinutes: CONFIG.DEFAULTS.FOCUS_MINUTES,
    breakMinutes: CONFIG.DEFAULTS.BREAK_MINUTES,
    tasks:       [],
    links:       [],
    sortOrder:   CONFIG.DEFAULTS.SORT,
    timer: {
      remainingSeconds: CONFIG.DEFAULTS.FOCUS_MINUTES * 60,
      isRunning:        false,
      intervalId:       null,
    },
  };

  // ============================================================
  // GreetingModule — placeholder (implemented in task 4)
  // ============================================================
  const GreetingModule = {
    getGreetingPrefix(hour) { return ''; },
    formatTime(date)        { return ''; },
    formatDate(date)        { return ''; },
    updateClock()           {},
    renderGreeting()        {},
    saveName(rawInput)      {},
    loadName()              {},
  };

  // ============================================================
  // TimerModule — placeholder (implemented in task 6)
  // ============================================================
  const TimerModule = {
    formatMMSS(totalSeconds)      { return ''; },
    start()                       {},
    stop()                        {},
    reset()                       {},
    tick()                        {},
    onComplete()                  {},
    playAudioCue()                {},
    setFocusDuration(minutes)     {},
    setBreakDuration(minutes)     {},
    loadSettings()                {},
  };

  // ============================================================
  // TaskModule — placeholder (implemented in task 7)
  // ============================================================
  const TaskModule = {
    addTask(text)              {},
    toggleComplete(id)         {},
    startEdit(id)              {},
    confirmEdit(id, newText)   {},
    cancelEdit(id)             {},
    deleteTask(id)             {},
    isDuplicate(text)          { return false; },
    getSortedTasks(order)      { return []; },
    render()                   {},
    saveTasks()                {},
    loadTasks()                {},
  };

  // ============================================================
  // LinksModule — placeholder (implemented in task 9)
  // ============================================================
  const LinksModule = {
    addLink(label, url)    {},
    deleteLink(id)         {},
    isValidUrl(url)        { return false; },
    isDuplicateUrl(url)    { return false; },
    render()               {},
    saveLinks()            {},
    loadLinks()            {},
  };

  // ============================================================
  // ThemeModule — placeholder (implemented in task 10)
  // ============================================================
  const ThemeModule = {
    apply(theme) {},
    toggle()     {},
    load()       {},
  };

  // ============================================================
  // App.init() — bootstrap (implemented in task 11)
  // ============================================================
  const App = {
    init() {
      Storage.isAvailable();
      if (!Storage._available) {
        Storage.showUnavailableBanner();
      }
      // Further initialization wired in task 11
    },
  };

  // Bootstrap on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => App.init());
  } else {
    App.init();
  }

  // Expose modules for testing (Node.js / Vitest imports)
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
      CONFIG,
      Storage,
      State,
      GreetingModule,
      TimerModule,
      TaskModule,
      LinksModule,
      ThemeModule,
    };
  }
})();
