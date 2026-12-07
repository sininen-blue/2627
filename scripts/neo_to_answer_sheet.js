// ==UserScript==
// @name         NeoLMS Quiz to Answer Sheet
// @namespace    http://tampermonkey.net/
// @version      1.0
// @description  Extract student quiz answers mapped to master question numbers and download as text file(s)
// @match        https://urios.neolms.com/teacher_quiz_assignment/grade/*
// @grant        none
// ==/UserScript==

(function () {
  "use strict";

  const PANEL_PREFIX = "anssheet";
  const STATE_KEY = `${PANEL_PREFIX}_state`;
  const RUN_KEY = `${PANEL_PREFIX}_running`;
  const COLLECTED_KEY = `${PANEL_PREFIX}_collected`;

  const DOCK_POSITIONS = {
    tr: "top: 10px; right: 10px;",
    tl: "top: 10px; left: 10px;",
    br: "bottom: 10px; right: 10px;",
    bl: "bottom: 10px; left: 10px;",
  };

  // --- Standard UI Helpers ---

  function log(message, type = "info") {
    const logEl = document.getElementById(`${PANEL_PREFIX}-log`);
    if (!logEl) return;
    const colors = {
      info: "#aaa",
      success: "#2ed573",
      error: "#ff4757",
      warning: "#ffa502",
    };
    const entry = document.createElement("div");
    entry.style.color = colors[type] || colors.info;
    entry.textContent = `[${new Date().toLocaleTimeString()}] ${message}`;
    logEl.appendChild(entry);
    logEl.scrollTop = logEl.scrollHeight;
  }

  function updateStatus(message) {
    const el = document.getElementById(`${PANEL_PREFIX}-status`);
    if (el) el.textContent = message;
  }

  function updateProgress(current, total) {
    const el = document.getElementById(`${PANEL_PREFIX}-progress`);
    if (el) {
      const pct = total > 0 ? Math.min(100, Math.round((current / total) * 100)) : 0;
      el.style.width = `${pct}%`;
    }
  }

  function sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  function toggleCollapse() {
    const body = document.getElementById(`${PANEL_PREFIX}-body`);
    const btn = document.getElementById(`${PANEL_PREFIX}-collapse-btn`);
    const title = document.getElementById(`${PANEL_PREFIX}-titlebar`);
    if (!body || !btn) return;
    const collapsed = body.style.display === "none";
    body.style.display = collapsed ? "" : "none";
    btn.textContent = collapsed ? "\u2212" : "+";
    if (title) title.style.marginBottom = collapsed ? "10px" : "0";
    sessionStorage.setItem(`${PANEL_PREFIX}_collapsed`, collapsed ? "0" : "1");
  }

  function setDockPosition(pos) {
    const panel = document.getElementById(`${PANEL_PREFIX}-panel`);
    if (!panel) return;
    const inner = panel.querySelector("div");
    if (!inner) return;

    inner.style.removeProperty("top");
    inner.style.removeProperty("right");
    inner.style.removeProperty("bottom");
    inner.style.removeProperty("left");

    const css = DOCK_POSITIONS[pos] || DOCK_POSITIONS.tr;
    for (const rule of css.split(";")) {
      const [prop, val] = rule.split(":").map((s) => s.trim());
      if (prop && val) inner.style[prop] = val;
    }

    document.querySelectorAll(`.${PANEL_PREFIX}-dock-btn`).forEach((btn) => {
      btn.style.background = btn.dataset.pos === pos ? "#3a7bd5" : "none";
      btn.style.color = btn.dataset.pos === pos ? "#fff" : "#aaa";
    });

    localStorage.setItem(`${PANEL_PREFIX}_dock_position`, pos);
  }

  // --- State Persistence ---

  function saveState() {
    const masterText = document.getElementById(`${PANEL_PREFIX}-input`)?.value || "";
    const dlEach = document.getElementById(`${PANEL_PREFIX}-dl-each`)?.checked ?? true;
    localStorage.setItem(STATE_KEY, JSON.stringify({ masterText, dlEach }));
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STATE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  function getCollected() {
    try {
      const raw = sessionStorage.getItem(COLLECTED_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function saveCollected(list) {
    sessionStorage.setItem(COLLECTED_KEY, JSON.stringify(list));
  }

  // --- Text Normalization & Master List Parsing ---

  function normalizeText(str) {
    return (str || "")
      .replace(/[`'’"“”]/g, "")
      .replace(/\s+/g, "")
      .toLowerCase();
  }

  /**
   * Parses master list in triplet format:
   * 1
   * Question text...
   * 1
   * 2
   * Question text...
   * 1
   */
  function parseMasterList(raw) {
    const lines = raw
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter((l) => l.length > 0);

    const items = [];
    let i = 0;

    while (i < lines.length) {
      if (!/^\d+$/.test(lines[i])) {
        i++;
        continue;
      }

      const qNum = parseInt(lines[i], 10);
      i++;

      const textParts = [];
      while (i < lines.length) {
        // Check if current line is the points line followed by a question number (or EOF)
        const isPointsLine =
          /^\d+(?:\.\d+)?$/.test(lines[i]) &&
          textParts.length > 0 &&
          (i + 1 === lines.length ||
            (/^\d+$/.test(lines[i + 1]) &&
              parseInt(lines[i + 1], 10) > qNum &&
              i + 2 < lines.length &&
              !/^\d+(?:\.\d+)?$/.test(lines[i + 2])));

        if (isPointsLine) {
          break;
        }
        textParts.push(lines[i]);
        i++;
      }

      let points = 1;
      if (i < lines.length && /^\d+(?:\.\d+)?$/.test(lines[i])) {
        points = parseFloat(lines[i]);
        i++;
      }

      const text = textParts.join(" ");
      items.push({
        num: qNum,
        text,
        norm: normalizeText(text),
        points,
      });
    }

    return items;
  }

  function matchMasterNumber(questionText, masterItems, usedNums) {
    const norm = normalizeText(questionText);
    if (!norm) return null;

    // 1. Exact normalized match
    for (const item of masterItems) {
      if (!usedNums.has(item.num) && item.norm === norm) {
        return item.num;
      }
    }

    // 2. Substring / prefix match
    for (const item of masterItems) {
      if (
        !usedNums.has(item.num) &&
        item.norm.length > 10 &&
        (norm.includes(item.norm) || item.norm.includes(norm))
      ) {
        return item.num;
      }
    }

    // 3. Fallback: longest common prefix/overlap
    let bestNum = null;
    let bestScore = 0;
    for (const item of masterItems) {
      if (usedNums.has(item.num) || !item.norm) continue;
      const prefix = item.norm.slice(0, 40);
      if (prefix && norm.includes(prefix) && prefix.length > bestScore) {
        bestScore = prefix.length;
        bestNum = item.num;
      }
    }

    return bestNum;
  }

  // --- Page Parsing ---

  function getStudentName() {
    const selectChosen = document.querySelector("#s2id_selected_student .select2-chosen");
    if (selectChosen && selectChosen.textContent.trim()) {
      return selectChosen.textContent.trim();
    }

    const printOnly = document.querySelector("p.print_only");
    if (printOnly) {
      const m = printOnly.textContent.match(/Student:\s*([^\n\r]+)/i);
      if (m) return m[1].trim();
    }

    return "Unknown_Student";
  }

  function getStudentId() {
    const params = new URLSearchParams(window.location.search);
    return params.get("student") || getStudentName();
  }

  function getQuestionText(summaryEl) {
    const p = summaryEl.querySelector("h2 + p") || summaryEl.querySelector("p");
    if (!p) return "";
    const clone = p.cloneNode(true);
    clone.querySelectorAll("i").forEach((el) => el.remove());
    return clone.textContent.replace(/\s+/g, " ").trim();
  }

  function getStudentResponse(summaryEl) {
    const responses = [];
    const ps = summaryEl.querySelectorAll(".materialStyle p");

    for (const p of ps) {
      const strong = p.querySelector("strong");
      if (!strong) continue;
      const label = strong.textContent.trim().toLowerCase();
      if (label === "response" || label.startsWith("response")) {
        const clone = p.cloneNode(true);
        const firstStrong = clone.querySelector("strong");
        if (firstStrong) firstStrong.remove();
        const val = clone.textContent
          .replace(/^\s*:\s*/, "")
          .replace(/\s+/g, " ")
          .trim();
        responses.push(val);
      }
    }

    return responses.join(", ");
  }

  function parseStudentAnswers(masterItems) {
    const summaries = [...document.querySelectorAll(".question_summary")];
    if (summaries.length === 0) return null;

    const usedNums = new Set();
    const byNumber = new Map();
    const unmatched = [];

    summaries.forEach((summary, idx) => {
      const qText = getQuestionText(summary);
      const ans = getStudentResponse(summary);

      if (masterItems.length > 0) {
        const mNum = matchMasterNumber(qText, masterItems, usedNums);
        if (mNum != null) {
          usedNums.add(mNum);
          byNumber.set(mNum, ans);
        } else {
          unmatched.push({ pageNum: idx + 1, qText, ans });
        }
      } else {
        byNumber.set(idx + 1, ans);
      }
    });

    const totalQuestions =
      masterItems.length > 0
        ? Math.max(...masterItems.map((m) => m.num), summaries.length)
        : summaries.length;

    const lines = [];
    for (let n = 1; n <= totalQuestions; n++) {
      const ans = byNumber.has(n) ? byNumber.get(n) : "";
      lines.push(`${n}. ${ans}`);
    }

    if (unmatched.length > 0) {
      lines.push("");
      lines.push("# Unmatched Questions:");
      for (const u of unmatched) {
        lines.push(`Page Q${u.pageNum}: ${u.ans} (${u.qText.slice(0, 60)}...)`);
      }
    }

    return {
      studentName: getStudentName(),
      studentId: getStudentId(),
      answeredCount: summaries.length,
      unmatchedCount: unmatched.length,
      text: lines.join("\n"),
    };
  }

  // --- File Download ---

  function sanitizeFilename(name) {
    return (
      name
        .replace(/[<>:"/\\|?*\x00-\x1F]/g, "")
        .replace(/\s+/g, "_")
        .trim() || "student_answers"
    );
  }

  function downloadTextFile(filename, content) {
    // Use application/octet-stream so Firefox forces a file download instead of opening text/plain inline,
    // and mark with bypass-ajax / stopPropagation so NeoLMS's Excalibur router doesn't hijack the <a> click.
    const blob = new Blob([content], { type: "application/octet-stream" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.className = "bypass-ajax";
    a.target = "_blank";
    a.rel = "noopener";
    a.style.display = "none";
    a.addEventListener("click", (e) => e.stopPropagation());
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 5000);
  }

  function findNextStudentLink() {
    return document.querySelector('a.grading_arrow[title="Next student"]');
  }

  function buildStudentSheetText(record, includeHeader = false) {
    if (!includeHeader) return record.text;
    return `Student: ${record.studentName}\n${record.text}`;
  }

  // --- Actions ---

  function extractCurrentStudent() {
    saveState();
    const rawMaster = document.getElementById(`${PANEL_PREFIX}-input`)?.value || "";
    const masterItems = parseMasterList(rawMaster);

    if (rawMaster.trim() && masterItems.length === 0) {
      log("Could not parse master list. Check format.", "error");
      updateStatus("Master list format error");
      return null;
    }

    const result = parseStudentAnswers(masterItems);
    if (!result) {
      log("No .question_summary elements found on this page", "warning");
      updateStatus("No submission found on page");
      return null;
    }

    if (result.unmatchedCount > 0) {
      log(
        `${result.studentName}: ${result.unmatchedCount} question(s) did not match master list`,
        "warning",
      );
    } else {
      log(
        `Extracted ${result.answeredCount} answers for ${result.studentName}`,
        "success",
      );
    }

    return result;
  }

  function handleCurrentOnly() {
    const res = extractCurrentStudent();
    if (!res) return;

    const fname = `${sanitizeFilename(res.studentName)}_answers.txt`;
    downloadTextFile(fname, res.text);
    updateStatus(`Downloaded ${fname}`);
  }

  function handleDownloadCombined() {
    const collected = getCollected();
    if (collected.length === 0) {
      log("No collected students yet.", "warning");
      return;
    }

    const content = collected
      .map((r) => `=== ${r.studentName} ===\n${r.text}`)
      .join("\n\n");

    const quizTitle =
      document.querySelector(".pageHeading h1")?.textContent?.trim() || "quiz";
    const fname = `${sanitizeFilename(quizTitle)}_all_answers.txt`;
    downloadTextFile(fname, content);
    log(`Downloaded combined file (${collected.length} students)`, "success");
    updateStatus(`Downloaded ${collected.length} students`);
  }

  async function runStep() {
    if (sessionStorage.getItem(RUN_KEY) !== "1") return;

    const rawMaster = document.getElementById(`${PANEL_PREFIX}-input`)?.value || "";
    const masterItems = parseMasterList(rawMaster);

    if (!rawMaster.trim() || masterItems.length === 0) {
      log("Please paste the master question list before starting.", "error");
      stopRun("Missing master list");
      return;
    }

    const collected = getCollected();
    const currentId = getStudentId();

    // Prevent loop if we wrapped around to an already-processed student
    if (collected.some((c) => c.studentId === currentId)) {
      log("Reached an already-processed student. Finishing.", "info");
      finishAll();
      return;
    }

    const res = extractCurrentStudent();
    if (res) {
      collected.push(res);
      saveCollected(collected);

      const dlEach = document.getElementById(`${PANEL_PREFIX}-dl-each`)?.checked ?? true;
      if (dlEach) {
        const fname = `${sanitizeFilename(res.studentName)}_answers.txt`;
        downloadTextFile(fname, res.text);
      }
    } else {
      log(`No submission for ${getStudentName()}, skipping...`, "warning");
      collected.push({
        studentName: getStudentName(),
        studentId: currentId,
        answeredCount: 0,
        unmatchedCount: 0,
        text: "(No submission)",
      });
      saveCollected(collected);
    }

    const totalMatch = window.location.search.match(/[?&]count=(\d+)/);
    const totalStudents = totalMatch ? parseInt(totalMatch[1], 10) : collected.length;
    updateProgress(collected.length, totalStudents);
    updateStatus(`Processed ${collected.length} / ${totalStudents}: ${getStudentName()}`);

    const nextLink = findNextStudentLink();
    if (!nextLink || !nextLink.getAttribute("href")) {
      log("No 'Next student' arrow found. Finished all students!", "success");
      finishAll();
      return;
    }

    const nextHref = nextLink.getAttribute("href");
    const nextParams = new URLSearchParams(nextHref.split("?")[1] || "");
    const nextStudentId = nextParams.get("student");

    if (nextStudentId && collected.some((c) => c.studentId === nextStudentId)) {
      log("All students processed!", "success");
      finishAll();
      return;
    }

    log("Navigating to next student...", "info");
    await sleep(600);

    if (sessionStorage.getItem(RUN_KEY) === "1") {
      window.location.href = nextHref;
    }
  }

  function startRun() {
    saveState();
    const rawMaster = document.getElementById(`${PANEL_PREFIX}-input`)?.value || "";
    const masterItems = parseMasterList(rawMaster);

    if (masterItems.length === 0) {
      log("Paste the master numbered list first!", "error");
      updateStatus("Master list required");
      return;
    }

    log(`Parsed ${masterItems.length} master questions. Starting...`, "info");
    sessionStorage.setItem(COLLECTED_KEY, JSON.stringify([]));
    sessionStorage.setItem(RUN_KEY, "1");
    runStep();
  }

  function stopRun(reason = "Stopped by user") {
    sessionStorage.setItem(RUN_KEY, "0");
    updateStatus(reason);
    log(reason, "warning");
  }

  function finishAll() {
    sessionStorage.setItem(RUN_KEY, "0");
    const collected = getCollected();
    updateProgress(1, 1);
    updateStatus(`Done! Processed ${collected.length} student(s).`);

    const dlEach = document.getElementById(`${PANEL_PREFIX}-dl-each`)?.checked ?? true;
    if (!dlEach && collected.length > 0) {
      handleDownloadCombined();
    }
  }

  // --- UI Construction ---

  function createUI() {
    if (document.getElementById(`${PANEL_PREFIX}-panel`)) return;

    const collapsed = sessionStorage.getItem(`${PANEL_PREFIX}_collapsed`) === "1";
    const savedPos = localStorage.getItem(`${PANEL_PREFIX}_dock_position`) || "tr";
    const posCSS = DOCK_POSITIONS[savedPos] || DOCK_POSITIONS.tr;
    const savedState = loadState();
    const collected = getCollected();

    const panel = document.createElement("div");
    panel.id = `${PANEL_PREFIX}-panel`;
    panel.innerHTML = `
      <div style="
        position: fixed;
        ${posCSS}
        z-index: 99999;
        background: #1a1a2e;
        color: #fff;
        padding: 15px;
        border-radius: 8px;
        box-shadow: 0 4px 20px rgba(0,0,0,0.3);
        font-family: Arial, sans-serif;
        font-size: 14px;
        min-width: 300px;
        max-width: 360px;
        max-height: 90vh;
        overflow-y: auto;
      ">
        <div id="${PANEL_PREFIX}-titlebar" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: ${collapsed ? "0" : "10px"};">
          <div style="font-weight: bold; font-size: 16px;">
            Neo to Answer Sheet
          </div>
          <div style="display: flex; gap: 4px; align-items: center;">
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2px; margin-right: 4px;">
              <button class="${PANEL_PREFIX}-dock-btn" data-pos="tl" style="
                width: 16px; height: 16px; background: none; border: 1px solid #555;
                border-radius: 2px; cursor: pointer; font-size: 8px; color: #aaa;
                display: flex; align-items: center; justify-content: center; padding: 0;
              " title="Dock top-left">◱</button>
              <button class="${PANEL_PREFIX}-dock-btn" data-pos="tr" style="
                width: 16px; height: 16px; background: none; border: 1px solid #555;
                border-radius: 2px; cursor: pointer; font-size: 8px; color: #aaa;
                display: flex; align-items: center; justify-content: center; padding: 0;
              " title="Dock top-right">◲</button>
              <button class="${PANEL_PREFIX}-dock-btn" data-pos="bl" style="
                width: 16px; height: 16px; background: none; border: 1px solid #555;
                border-radius: 2px; cursor: pointer; font-size: 8px; color: #aaa;
                display: flex; align-items: center; justify-content: center; padding: 0;
              " title="Dock bottom-left">◰</button>
              <button class="${PANEL_PREFIX}-dock-btn" data-pos="br" style="
                width: 16px; height: 16px; background: none; border: 1px solid #555;
                border-radius: 2px; cursor: pointer; font-size: 8px; color: #aaa;
                display: flex; align-items: center; justify-content: center; padding: 0;
              " title="Dock bottom-right">◳</button>
            </div>
            <button id="${PANEL_PREFIX}-collapse-btn" style="
              width: 24px;
              height: 24px;
              background: none;
              border: 1px solid #555;
              border-radius: 4px;
              color: #aaa;
              cursor: pointer;
              font-size: 16px;
              font-weight: bold;
              display: flex;
              align-items: center;
              justify-content: center;
              line-height: 1;
            " title="Toggle panel">${collapsed ? "+" : "\u2212"}</button>
          </div>
        </div>

        <div id="${PANEL_PREFIX}-body" style="display: ${collapsed ? "none" : ""};">
          <div id="${PANEL_PREFIX}-status" style="margin-bottom: 10px; color: #aaa;">
            Ready (${collected.length} collected)
          </div>

          <div style="margin-bottom: 10px;">
            <div style="background: #333; border-radius: 4px; overflow: hidden;">
              <div id="${PANEL_PREFIX}-progress" style="
                background: linear-gradient(90deg, #00d2ff, #3a7bd5);
                height: 8px;
                width: 0%;
                transition: width 0.3s;
              "></div>
            </div>
          </div>

          <div style="font-size: 11px; color: #aaa; margin-bottom: 4px;">
            Master Question List (# / Question / Points):
          </div>
          <textarea id="${PANEL_PREFIX}-input" style="
            width: 100%;
            height: 100px;
            margin-bottom: 8px;
            padding: 8px;
            border: 1px solid #333;
            border-radius: 4px;
            background: #111;
            color: #fff;
            font-family: monospace;
            font-size: 12px;
            resize: vertical;
            box-sizing: border-box;
          " placeholder="1&#10;What does the Microprogram Counter (MPC) hold...&#10;1&#10;2&#10;Why does a fixed absolute address fail...&#10;1"></textarea>

          <label style="display: flex; align-items: center; gap: 6px; font-size: 12px; color: #aaa; margin-bottom: 10px; cursor: pointer;">
            <input type="checkbox" id="${PANEL_PREFIX}-dl-each" checked>
            Download .txt file per student
          </label>

          <div style="display: flex; gap: 8px; margin-bottom: 8px;">
            <button id="btn-start" style="
              flex: 1;
              padding: 8px 12px;
              background: #00d2ff;
              border: none;
              border-radius: 4px;
              cursor: pointer;
              font-weight: bold;
              color: #000;
            ">Start All</button>
            <button id="btn-stop" style="
              flex: 1;
              padding: 8px 12px;
              background: #ff4757;
              border: none;
              border-radius: 4px;
              cursor: pointer;
              font-weight: bold;
              color: #fff;
            ">Stop</button>
          </div>

          <div style="display: flex; gap: 8px;">
            <button id="btn-current" style="
              flex: 1;
              padding: 8px 12px;
              background: #3a7bd5;
              border: none;
              border-radius: 4px;
              cursor: pointer;
              font-weight: bold;
              color: #fff;
              font-size: 12px;
            ">Current Only</button>
            <button id="btn-combined" style="
              flex: 1;
              padding: 8px 12px;
              background: #2ed573;
              border: none;
              border-radius: 4px;
              cursor: pointer;
              font-weight: bold;
              color: #000;
              font-size: 12px;
            ">Save Combined</button>
          </div>

          <div id="${PANEL_PREFIX}-log" style="
            margin-top: 10px;
            max-height: 150px;
            overflow-y: auto;
            font-size: 12px;
            color: #aaa;
            background: #111;
            padding: 8px;
            border-radius: 4px;
            font-family: monospace;
          "></div>
        </div>
      </div>
    `;

    document.body.appendChild(panel);

    const inputEl = document.getElementById(`${PANEL_PREFIX}-input`);
    const dlEachEl = document.getElementById(`${PANEL_PREFIX}-dl-each`);

    if (savedState) {
      if (inputEl && savedState.masterText) inputEl.value = savedState.masterText;
      if (dlEachEl && typeof savedState.dlEach === "boolean") {
        dlEachEl.checked = savedState.dlEach;
      }
    }

    inputEl.addEventListener("input", saveState);
    dlEachEl.addEventListener("change", saveState);

    document
      .getElementById(`${PANEL_PREFIX}-collapse-btn`)
      .addEventListener("click", toggleCollapse);
    document.getElementById("btn-start").addEventListener("click", startRun);
    document
      .getElementById("btn-stop")
      .addEventListener("click", () => stopRun("Stopped by user"));
    document
      .getElementById("btn-current")
      .addEventListener("click", handleCurrentOnly);
    document
      .getElementById("btn-combined")
      .addEventListener("click", handleDownloadCombined);

    document.querySelectorAll(`.${PANEL_PREFIX}-dock-btn`).forEach((btn) => {
      btn.addEventListener("click", () => setDockPosition(btn.dataset.pos));
    });

    setDockPosition(savedPos);

    if (sessionStorage.getItem(RUN_KEY) === "1") {
      setTimeout(runStep, 400);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", createUI);
  } else {
    createUI();
  }
})();
