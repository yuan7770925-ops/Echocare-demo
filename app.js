/* ===========================================================
   粵語長者照護指令助手 · 演示版
   純前端單頁應用（無框架、無後端、無資料庫）
   階段 0/1：骨架 + 角色選擇
   階段 2/3：長者端（錄音 / 文字輸入 / 問題橫幅 / 問題頁）
   階段 4：外佣端（任務清單 / Ask 置頂 / 打字發問演示）
   階段 5：家人端（只讀摘要 + 任務列表）
   階段 6：跨角色聯動（Ask → 橫幅 → 回覆 → 外佣卡片更新）
   階段 7：移動端打磨
   =========================================================== */

(function () {
  "use strict";

  /* ---------- 預置文字（演示用） ---------- */
  var PRESET = {
    question: "你想買邊一隻呀？",
    voiceInstruction:
      "聽日下晝要去覆診，記得帶張卡同把遮，仲要早啲起身煮早餐，朝早食兩粒藥",
    voiceAnswer: "係綠色包裝嗰隻豉油",
    replyEnglish: "The soy sauce in green packaging",
  };

  /* ---------- 全局狀態 ---------- */
  var state = {
    role: null, // 'elderly' | 'helper' | 'family' | null
    activeQuestionTaskId: null, // 長者正在回答邊個任務嘅問題（階段 6）
  };

  /* ---------- 長者端 UI 狀態 ---------- */
  var elderly = {
    screen: "record", // 'record' | 'question'
    mode: "idle", // 'idle' | 'processing' | 'result' | 'sent'
    cardTitle: "",
    cardText: "",
    cardConfirm: "", // '啱' | '傳送'
  };

  /* ---------- 外佣端任務資料（演示用） ----------
     初始狀態對應家人端摘要 "4 · 2 · 1"：
     4 條指令送出、2 條已確認（打勾）、1 條待確認（醫生覆診） */
  var helperTasks = [
    {
      id: "doctor",
      name: "Doctor follow-up (bring ID card)",
      time: "Tomorrow afternoon",
      waiting: true,
      checked: false,
      reply: "",
    },
    {
      id: "umbrella",
      name: "Bring umbrella",
      time: "Tomorrow",
      waiting: false,
      checked: true,
      reply: "",
    },
    {
      id: "wake",
      name: "Wake up early, cook breakfast",
      time: "Tomorrow morning",
      waiting: false,
      checked: false,
      reply: "",
    },
    {
      id: "medicine",
      name: "Take medicine (2 tablets)",
      time: "Morning",
      waiting: false,
      checked: true,
      reply: "",
    },
  ];
  var helperDraft = "";

  /* ---------- 任務查詢小工具 ---------- */
  function pendingTasks() {
    return helperTasks.filter(function (task) {
      return task.waiting;
    });
  }
  function pendingCount() {
    return pendingTasks().length;
  }

  /* ---------- DOM 引用 ---------- */
  var viewport = document.getElementById("viewport");
  var roleSwitch = document.getElementById("roleSwitch");

  /* ---------- 角色定義 ---------- */
  var ROLES = {
    elderly: { lang: "zh-Hant", title: "長者端", note: "此頁面將於後續階段開發" },
    helper: {
      lang: "en",
      title: "Helper",
      note: "This screen will be built in a later phase.",
    },
    family: { lang: "zh-Hant", title: "家人端", note: "此頁面將於後續階段開發" },
  };

  /* ---------- 計時器管理 ---------- */
  var timers = [];
  function clearTimers() {
    for (var i = 0; i < timers.length; i++) clearTimeout(timers[i]);
    timers = [];
  }
  function after(ms, fn) {
    var id = setTimeout(function () {
      timers = timers.filter(function (t) {
        return t !== id;
      });
      fn();
    }, ms);
    timers.push(id);
    return id;
  }

  /* ---------- 小工具 ---------- */
  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* ===========================================================
     頁面 1：角色選擇
     =========================================================== */
  function renderRoleSelect() {
    document.documentElement.lang = "zh-Hant";
    roleSwitch.hidden = true;

    viewport.innerHTML = [
      '<section class="role-select">',
      '  <h1 class="role-title">粵語長者照護指令助手</h1>',
      '  <p class="role-subtitle">請選擇你的身分</p>',
      '  <div class="role-buttons">',
      '    <button class="role-btn" type="button" data-role="elderly">我係長者</button>',
      '    <button class="role-btn" type="button" data-role="helper">I am helper</button>',
      '    <button class="role-btn" type="button" data-role="family">我是家人</button>',
      "  </div>",
      "</section>",
    ].join("\n");

    var btns = viewport.querySelectorAll(".role-btn");
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener("click", function (e) {
        selectRole(e.currentTarget.dataset.role);
      });
    }
  }

  function selectRole(role) {
    if (!ROLES[role]) return;
    clearTimers();
    state.role = role;
    if (role === "elderly") {
      elderly.screen = "record";
      elderly.mode = "idle";
      renderElderly();
    } else if (role === "helper") {
      renderHelper();
    } else if (role === "family") {
      renderFamily();
    } else {
      renderPlaceholder(role);
    }
  }

  /* ---------- 其他角色：佔位頁（後續階段填充） ---------- */
  function renderPlaceholder(role) {
    var info = ROLES[role];
    document.documentElement.lang = info.lang;
    roleSwitch.hidden = false;
    var noteExtra =
      role === "family" ? ' <span class="placeholder-note">只讀</span>' : "";
    viewport.innerHTML =
      '<section class="placeholder">' +
      "<h2>" +
      esc(info.title) +
      "</h2>" +
      "<p>" +
      esc(info.note) +
      noteExtra +
      "</p>" +
      "</section>";
  }

  function goRoleSelect() {
    clearTimers();
    state.role = null;
    elderly.screen = "record";
    elderly.mode = "idle";
    renderRoleSelect();
  }

  /* ===========================================================
     外佣端：任務清單 + 打字發問（僅演示）
     =========================================================== */
  function renderHelper() {
    document.documentElement.lang = "en";
    roleSwitch.hidden = false;

    var cards = "";
    for (var i = 0; i < helperTasks.length; i++) {
      cards += helperTaskHTML(helperTasks[i]);
    }

    viewport.innerHTML = [
      '<section class="helper-screen">',
      '  <h1 class="helper-title">Today&#39;s Tasks</h1>',
      '  <ul class="task-list">',
      cards,
      "  </ul>",
      '  <div class="system-card">',
      '    <p class="system-card__text">Unclear instruction: Elderly said &#39;buy that one&#39; but did not specify which item. Please confirm with the elderly first.</p>',
      "  </div>",
      '  <div class="helper-ask-box">',
      '    <label class="helper-ask-box__label" for="helperQuestion">Ask the elderly</label>',
      '    <textarea id="helperQuestion" class="helper-ask-box__input" rows="2" placeholder="Type your question for the elderly…"></textarea>',
      '    <button id="helperSendBtn" class="helper-ask-box__send" type="button">Send</button>',
      '    <p id="helperFeedback" class="helper-ask-box__feedback" hidden>Question sent</p>',
      "  </div>",
      "</section>",
    ].join("\n");

    bindHelper();
  }

  function helperTaskHTML(task) {
    var waiting = task.waiting;
    var html = "";
    html += '<li class="task-card' + (waiting ? " task-card--waiting" : "") + '">';
    html +=
      '<input type="checkbox" class="task-card__check" data-id="' +
      esc(task.id) +
      '"' +
      (task.checked ? " checked" : "") +
      (waiting ? " disabled" : "") +
      ' aria-label="Mark task done" />';
    html += '<div class="task-card__body">';
    html += '<p class="task-card__name">' + esc(task.name) + "</p>";
    html += '<p class="task-card__time">' + esc(task.time) + "</p>";
    if (waiting) {
      html +=
        '<p class="task-card__status">Waiting for confirmation</p>';
    } else if (task.reply) {
      html +=
        '<p class="task-card__reply">Elderly replied: &#39;' +
        esc(task.reply) +
        "&#39;</p>";
    }
    html += "</div>";
    html +=
      '<button class="task-card__ask" type="button" data-id="' +
      esc(task.id) +
      '"' +
      (waiting ? " disabled" : "") +
      ">Ask</button>";
    html += "</li>";
    return html;
  }

  function bindHelper() {
    var asks = viewport.querySelectorAll(".task-card__ask");
    for (var i = 0; i < asks.length; i++) {
      asks[i].addEventListener("click", function (e) {
        onHelperAsk(e.currentTarget.dataset.id);
      });
    }

    var checks = viewport.querySelectorAll(".task-card__check");
    for (var j = 0; j < checks.length; j++) {
      checks[j].addEventListener("change", function (e) {
        onHelperCheck(e.currentTarget.dataset.id, e.currentTarget.checked);
      });
    }

    var sendBtn = viewport.querySelector("#helperSendBtn");
    if (sendBtn) sendBtn.addEventListener("click", onHelperSend);

    var input = viewport.querySelector("#helperQuestion");
    if (input) {
      input.value = helperDraft;
      input.addEventListener("input", function () {
        helperDraft = input.value;
      });
    }
  }

  function onHelperAsk(id) {
    var input = viewport.querySelector("#helperQuestion");
    if (input) helperDraft = input.value;

    for (var i = 0; i < helperTasks.length; i++) {
      if (helperTasks[i].id !== id) continue;
      if (helperTasks[i].waiting) return;
      helperTasks[i].waiting = true;
      helperTasks[i].checked = false;
      helperTasks[i].reply = "";
      var task = helperTasks.splice(i, 1)[0];
      helperTasks.unshift(task);
      break;
    }
    renderHelper();
  }

  function onHelperCheck(id, checked) {
    for (var i = 0; i < helperTasks.length; i++) {
      if (helperTasks[i].id === id) {
        helperTasks[i].checked = checked;
        break;
      }
    }
  }

  function onHelperSend() {
    var input = viewport.querySelector("#helperQuestion");
    var text = input ? input.value.trim() : "";
    if (!text) {
      if (input) input.focus();
      return;
    }

    helperDraft = "";
    if (input) input.value = "";

    var feedback = viewport.querySelector("#helperFeedback");
    if (feedback) feedback.hidden = false;

    after(2200, function () {
      var el = viewport.querySelector("#helperFeedback");
      if (el) el.hidden = true;
    });
  }

  /* ===========================================================
     家人端：只讀摘要 + 任務列表（階段 5）
     =========================================================== */
  function renderFamily() {
    document.documentElement.lang = "zh-Hant";
    roleSwitch.hidden = false;

    var delivered = helperTasks.length;
    var confirmed = 0;
    var unclear = 0;
    var rows = "";
    for (var i = 0; i < helperTasks.length; i++) {
      if (helperTasks[i].checked) confirmed++;
      if (helperTasks[i].waiting) unclear++;
      rows += familyTaskHTML(helperTasks[i]);
    }

    viewport.innerHTML = [
      '<section class="family-screen">',
      '  <h1 class="family-title">今日摘要</h1>',
      '  <div class="family-summary">',
      '    <p class="family-summary__text">Today: ' +
        '<span class="family-stat">' +
        delivered +
        " instructions delivered</span> \u00b7 " +
        '<span class="family-stat">' +
        confirmed +
        " confirmed</span> \u00b7 " +
        '<span class="family-stat">' +
        unclear +
        " unclear</span></p>",
      "  </div>",
      '  <ul class="task-list">',
      rows,
      "  </ul>",
      '  <p class="family-note">只讀 · 由外佣與長者更新</p>',
      "</section>",
    ].join("\n");
  }

  function familyTaskHTML(task) {
    var waiting = task.waiting;
    var html = "";
    html += '<li class="task-card' + (waiting ? " task-card--waiting" : "") + '">';
    html +=
      '<input type="checkbox" class="task-card__check" disabled' +
      (task.checked ? " checked" : "") +
      ' aria-label="Task status" />';
    html += '<div class="task-card__body">';
    html += '<p class="task-card__name">' + esc(task.name) + "</p>";
    html += '<p class="task-card__time">' + esc(task.time) + "</p>";
    if (waiting) {
      html +=
        '<p class="task-card__status">Waiting for confirmation</p>';
    } else if (task.reply) {
      html +=
        '<p class="task-card__reply">Elderly replied: &#39;' +
        esc(task.reply) +
        "&#39;</p>";
    }
    html += "</div>";
    html += "</li>";
    return html;
  }

  /* ===========================================================
     長者端：外層渲染
     =========================================================== */
  function renderElderly() {
    document.documentElement.lang = "zh-Hant";
    roleSwitch.hidden = false;
    renderCurrentScreen();
  }

  function renderCurrentScreen() {
    if (elderly.screen === "question") renderQuestionScreen();
    else renderRecordScreen();
  }

  /* ---------- 錄音頁 ---------- */
  function renderRecordScreen() {
    var banner = pendingCount() > 0 ? bannerHTML() : "";
    var body;
    if (elderly.mode === "sent") {
      body = statusHTML("已傳送畀工人姐姐");
    } else if (elderly.mode === "result") {
      body = cardHTML(elderly.cardTitle, elderly.cardText, elderly.cardConfirm);
    } else {
      body = idleHTML(
        "按住說話",
        "喺度輸入你嘅指令…",
        elderly.mode === "processing"
      );
    }

    viewport.innerHTML =
      '<section class="elderly-screen">' +
      banner +
      '<div class="elderly-main">' +
      body +
      "</div>" +
      "</section>";

    bindElderly();
  }

  /* ---------- 問題頁 ---------- */
  function renderQuestionScreen() {
    var body;
    if (elderly.mode === "sent") {
      body = statusHTML("已回覆工人姐姐");
    } else if (elderly.mode === "result") {
      body = cardHTML(elderly.cardTitle, elderly.cardText, elderly.cardConfirm);
    } else {
      body = idleHTML(
        "按住講",
        "喺度輸入你嘅答案…",
        elderly.mode === "processing"
      );
    }

    viewport.innerHTML =
      '<section class="elderly-screen">' +
      '<div class="elderly-main">' +
      questionHeadHTML() +
      body +
      "</div>" +
      "</section>";

    bindElderly();
  }

  /* ===========================================================
     長者端：HTML 片段
     =========================================================== */
  function bannerHTML() {
    var count = pendingCount();
    return [
      '<button class="question-banner" id="questionBanner" type="button">',
      '  <span class="question-banner__text">工人姐姐有嘢問你</span>',
      '  <span class="question-banner__badge">' + count + "</span>",
      "</button>",
    ].join("\n");
  }

  function questionHeadHTML() {
    return [
      '<div class="question-head">',
      '  <p class="question-eyebrow">工人姐姐問你</p>',
      '  <p class="question-text">' + esc(PRESET.question) + "</p>",
      "</div>",
    ].join("\n");
  }

  function idleHTML(recordLabel, placeholder, isProcessing) {
    var disabled = isProcessing ? " disabled" : "";
    var parts = [];
    parts.push('<div class="record-wrap">');
    parts.push(
      '<button id="recordBtn" class="record-btn' +
        (isProcessing ? " is-processing" : "") +
        '" type="button"' +
        disabled +
        ">"
    );
    parts.push(
      '<span class="record-btn__label">' + esc(recordLabel) + "</span>"
    );
    parts.push("</button>");
    if (isProcessing) {
      parts.push('<p class="record-hint">辨識中…</p>');
    }
    parts.push("</div>");
    parts.push('<div class="or-divider"><span>或</span></div>');
    parts.push('<div class="text-entry">');
    parts.push(
      '<label class="text-entry__label" for="textInput">打字輸入</label>'
    );
    parts.push(
      '<textarea id="textInput" class="text-input" rows="2" placeholder="' +
        esc(placeholder) +
        '"' +
        disabled +
        "></textarea>"
    );
    parts.push(
      '<button id="sendTextBtn" class="btn btn--primary btn--block" type="button"' +
        disabled +
        ">送出</button>"
    );
    parts.push("</div>");
    return parts.join("\n");
  }

  function cardHTML(title, text, confirmLabel) {
    return [
      '<div class="result-card">',
      '  <p class="result-card__title">' + esc(title) + "</p>",
      '  <p class="result-card__text">' + esc(text) + "</p>",
      '  <div class="result-card__actions">',
      '    <button id="confirmBtn" class="btn btn--primary" type="button">' +
        esc(confirmLabel) +
        "</button>",
      '    <button id="retryBtn" class="btn btn--ghost" type="button">講多次</button>',
      "  </div>",
      "</div>",
    ].join("\n");
  }

  function statusHTML(text) {
    return (
      '<div class="status-state"><p class="status-text">' +
      esc(text) +
      "</p></div>"
    );
  }

  /* ===========================================================
     長者端：事件綁定
     =========================================================== */
  function bindElderly() {
    var banner = viewport.querySelector("#questionBanner");
    if (banner) banner.addEventListener("click", openQuestion);

    var recordBtn = viewport.querySelector("#recordBtn");
    if (recordBtn && !recordBtn.disabled) attachHold(recordBtn);

    var sendBtn = viewport.querySelector("#sendTextBtn");
    if (sendBtn && !sendBtn.disabled) {
      sendBtn.addEventListener("click", onSendText);
    }

    var confirmBtn = viewport.querySelector("#confirmBtn");
    if (confirmBtn) confirmBtn.addEventListener("click", onConfirm);

    var retryBtn = viewport.querySelector("#retryBtn");
    if (retryBtn) retryBtn.addEventListener("click", onRetry);
  }

  /* ---------- 按住說 / 按住講 ---------- */
  function attachHold(btn) {
    var pressed = false;

    function start(e) {
      if (pressed) return;
      pressed = true;
      btn.classList.add("is-pressing");
      if (btn.setPointerCapture && e.pointerId != null) {
        try {
          btn.setPointerCapture(e.pointerId);
        } catch (err) {
          /* 忽略 */
        }
      }
      e.preventDefault();
    }

    function end(e) {
      if (!pressed) return;
      pressed = false;
      btn.classList.remove("is-pressing");
      if (btn.releasePointerCapture && e && e.pointerId != null) {
        try {
          btn.releasePointerCapture(e.pointerId);
        } catch (err) {
          /* 忽略 */
        }
      }
      finishVoice();
    }

    btn.addEventListener("pointerdown", start);
    btn.addEventListener("pointerup", end);
    btn.addEventListener("pointercancel", end);
    btn.addEventListener("contextmenu", function (e) {
      e.preventDefault();
    });
  }

  /* ---------- 語音：鬆手後 2 秒顯示結果 ---------- */
  function finishVoice() {
    if (elderly.mode !== "idle") return;
    elderly.mode = "processing";
    renderCurrentScreen();
    after(2000, function () {
      if (elderly.mode === "processing") openResult("voice");
    });
  }

  /* ---------- 文字輸入：直接顯示結果 ---------- */
  function onSendText() {
    var input = viewport.querySelector("#textInput");
    var text = input ? input.value.trim() : "";
    if (!text) {
      if (input) input.focus();
      return;
    }
    openResult("typed", text);
  }

  /* ---------- 顯示「我聽到的 / 你輸入的」卡片 ---------- */
  function openResult(source, typedText) {
    var fromVoice = source === "voice";
    if (elderly.screen === "question") {
      elderly.cardTitle = fromVoice ? "我聽到你講" : "你輸入嘅答案";
      elderly.cardText = fromVoice ? PRESET.voiceAnswer : typedText || "";
      elderly.cardConfirm = "傳送";
    } else {
      elderly.cardTitle = fromVoice ? "我聽到的指令" : "你輸入的指令";
      elderly.cardText = fromVoice ? PRESET.voiceInstruction : typedText || "";
      elderly.cardConfirm = "啱";
    }
    elderly.mode = "result";
    renderCurrentScreen();
  }

  /* ---------- 確認 / 傳送 ---------- */
  function onConfirm() {
    if (elderly.mode !== "result") return;
    var wasQuestion = elderly.screen === "question";
    if (wasQuestion) resolveActiveQuestion(elderly.cardText);

    elderly.mode = "sent";
    renderCurrentScreen();

    after(3000, function () {
      if (wasQuestion) elderly.screen = "record";
      elderly.mode = "idle";
      renderCurrentScreen();
    });
  }

  /* ---------- 長者回覆 → 更新外佣端任務（階段 6） ---------- */
  function resolveActiveQuestion(answer) {
    var id = state.activeQuestionTaskId;
    var task = null;
    for (var i = 0; i < helperTasks.length; i++) {
      if (helperTasks[i].id === id) {
        task = helperTasks[i];
        break;
      }
    }
    if (!task) {
      var pending = pendingTasks();
      task = pending.length ? pending[0] : null;
    }
    if (!task) return;

    task.waiting = false;
    // 語音預置回答 → 顯示英文翻譯；打字回答 → 原樣顯示
    task.reply =
      answer === PRESET.voiceAnswer ? PRESET.replyEnglish : answer || "";
    state.activeQuestionTaskId = null;
  }

  /* ---------- 講多次 ---------- */
  function onRetry() {
    if (elderly.mode !== "result") return;
    elderly.mode = "idle";
    renderCurrentScreen();
  }

  /* ---------- 開啟問題頁 ---------- */
  function openQuestion() {
    if (elderly.screen === "question") return;
    clearTimers();
    var pending = pendingTasks();
    state.activeQuestionTaskId = pending.length ? pending[0].id : null;
    elderly.screen = "question";
    elderly.mode = "idle";
    renderElderly();
  }

  /* ===========================================================
     事件綁定 & 初始化
     =========================================================== */
  roleSwitch.addEventListener("click", goRoleSelect);

  renderRoleSelect();
})();
