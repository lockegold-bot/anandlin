<!doctype html>
<html lang="vi">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
    <meta name="color-scheme" content="light dark" />
    <link rel="icon" href="data:," />
    <link rel="apple-touch-icon" href="icon-180.png" />
    <link rel="icon" type="image/png" sizes="512x512" href="icon-512.png" />
    <link rel="icon" type="image/png" sizes="192x192" href="icon-192.png" />
    <title>anandlin</title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
    <!-- Thư viện Supabase KHÔNG nạp cứng ở đây nữa: app tự nạp động qua
         nhiều CDN dự phòng + tự thử lại (xem ensureSupabaseLib ở cuối file),
         để một CDN chập chờn không làm app kẹt ở lỗi "chưa tải được thư viện". -->
    <style>
      :root {
        --bg: #fafafa;
        --surface: #ffffff;
        --surface-2: #efefef;
        --ink: #0a0a0a;
        --ink-2: #737373;
        --line: #e3e3e0;
        --accent: #d62976;
        --accent-deep: #b81f62;
        --accent-soft: #fdeef5;
        --bubble-own: linear-gradient(45deg, #962fbf 0%, #d62976 55%, #fa7e1e 130%);
        --bubble-them: #efefef;
        --blue: #0095f6;
        --danger: #ed4956;
        --ok: #12805c;
        --shadow: 0 10px 34px rgba(10, 10, 10, 0.14);
        --ig-ring: linear-gradient(45deg, #feda75, #fa7e1e, #d62976, #962fbf);
        --bg-veil: rgba(250, 250, 250, 0.32);
        --surface-veil: rgba(255, 255, 255, 0.86);
      }
      @media (prefers-color-scheme: dark) {
        :root {
          --bg: #000000;
          --surface: #0a0a0a;
          --surface-2: #262626;
          --ink: #f5f5f5;
          --ink-2: #a8a8a8;
          --line: #2b2b2b;
          --accent: #e84393;
          --accent-deep: #d62976;
          --accent-soft: #33182a;
          --bubble-them: #262626;
          --shadow: 0 10px 34px rgba(0, 0, 0, 0.65);
          --bg-veil: rgba(0, 0, 0, 0.5);
          --surface-veil: rgba(10, 10, 10, 0.86);
        }
      }
      * { box-sizing: border-box; }
      html, body { height: 100%; }
      body {
        margin: 0;
        font-family: "Be Vietnam Pro", system-ui, -apple-system, "Segoe UI", sans-serif;
        background: var(--bg);
        color: var(--ink);
        -webkit-font-smoothing: antialiased;
      }
      button, input, textarea, select { font: inherit; color: inherit; }
      button { cursor: pointer; }
      button, [role="button"], select, summary, input:not([type="checkbox"], [type="radio"]) { min-height: 2.75rem; }
      :focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
      .hidden { display: none !important; }

      /* ---------- generic ---------- */
      .btn {
        display: inline-flex; align-items: center; justify-content: center; gap: 8px;
        border: 0; border-radius: 10px; padding: 0 20px; min-height: 46px;
        font-weight: 600; font-size: 15px; background: var(--accent); color: #fff;
        transition: background 0.15s ease, transform 0.1s ease;
      }
      .btn:hover { background: var(--accent-deep); }
      .btn:active { transform: scale(0.98); }
      .btn:disabled { opacity: 0.55; cursor: default; transform: none; }
      .btn.ghost { background: var(--surface-2); color: var(--ink); }
      .btn.ghost:hover { background: var(--line); }
      .btn.danger-ghost { background: transparent; color: var(--danger); border: 1px solid var(--line); }
      .btn.small { min-height: 38px; padding: 0 14px; font-size: 13.5px; border-radius: 8px; }
      .btn.block { width: 100%; }
      .field { margin-bottom: 14px; }
      .field label { display: block; font-size: 13px; font-weight: 600; margin-bottom: 6px; color: var(--ink-2); }
      .field input, .field textarea {
        width: 100%; border: 1px solid var(--line); background: var(--bg);
        border-radius: 10px; padding: 11px 14px; font-size: 15px; min-height: 46px;
      }
      .field input:focus, .field textarea:focus { border-color: var(--ink-2); outline: none; }
      .hint { font-size: 13px; color: var(--ink-2); line-height: 1.55; }
      .error-box {
        background: #fdecec; color: #8f1d1d; border-radius: 10px; padding: 10px 14px;
        font-size: 14px; margin-bottom: 14px; line-height: 1.5;
      }
      @media (prefers-color-scheme: dark) {
        .error-box { background: #3a1d1d; color: #ffb3ab; }
      }
      .ok-box {
        background: var(--accent-soft); color: var(--ink); border-radius: 10px;
        padding: 10px 14px; font-size: 14px; margin-bottom: 14px; line-height: 1.5;
      }
      .loading-box {
        display: flex; align-items: center; gap: 10px;
        background: var(--accent-soft); color: var(--ink); border-radius: 10px;
        padding: 12px 14px; font-size: 14px; margin-bottom: 14px; line-height: 1.5;
      }
      .spinner {
        width: 20px; height: 20px; flex: none; border-radius: 50%;
        border: 3px solid var(--line); border-top-color: var(--accent);
        animation: spin 0.8s linear infinite;
      }
      @keyframes spin { to { transform: rotate(360deg); } }

      /* ---------- centered screens (setup / auth) ---------- */
      .center-screen {
        min-height: 100dvh; display: flex; align-items: flex-start; justify-content: center;
        padding: 28px 16px 48px;
      }
      .card {
        width: 100%; max-width: 560px; background: var(--surface);
        border: 1px solid var(--line); border-radius: 14px; padding: 28px 24px;
      }
      .brand-row { display: flex; align-items: center; gap: 12px; margin-bottom: 6px; }
      .brand-mark {
        width: 46px; height: 46px; border-radius: 13px; background: var(--bubble-own);
        display: grid; place-items: center; flex: none;
      }
      .brand-mark svg { width: 26px; height: 26px; }
      .card h1 { font-size: 24px; font-weight: 800; margin: 0; letter-spacing: -0.01em; }
      .card h2 { font-size: 18px; font-weight: 700; margin: 26px 0 10px; }
      .card p.lead { color: var(--ink-2); line-height: 1.6; margin: 8px 0 20px; font-size: 15px; }
      .steps { margin: 0 0 6px; padding: 0; list-style: none; counter-reset: step; }
      .steps li {
        counter-increment: step; position: relative; padding: 0 0 14px 42px;
        line-height: 1.55; font-size: 14.5px; color: var(--ink);
      }
      .steps li::before {
        content: counter(step); position: absolute; left: 0; top: -2px;
        width: 28px; height: 28px; border-radius: 50%; background: var(--accent-soft);
        color: var(--accent); font-weight: 700; font-size: 14px;
        display: grid; place-items: center;
      }
      .steps b { font-weight: 700; }
      .sql-box {
        background: var(--bg); border: 1px solid var(--line); border-radius: 10px;
        padding: 14px; font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
        font-size: 12px; line-height: 1.55; white-space: pre-wrap; word-break: break-word;
        max-height: 260px; overflow: auto; color: var(--ink);
      }
      .seg-tabs { display: flex; background: var(--surface-2); border-radius: 999px; padding: 4px; margin-bottom: 20px; }
      .seg-tabs button {
        flex: 1; border: 0; background: transparent; border-radius: 999px; min-height: 40px;
        font-weight: 600; font-size: 14.5px; color: var(--ink-2);
      }
      .seg-tabs button.on { background: var(--surface); color: var(--ink); box-shadow: 0 2px 8px rgba(0,0,0,0.12); }

      /* ---------- app shell ---------- */
      .app {
        height: 100dvh; display: grid; grid-template-columns: 400px 1fr;
        max-width: 1280px; margin: 0 auto; background: var(--surface);
      }
      .sidebar {
        border-right: 1px solid var(--line); display: flex; flex-direction: column;
        min-height: 0; background: var(--surface); position: relative;
      }

      /* list header: username + compose */
      .list-head { padding: 14px 16px 4px; flex: none; }
      .list-title-row { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
      .list-title {
        border: 0; background: transparent; padding: 0; min-height: 40px;
        font-size: 21px; font-weight: 800; letter-spacing: -0.01em; color: var(--ink);
        display: inline-flex; align-items: center; gap: 5px; max-width: calc(100% - 56px);
      }
      .list-title span { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .list-title svg { width: 17px; height: 17px; flex: none; }
      .compose-btn {
        border: 0; background: transparent; width: 42px; height: 42px; min-height: 42px;
        border-radius: 50%; display: grid; place-items: center; color: var(--ink); flex: none;
      }
      .compose-btn:hover { background: var(--surface-2); }
      .compose-btn svg { width: 25px; height: 25px; }

      /* pill search */
      .search-pill {
        margin-top: 10px; display: flex; align-items: center; gap: 8px;
        background: var(--surface-2); border-radius: 999px; padding: 0 16px; min-height: 42px;
      }
      .search-pill svg { width: 17px; height: 17px; color: var(--ink-2); flex: none; }
      .search-pill input {
        flex: 1; border: 0; background: transparent; font-size: 15px; min-height: 42px; min-width: 0;
      }
      .search-pill input:focus { outline: none; }
      .search-pill:focus-within { outline: 2px solid var(--accent); outline-offset: 1px; }

      .tab-pages { flex: 1; overflow-y: auto; min-height: 0; }
      .tab-page { padding: 4px 8px 14px; }

      /* stories / notes row */
      .stories-row {
        display: flex; gap: 16px; overflow-x: auto; padding: 14px 10px 6px;
        scrollbar-width: none;
      }
      .stories-row::-webkit-scrollbar { display: none; }
      .story-item {
        border: 0; background: transparent; padding: 0; min-height: 0;
        display: flex; flex-direction: column; align-items: center; gap: 5px; width: 76px; flex: none;
      }
      .story-ring {
        width: 70px; height: 70px; border-radius: 50%; padding: 3px; background: var(--line);
        display: grid; place-items: center; position: relative;
      }
      .story-ring.hot { background: var(--ig-ring); }
      .story-ring .ring-in { background: var(--surface); border-radius: 50%; padding: 2.5px; display: grid; place-items: center; }
      .story-plus {
        position: absolute; right: 0; bottom: 0; width: 22px; height: 22px; border-radius: 50%;
        background: var(--ink); color: var(--surface); border: 2.5px solid var(--surface);
        display: grid; place-items: center; font-size: 14px; font-weight: 700; line-height: 1;
      }
      .story-item .story-name {
        font-size: 12.5px; color: var(--ink); max-width: 76px;
        white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
      }

      /* messages heading */
      .msgs-head { display: flex; align-items: baseline; justify-content: space-between; padding: 12px 10px 4px; }
      .msgs-head h2 { margin: 0; font-size: 17px; font-weight: 800; }
      .waiting-link {
        border: 0; background: transparent; min-height: 34px; padding: 0 2px;
        font-size: 14.5px; font-weight: 500; color: var(--ink-2);
        display: inline-flex; align-items: center; gap: 6px;
      }
      .waiting-link:hover { color: var(--ink); }
      .waiting-badge {
        background: var(--danger); color: #fff; font-size: 11px; font-weight: 700;
        min-width: 19px; height: 19px; border-radius: 999px; padding: 0 5px; display: grid; place-items: center;
      }

      /* floating pill bottom nav */
      .bottom-nav {
        flex: none; display: flex; align-items: center; gap: 2px;
        margin: 8px 12px calc(10px + env(safe-area-inset-bottom));
        background: var(--surface); border: 1px solid var(--line); border-radius: 999px;
        box-shadow: var(--shadow); padding: 5px;
      }
      .bottom-nav button {
        flex: 1; border: 0; background: transparent; min-height: 46px; border-radius: 999px;
        display: grid; place-items: center; color: var(--ink); position: relative; padding: 0;
      }
      .bottom-nav button.on { background: var(--surface-2); }
      .bottom-nav svg { width: 25px; height: 25px; }
      .bottom-nav .nav-avatar { display: grid; place-items: center; }
      .nav-badge {
        position: absolute; top: 3px; right: calc(50% - 19px);
        background: var(--danger); color: #fff; font-size: 10.5px; font-weight: 700;
        min-width: 18px; height: 18px; border-radius: 999px; padding: 0 5px;
        display: grid; place-items: center; border: 2px solid var(--surface);
      }
      .nav-dot {
        position: absolute; top: 6px; right: calc(50% - 15px); width: 8px; height: 8px;
        border-radius: 50%; background: var(--danger); border: 1.5px solid var(--surface);
      }

      .avatar {
        border-radius: 50%; display: grid; place-items: center; color: #fff;
        font-weight: 700; flex: none; user-select: none;
      }
      .section-title {
        font-size: 13px; font-weight: 700; color: var(--ink-2); margin: 18px 8px 6px;
      }
      .row-item {
        display: flex; align-items: center; gap: 13px; width: 100%; text-align: left;
        background: transparent; border: 0; border-radius: 12px; padding: 8px; min-height: 70px;
      }
      .row-item:hover { background: var(--bg); }
      .row-item .grow { flex: 1; min-width: 0; }
      .row-item .name { font-weight: 500; font-size: 15.5px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; display: block; }
      .row-item .sub { font-size: 14px; color: var(--ink-2); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; margin-top: 1px; display: block; }
      .row-item.unread .name { font-weight: 700; }
      .row-item.unread .sub { font-weight: 600; color: var(--ink); }
      .row-item .meta { flex: none; display: flex; align-items: center; padding-left: 6px; }
      .unread-dot { width: 9px; height: 9px; border-radius: 50%; background: var(--blue); flex: none; }
      .row-actions { display: flex; gap: 8px; flex: none; }
      .empty-note { text-align: center; color: var(--ink-2); padding: 34px 22px; line-height: 1.65; font-size: 14.5px; }
      .empty-note .big { font-size: 34px; display: block; margin-bottom: 8px; }
      .search-wrap { padding: 8px 4px; position: sticky; top: 0; background: var(--surface); z-index: 2; }
      .search-wrap input {
        width: 100%; border: 0; background: var(--surface-2); border-radius: 999px;
        padding: 11px 18px; font-size: 15px; min-height: 44px;
      }
      .search-wrap input:focus { outline: 2px solid var(--accent); }

      /* ---------- chat pane ---------- */
      .chat-pane { display: flex; flex-direction: column; min-width: 0; min-height: 0; background: var(--surface); position: relative; }
      .chat-empty {
        flex: 1; display: grid; place-items: center; text-align: center; color: var(--ink-2);
        padding: 30px; line-height: 1.7;
      }
      .chat-empty .plane-ring {
        width: 92px; height: 92px; border: 2px solid var(--ink); border-radius: 50%;
        display: grid; place-items: center; margin: 0 auto 16px; color: var(--ink);
      }
      .chat-empty .plane-ring svg { width: 44px; height: 44px; }
      .chat-empty h3 { color: var(--ink); margin: 0 0 4px; font-size: 19px; }
      .chat-head {
        display: flex; align-items: center; gap: 8px; padding: 10px 12px;
        background: var(--surface); flex: none; z-index: 3;
      }
      .peer-id {
        flex: 1; min-width: 0; border: 0; background: transparent; min-height: 48px;
        display: flex; align-items: center; gap: 10px; text-align: left; padding: 2px 4px; border-radius: 12px;
      }
      .peer-id .who { min-width: 0; }
      .peer-id .who b { display: block; font-size: 16px; font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .peer-id .who span { font-size: 13px; color: var(--ink-2); display: block; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .head-actions { display: flex; gap: 8px; flex: none; }
      .circle-btn {
        border: 1px solid var(--line); background: var(--surface); width: 42px; height: 42px; min-height: 42px;
        border-radius: 50%; display: grid; place-items: center; flex: none; color: var(--ink);
        box-shadow: 0 2px 8px rgba(10,10,10,0.06);
      }
      .circle-btn:hover { background: var(--surface-2); }
      .circle-btn svg { width: 21px; height: 21px; }
      .icon-btn {
        border: 0; background: transparent; width: 42px; height: 42px; min-height: 42px;
        border-radius: 50%; display: grid; place-items: center; flex: none; color: var(--ink);
      }
      .icon-btn:hover { background: var(--surface-2); }
      .icon-btn svg { width: 22px; height: 22px; }
      .back-btn { display: none; }

      .find-bar {
        display: flex; gap: 8px; align-items: center; padding: 8px 12px;
        border-bottom: 1px solid var(--line); background: var(--surface); flex: none;
      }
      .find-bar input {
        flex: 1; border: 0; background: var(--surface-2); border-radius: 999px;
        padding: 9px 16px; font-size: 14.5px; min-height: 40px; min-width: 0;
      }
      .find-bar input:focus { outline: 2px solid var(--accent); }

      .messages {
        flex: 1; overflow-y: auto; padding: 14px 14px 8px; min-height: 0;
        display: flex; flex-direction: column; gap: 2px;
      }

      /* ---------- ảnh nền đoạn chat (phủ sau tin nhắn) ---------- */
      #chat-main { position: relative; }
      .chat-bg {
        position: absolute; inset: 0; z-index: 0; display: none;
        background-size: cover; background-position: center; background-repeat: no-repeat;
      }
      .chat-bg::after { content: ""; position: absolute; inset: 0; background: var(--bg-veil); }
      .chat-pane.has-bg .chat-bg { display: block; }
      #chat-main > .chat-head, #chat-main > .find-bar, #chat-main > .messages,
      #chat-main > .suggest-row, #chat-main > .composer, #chat-main > .rec-bar,
      #chat-main > .sticker-tray { position: relative; z-index: 1; }
      .chat-pane.has-bg .chat-head,
      .chat-pane.has-bg .find-bar { background: var(--surface-veil); }
      .chat-pane.has-bg .suggest-row,
      .chat-pane.has-bg .composer { background: transparent; }
      .chat-pane.has-bg .day-sep span {
        background: var(--surface-veil); padding: 3px 11px; border-radius: 999px;
      }
      .chat-pane.has-bg .msg-time,
      .chat-pane.has-bg .seen-note {
        color: var(--ink);
        text-shadow: 0 1px 8px var(--bg), 0 0 3px var(--bg);
      }
      .chat-pane.has-bg .empty-note {
        background: var(--surface-veil); border-radius: 14px;
      }
      .day-sep { text-align: center; margin: 14px 0 10px; }
      .day-sep span { color: var(--ink-2); font-size: 12px; font-weight: 600; }
      .msg-row { display: flex; align-items: flex-end; gap: 7px; margin-top: 2px; }
      .msg-row.mine { justify-content: flex-end; }
      .msg-row:not(.grouped) { margin-top: 12px; }
      .msg-row .msg-avatar { width: 28px; flex: none; display: grid; place-items: end; }
      .bubble {
        max-width: min(72%, 520px); padding: 9px 14px; border-radius: 22px;
        font-size: 15.5px; line-height: 1.45; white-space: pre-wrap; word-break: break-word;
        background: var(--bubble-them); color: var(--ink);
      }
      .msg-row.mine .bubble { background: var(--bubble-own); color: #fff; }
      .bubble.found { outline: 2.5px solid var(--blue); outline-offset: 1px; }
      .msg-stack { display: flex; flex-direction: column; max-width: 100%; }
      .msg-row.mine .msg-stack { align-items: flex-end; }
      .msg-time { font-size: 11px; color: var(--ink-2); margin: 3px 4px 0; }
      .seen-note { font-size: 11.5px; color: var(--ink-2); text-align: right; margin: 4px 6px 0; }
      .sticker-msg { line-height: 1; padding: 2px 0; }
      .sticker-msg .stk-emoji { font-size: 76px; line-height: 1.15; display: block; }
      .sticker-msg .stk-svg { width: 96px; height: 96px; display: block; }
      .sticker-msg .stk-svg svg { width: 100%; height: 100%; display: block; }

      /* suggestion row (TikTok-style auto suggest) */
      .suggest-row {
        flex: none; display: flex; align-items: center; gap: 10px; overflow-x: auto;
        padding: 8px 14px 2px; scrollbar-width: none; background: var(--surface);
      }
      .suggest-row::-webkit-scrollbar { display: none; }
      .suggest-row .suggest-label { font-size: 12.5px; color: var(--ink-2); flex: none; font-weight: 600; }
      .suggest-chip {
        border: 0; background: transparent; min-height: 0; padding: 2px; border-radius: 14px; flex: none;
        display: grid; place-items: center; transition: transform 0.1s ease;
      }
      .suggest-chip:hover { background: var(--surface-2); }
      .suggest-chip:active { transform: scale(0.88); }
      .suggest-chip .stk-emoji { font-size: 38px; line-height: 1.15; }
      .suggest-chip .stk-svg { width: 44px; height: 44px; display: block; }
      .suggest-chip .stk-svg svg { width: 100%; height: 100%; display: block; }

      /* composer pill */
      .composer { padding: 8px 12px calc(10px + env(safe-area-inset-bottom)); flex: none; background: var(--surface); }
      .composer-pill {
        display: flex; align-items: flex-end; gap: 2px;
        background: var(--surface-2); border-radius: 999px; padding: 4px;
      }
      .cam-btn {
        width: 40px; height: 40px; min-height: 40px; border-radius: 50%; border: 0; flex: none;
        background: var(--accent); color: #fff; display: grid; place-items: center;
      }
      .cam-btn svg { width: 21px; height: 21px; }
      .composer-pill textarea {
        flex: 1; border: 0; background: transparent; padding: 10px 6px 10px 10px;
        font-size: 15.5px; resize: none; max-height: 110px; min-height: 40px; line-height: 1.4; min-width: 0;
      }
      .composer-pill textarea:focus { outline: none; }
      .composer-icons { display: flex; align-items: center; flex: none; }
      .composer-icons button {
        border: 0; background: transparent; width: 38px; height: 40px; min-height: 40px;
        display: grid; place-items: center; color: var(--ink); border-radius: 50%; padding: 0;
      }
      .composer-icons button:hover { background: var(--line); }
      .composer-icons button.on { color: var(--accent); }
      .composer-icons svg { width: 23px; height: 23px; }
      .composer.typing .composer-icons .hide-when-typing { display: none; }
      .send-btn {
        border: 0; background: transparent; color: var(--accent); font-weight: 700; font-size: 15px;
        min-height: 40px; padding: 0 12px; flex: none; border-radius: 999px;
      }
      .send-btn:disabled { color: var(--ink-2); opacity: 0.6; }

      /* sticker tray */
      .sticker-tray {
        flex: none; background: var(--surface); border-top: 1px solid var(--line);
        max-height: 292px; display: flex; flex-direction: column;
        animation: trayUp 0.2s ease;
      }
      @keyframes trayUp { from { transform: translateY(24px); opacity: 0.4; } to { transform: translateY(0); opacity: 1; } }
      .tray-head {
        display: flex; align-items: center; justify-content: space-between;
        padding: 10px 16px 4px; font-weight: 700; font-size: 14.5px;
      }
      .tray-head button { border: 0; background: transparent; min-height: 34px; color: var(--ink-2); font-size: 13.5px; font-weight: 600; }
      .tray-note { padding: 0 16px 6px; font-size: 12.5px; color: var(--ink-2); }
      .tray-grid {
        overflow-y: auto; display: grid; grid-template-columns: repeat(auto-fill, minmax(58px, 1fr));
        gap: 4px; padding: 6px 12px 16px;
      }
      .tray-item {
        border: 0; background: transparent; min-height: 58px; border-radius: 14px;
        display: grid; place-items: center; padding: 4px; transition: transform 0.1s ease;
      }
      .tray-item:hover { background: var(--surface-2); }
      .tray-item:active { transform: scale(0.88); }
      .tray-item .stk-emoji { font-size: 40px; line-height: 1.15; }
      .tray-item .stk-svg { width: 50px; height: 50px; display: block; }
      .tray-item .stk-svg svg { width: 100%; height: 100%; display: block; }

      /* meme stickers + tray search/chips (TikTok style) */
      .stk-meme {
        display: flex; flex-direction: column; align-items: center; justify-content: center;
        width: 100%; height: 100%; border-radius: 12px; overflow: hidden; position: relative;
      }
      .stk-meme .stk-meme-e { line-height: 1.1; }
      .stk-meme .stk-meme-cap {
        position: absolute; left: 0; right: 0; bottom: 0;
        background: rgba(0,0,0,0.5); color: #fff; font-size: 11px; font-weight: 700;
        padding: 3px 4px; text-align: center; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
      }
      .tray-item .stk-meme .stk-meme-e { font-size: 38px; }
      .suggest-chip .stk-meme { width: 66px; height: 66px; border-radius: 10px; flex: none; }
      .suggest-chip .stk-meme .stk-meme-e { font-size: 30px; }
      .sticker-msg .stk-meme { width: 132px; height: 132px; border-radius: 16px; }
      .sticker-msg .stk-meme .stk-meme-e { font-size: 58px; }
      .sticker-msg .stk-meme .stk-meme-cap { font-size: 13px; padding: 5px 6px; }
      .shared-grid .cell .stk-meme { border-radius: 0; }
      .shared-grid .cell .stk-meme .stk-meme-e { font-size: 34px; }
      .sticker-tray { max-height: 52dvh; }
      .tray-search {
        display: flex; align-items: center; gap: 8px; margin: 12px 14px 4px;
        background: var(--surface-2); border-radius: 10px; padding: 0 6px 0 14px; min-height: 44px;
      }
      .tray-search svg { width: 18px; height: 18px; color: var(--ink-2); flex: none; }
      .tray-search input { flex: 1; border: 0; background: transparent; font-size: 15px; min-height: 44px; min-width: 0; }
      .tray-search input:focus { outline: none; }
      .tray-search button { border: 0; background: transparent; min-height: 36px; color: var(--ink-2); font-size: 13.5px; font-weight: 600; padding: 0 8px; flex: none; }
      .tray-chips { display: flex; gap: 8px; overflow-x: auto; padding: 10px 14px 4px; scrollbar-width: none; flex: none; }
      .tray-chips::-webkit-scrollbar { display: none; }
      .tray-chip {
        border: 0; background: var(--surface-2); color: var(--ink-2); border-radius: 9px;
        padding: 0 16px; min-height: 38px; font-size: 14.5px; font-weight: 600; flex: none;
      }
      .tray-chip.on { background: var(--accent-soft); color: var(--accent); }
      .tray-grid.meme-grid { grid-template-columns: repeat(auto-fill, minmax(76px, 1fr)); }
      .tray-grid .tray-item { aspect-ratio: 1; }
      /* custom (uploaded) stickers */
      .sticker-msg .stk-img { width: 128px; height: 128px; object-fit: cover; border-radius: 16px; display: block; }
      .tray-item .tray-img { width: 100%; height: 100%; object-fit: cover; border-radius: 12px; display: block; }
      .suggest-chip .suggest-img { width: 56px; height: 56px; object-fit: cover; border-radius: 10px; display: block; }
      .shared-grid .cell img.cell-img { width: 100%; height: 100%; object-fit: cover; display: block; }
      .tray-add { padding: 10px 14px 0; flex: none; }
      .tray-add-form { padding-top: 10px; }
      .tray-add-form .field { margin-bottom: 10px; }

      /* ---------- chat info panel ---------- */
      .chat-info {
        position: absolute; inset: 0; background: var(--surface); z-index: 20;
        overflow-y: auto; padding: 12px 18px 34px;
        animation: trayUp 0.18s ease;
      }
      .chat-info .info-top { display: flex; align-items: center; }
      .info-hero { text-align: center; padding: 12px 0 4px; }
      .info-hero .avatar { margin: 0 auto 10px; }
      .info-hero h3 { margin: 0; font-size: 21px; font-weight: 800; }
      .info-hero p { margin: 3px 0 0; color: var(--ink-2); font-size: 14px; }
      .info-actions { display: flex; justify-content: center; gap: 8px; padding: 18px 0 6px; }
      .info-action {
        border: 0; background: transparent; min-height: 0; width: 76px; padding: 0;
        display: flex; flex-direction: column; align-items: center; gap: 6px;
        font-size: 12.5px; color: var(--ink);
      }
      .info-action .ic {
        width: 52px; height: 52px; border-radius: 50%; background: var(--surface-2);
        display: grid; place-items: center;
      }
      .info-action svg { width: 24px; height: 24px; }
      .info-action span { max-width: 76px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .info-menu { margin-top: 14px; }
      .info-row {
        display: flex; align-items: center; gap: 14px; width: 100%; text-align: left;
        border: 0; background: transparent; padding: 13px 2px; min-height: 54px; border-radius: 10px;
      }
      .info-row:hover { background: var(--bg); }
      .info-row .ic { width: 30px; display: grid; place-items: center; flex: none; color: var(--ink); }
      .info-row .ic svg { width: 24px; height: 24px; }
      .info-row .grow { flex: 1; min-width: 0; }
      .info-row .t { font-size: 15.5px; display: block; }
      .info-row .s { font-size: 13px; color: var(--ink-2); display: block; margin-top: 1px; }
      .info-row .chev { color: var(--ink-2); flex: none; }
      .info-row .chev svg { width: 18px; height: 18px; display: block; }
      .shared-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; margin-top: 8px; }
      .shared-grid .cell {
        aspect-ratio: 1; background: var(--surface-2); border-radius: 10px;
        display: grid; place-items: center; overflow: hidden;
      }
      .shared-grid .cell .stk-emoji { font-size: 40px; }
      .shared-grid .cell .stk-svg { width: 56px; height: 56px; display: block; }
      .shared-grid .cell .stk-svg svg { width: 100%; height: 100%; display: block; }

      /* ---------- profile tab ---------- */
      .profile-card { text-align: center; padding: 22px 10px 8px; }
      .profile-card .avatar { margin: 0 auto 10px; }
      .profile-card h3 { margin: 0; font-size: 20px; }
      .profile-card p { margin: 4px 0 0; color: var(--ink-2); font-size: 14px; }
      .handle-box {
        margin: 16px 4px; background: var(--bg); border: 1px dashed var(--line);
        border-radius: 12px; padding: 12px 14px; font-size: 14px; line-height: 1.6; color: var(--ink-2);
      }
      .handle-box b { color: var(--ink); }
      .menu-list { display: flex; flex-direction: column; gap: 8px; padding: 4px; }

      /* ---------- media trong tin nhắn ---------- */
      .msg-photo { max-width: min(260px, 68vw); max-height: 340px; border-radius: 18px; display: block; object-fit: cover; }
      .msg-video { max-width: min(280px, 72vw); border-radius: 18px; display: block; background: #000; }
      .audio-msg { display: flex; align-items: center; gap: 10px; min-width: 190px; }
      .audio-play {
        width: 38px; height: 38px; min-height: 38px; border-radius: 50%; border: 0;
        background: var(--accent); color: #fff; display: grid; place-items: center; flex: none;
      }
      .msg-row.mine .audio-play { background: rgba(255, 255, 255, 0.28); }
      .audio-play svg { width: 18px; height: 18px; }
      .audio-dur { font-size: 13px; font-variant-numeric: tabular-nums; }
      .audio-wave { flex: 1; height: 4px; border-radius: 2px; background: var(--line); overflow: hidden; }
      .audio-wave i { display: block; height: 100%; width: 0%; background: var(--accent); }
      .msg-row.mine .audio-wave i { background: #fff; }
      .bubble.audio-bubble { padding: 7px 12px 7px 8px; }
      img.avatar { object-fit: cover; }

      /* ---------- cảm xúc tin nhắn ---------- */
      .react-bar { display: flex; flex-wrap: wrap; gap: 4px; margin: 3px 2px 0; }
      .msg-row.mine .react-bar { justify-content: flex-end; }
      .react-chip {
        border: 1px solid var(--line); background: var(--surface); border-radius: 999px;
        min-height: 24px; padding: 0 7px; font-size: 12.5px;
        display: inline-flex; align-items: center; gap: 3px;
      }
      .react-chip.mine { background: var(--accent-soft); border-color: var(--accent); }
      .react-btn {
        border: 0; background: transparent; width: 30px; height: 30px; min-height: 30px;
        border-radius: 50%; display: grid; place-items: center; color: var(--ink-2);
        opacity: 0; flex: none; align-self: center; padding: 0;
      }
      .msg-row:hover .react-btn, .msg-row:focus-within .react-btn { opacity: 1; }
      @media (hover: none) { .react-btn { opacity: 0.55; } }
      .react-btn svg { width: 17px; height: 17px; }
      .react-picker {
        position: fixed; z-index: 80; display: flex; gap: 2px; background: var(--surface);
        border: 1px solid var(--line); border-radius: 999px; box-shadow: var(--shadow); padding: 5px 7px;
      }
      .react-picker button {
        border: 0; background: transparent; font-size: 24px; min-height: 40px; width: 40px;
        border-radius: 50%; display: grid; place-items: center; transition: transform 0.1s ease; padding: 0;
      }
      .react-picker button:hover { transform: scale(1.25); background: var(--surface-2); }

      /* ---------- thanh ghi âm ---------- */
      .rec-bar {
        flex: none; display: flex; align-items: center; gap: 10px;
        padding: 10px 14px calc(10px + env(safe-area-inset-bottom));
        background: var(--surface); border-top: 1px solid var(--line);
      }
      .rec-dot { width: 12px; height: 12px; border-radius: 50%; background: var(--danger); animation: recPulse 1s ease infinite; flex: none; }
      @keyframes recPulse { 50% { opacity: 0.35; } }
      .rec-time { font-variant-numeric: tabular-nums; font-weight: 600; font-size: 15px; }
      .rec-bar .grow { flex: 1; font-size: 13px; color: var(--ink-2); }

      /* ---------- bảng chọn màu đoạn chat ---------- */
      .swatch-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(52px, 1fr)); gap: 10px; padding: 12px 0 4px; }
      .swatch { border: 3px solid transparent; border-radius: 50%; width: 52px; height: 52px; min-height: 52px; padding: 0; justify-self: center; }
      .swatch.on { border-color: var(--ink); }
      .swatch.default { background: var(--bubble-own); }
      .theme-preview {
        display: flex; flex-direction: column; gap: 6px; padding: 12px;
        background: var(--bg); border: 1px solid var(--line); border-radius: 14px; margin-top: 12px;
      }
      .theme-preview .pv-them { align-self: flex-start; background: var(--bubble-them); }
      .theme-preview .pv-mine { align-self: flex-end; background: var(--bubble-own); color: #fff; }
      .theme-preview .bubble { max-width: 80%; }

      /* ---------- bảng chọn ảnh nền đoạn chat ---------- */
      .bg-preview {
        height: 190px; border-radius: 14px; margin-top: 12px; overflow: hidden;
        border: 1px solid var(--line); background: var(--surface-2);
        display: grid; place-items: center; color: var(--ink-2); font-size: 13.5px; text-align: center; padding: 12px;
      }
      .bg-preview img { width: 100%; height: 100%; object-fit: cover; display: block; }
      .bg-actions { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px; }

      /* ---------- gọi thoại / video ---------- */
      .call-screen { position: fixed; inset: 0; z-index: 90; background: #111; color: #fff; display: flex; flex-direction: column; }
      .call-remote { flex: 1; position: relative; min-height: 0; display: grid; place-items: center; overflow: hidden; }
      .call-remote video.call-remote-video { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
      .call-local {
        position: absolute; right: 14px; bottom: 14px; width: 104px; height: 140px;
        object-fit: cover; border-radius: 14px; border: 2px solid rgba(255, 255, 255, 0.5);
        background: #000; z-index: 2;
      }
      .call-who { text-align: center; z-index: 1; padding: 20px; }
      .call-who .avatar { margin: 0 auto 12px; }
      .call-who h3 { margin: 0; font-size: 24px; }
      .call-who p { margin: 6px 0 0; color: #cfcfcf; font-size: 15px; }
      .call-who.mini { position: absolute; top: 10px; left: 0; right: 0; padding: 8px; z-index: 3; }
      .call-who.mini .avatar, .call-who.mini h3 { display: none; }
      .call-who.mini p { background: rgba(0, 0, 0, 0.45); display: inline-block; padding: 4px 12px; border-radius: 999px; margin: 0; }
      .call-actions { flex: none; display: flex; justify-content: center; gap: 22px; padding: 26px 16px calc(30px + env(safe-area-inset-bottom)); }
      .call-act { display: flex; flex-direction: column; align-items: center; gap: 6px; font-size: 12px; color: #eee; border: 0; background: transparent; min-height: 0; }
      .call-act .ic { width: 60px; height: 60px; border-radius: 50%; display: grid; place-items: center; background: rgba(255, 255, 255, 0.16); color: #fff; }
      .call-act .ic svg { width: 27px; height: 27px; }
      .call-act.end .ic { background: var(--danger); }
      .call-act.accept .ic { background: #2fbf71; }
      .call-act.off .ic { background: #fff; color: #111; }

      /* ---------- bảng chọn gửi media ---------- */
      .sheet-mask { position: fixed; inset: 0; z-index: 70; background: rgba(0, 0, 0, 0.45); display: flex; align-items: flex-end; justify-content: center; }
      .sheet {
        background: var(--surface); color: var(--ink); width: 100%; max-width: 480px;
        border-radius: 18px 18px 0 0; padding: 10px 14px calc(16px + env(safe-area-inset-bottom));
        animation: trayUp 0.18s ease;
      }
      .sheet button.sheet-item {
        display: flex; align-items: center; gap: 13px; width: 100%; border: 0; background: transparent;
        padding: 13px 6px; min-height: 54px; font-size: 16px; text-align: left; border-radius: 10px; color: var(--ink);
      }
      .sheet button.sheet-item:hover { background: var(--bg); }
      .sheet button.sheet-item svg { width: 24px; height: 24px; flex: none; }

      /* ---------- toast ---------- */
      .toast {
        position: fixed; left: 50%; bottom: calc(24px + env(safe-area-inset-bottom));
        transform: translateX(-50%) translateY(20px); background: var(--ink); color: var(--bg);
        padding: 11px 18px; border-radius: 999px; font-size: 14px; font-weight: 500;
        opacity: 0; pointer-events: none; transition: opacity 0.2s ease, transform 0.2s ease;
        z-index: 60; max-width: calc(100vw - 32px); text-align: center; box-shadow: var(--shadow);
      }
      .toast.show { opacity: 1; transform: translateX(-50%) translateY(0); }

      /* ---------- mảng xã hội: feed / story / tin nổi bật ---------- */
      .feed-newpost {
        display: flex; align-items: center; gap: 10px; width: 100%; text-align: left;
        border: 0; background: transparent; padding: 10px 8px 2px; min-height: 56px; border-radius: 12px;
      }
      .feed-newpost:hover { background: var(--bg); }
      .feed-newpost .np-text { flex: 1; color: var(--ink-2); font-size: 15px; }
      .feed-newpost .np-plus {
        width: 36px; height: 36px; border-radius: 50%; background: var(--accent); color: #fff;
        display: grid; place-items: center; flex: none; font-size: 20px; font-weight: 600;
      }
      .post-card { border-top: 1px solid var(--line); padding: 12px 0 14px; margin-top: 10px; }
      .post-head { display: flex; align-items: center; gap: 10px; padding: 0 8px 10px; }
      .post-head .grow { flex: 1; min-width: 0; }
      .post-head .name { font-weight: 700; font-size: 15px; display: block; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .post-head .time { font-size: 12.5px; color: var(--ink-2); display: block; }
      .post-media { display: flex; overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none; background: #000; }
      .post-media::-webkit-scrollbar { display: none; }
      .post-media img, .post-media video {
        width: 100%; flex: none; scroll-snap-align: center; max-height: 520px; object-fit: cover; display: block; background: #000;
      }
      .post-media video { object-fit: contain; }
      .post-dots { display: flex; justify-content: center; gap: 5px; padding-top: 8px; }
      .post-dots i { width: 6px; height: 6px; border-radius: 50%; background: var(--line); }
      .post-dots i.on { background: var(--blue); }
      .post-actions { display: flex; align-items: center; gap: 4px; padding: 6px 2px 0; }
      .post-act {
        border: 0; background: transparent; min-height: 42px; padding: 0 8px; border-radius: 10px;
        display: inline-flex; align-items: center; gap: 6px; color: var(--ink); font-size: 14px; font-weight: 600;
      }
      .post-act svg { width: 25px; height: 25px; }
      .post-act.liked { color: var(--danger); }
      .post-act.liked svg path { fill: var(--danger); stroke: var(--danger); }
      .post-caption { padding: 2px 10px 0; font-size: 14.5px; line-height: 1.5; }
      .post-caption b { font-weight: 700; }
      .post-comments-link {
        border: 0; background: transparent; color: var(--ink-2); font-size: 14px;
        padding: 4px 10px 0; min-height: 32px; text-align: left; display: block;
      }
      /* lớp phủ toàn màn hình dùng cho soạn bài / trang cá nhân bạn bè */
      .social-overlay {
        position: fixed; inset: 0; z-index: 85; background: var(--surface); color: var(--ink);
        overflow-y: auto; animation: trayUp 0.18s ease;
      }
      .social-overlay .so-head {
        position: sticky; top: 0; z-index: 2; display: flex; align-items: center; gap: 10px;
        padding: 10px 12px; background: var(--surface); border-bottom: 1px solid var(--line);
      }
      .social-overlay .so-head h3 { margin: 0; font-size: 17px; flex: 1; }
      .so-body { padding: 14px 16px calc(28px + env(safe-area-inset-bottom)); max-width: 560px; margin: 0 auto; }
      .picked-media { display: flex; gap: 8px; flex-wrap: wrap; margin: 10px 0; }
      .picked-media img, .picked-media video { width: 84px; height: 84px; object-fit: cover; border-radius: 10px; background: #000; }
      .comment-row { display: flex; gap: 10px; padding: 10px 0; align-items: flex-start; }
      .comment-row .grow { flex: 1; min-width: 0; font-size: 14.5px; line-height: 1.5; }
      .comment-row .grow b { font-weight: 700; }
      .comment-row .time { font-size: 12px; color: var(--ink-2); display: block; margin-top: 2px; }
      .comment-form { display: flex; gap: 8px; align-items: center; padding-top: 10px; }
      .comment-form input {
        flex: 1; border: 1px solid var(--line); background: var(--bg); border-radius: 999px;
        padding: 10px 16px; font-size: 15px; min-height: 44px; min-width: 0;
      }
      /* tin nhắn chia sẻ bài viết trong đoạn chat */
      .shared-post-card {
        display: flex; gap: 10px; align-items: center; text-align: left; width: min(280px, 72vw);
        border: 1px solid var(--line); background: var(--surface); color: var(--ink);
        border-radius: 16px; padding: 8px; min-height: 0;
      }
      .shared-post-card img, .shared-post-card video { width: 62px; height: 62px; object-fit: cover; border-radius: 10px; flex: none; background: #000; }
      .shared-post-card .sp-noimg {
        width: 62px; height: 62px; border-radius: 10px; flex: none; background: var(--accent-soft);
        display: grid; place-items: center; color: var(--accent); font-size: 24px;
      }
      .shared-post-card .grow { flex: 1; min-width: 0; }
      .shared-post-card .t { font-weight: 700; font-size: 13.5px; display: block; }
      .shared-post-card .s { font-size: 13px; color: var(--ink-2); display: block; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      /* ---------- xem story toàn màn hình ---------- */
      .story-viewer { position: fixed; inset: 0; z-index: 95; background: #000; color: #fff; display: flex; flex-direction: column; }
      .story-viewer .sv-media { position: absolute; inset: 0; display: grid; place-items: center; }
      .story-viewer .sv-media img, .story-viewer .sv-media video { width: 100%; height: 100%; object-fit: contain; }
      .story-viewer .sv-top { position: relative; z-index: 2; padding: calc(10px + env(safe-area-inset-top)) 12px 0; background: linear-gradient(rgba(0,0,0,0.45), transparent); }
      .sv-progress { display: flex; gap: 4px; }
      .sv-progress .seg { flex: 1; height: 3px; border-radius: 2px; background: rgba(255,255,255,0.35); overflow: hidden; }
      .sv-progress .seg i { display: block; height: 100%; width: 0%; background: #fff; }
      .sv-progress .seg.done i { width: 100%; }
      .sv-user { display: flex; align-items: center; gap: 9px; padding: 10px 2px 14px; }
      .sv-user .grow { flex: 1; min-width: 0; }
      .sv-user .name { font-weight: 700; font-size: 15px; text-shadow: 0 1px 6px rgba(0,0,0,0.6); }
      .sv-user .time { color: rgba(255,255,255,0.75); font-size: 13.5px; margin-left: 8px; font-weight: 400; }
      .sv-close { border: 0; background: transparent; color: #fff; width: 40px; height: 40px; min-height: 40px; display: grid; place-items: center; }
      .sv-close svg { width: 26px; height: 26px; }
      .sv-tap { position: absolute; top: 0; bottom: 0; width: 32%; z-index: 1; border: 0; background: transparent; min-height: 0; }
      .sv-tap.prev { left: 0; } .sv-tap.next { right: 0; }
      .sv-bottom {
        position: relative; z-index: 2; margin-top: auto; display: flex; align-items: flex-end; justify-content: space-around;
        padding: 12px 8px calc(16px + env(safe-area-inset-bottom)); background: linear-gradient(transparent, rgba(0,0,0,0.55));
      }
      .sv-act {
        border: 0; background: transparent; color: #fff; min-height: 0; padding: 4px 8px;
        display: flex; flex-direction: column; align-items: center; gap: 5px; font-size: 12.5px; font-weight: 600;
      }
      .sv-act svg { width: 27px; height: 27px; }
      .sv-viewers { display: flex; flex-direction: column; align-items: center; gap: 5px; font-size: 12.5px; font-weight: 600; }
      .sv-viewers .faces { display: flex; }
      .sv-viewers .faces .avatar, .sv-viewers .faces img.avatar { border: 2px solid #000; margin-left: -8px; }
      .sv-viewers .faces > :first-child { margin-left: 0; }
      /* ---------- tạo story: lưới "Thêm vào tin" ---------- */
      .story-create { position: fixed; inset: 0; z-index: 90; background: #000; color: #fff; overflow-y: auto; }
      .story-create .sc-head { display: flex; align-items: center; padding: calc(12px + env(safe-area-inset-top)) 14px 10px; }
      .story-create .sc-head h3 { margin: 0; flex: 1; text-align: center; font-size: 18px; }
      .story-create .sc-sub { padding: 6px 14px 10px; font-weight: 700; font-size: 16px; }
      .sc-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 3px; padding: 0 0 calc(20px + env(safe-area-inset-bottom)); }
      .sc-cell { border: 0; padding: 0; min-height: 0; aspect-ratio: 3/4; background: #1c1c1e; position: relative; overflow: hidden; }
      .sc-cell img, .sc-cell video { width: 100%; height: 100%; object-fit: cover; display: block; }
      .sc-cell.cam { display: grid; place-items: center; color: #fff; }
      .sc-cell.cam svg { width: 44px; height: 44px; }
      .sc-cell .vid-badge {
        position: absolute; right: 6px; bottom: 6px; background: rgba(0,0,0,0.6); color: #fff;
        font-size: 11px; font-weight: 700; border-radius: 6px; padding: 2px 6px;
      }
      /* ---------- trang cá nhân kiểu Instagram ---------- */
      .ig-head { display: flex; align-items: center; gap: 22px; padding: 18px 10px 6px; }
      .ig-stats { flex: 1; display: flex; justify-content: space-around; text-align: center; }
      .ig-stats .n { font-size: 18px; font-weight: 800; display: block; }
      .ig-stats .l { font-size: 13.5px; color: var(--ink); display: block; }
      .ig-name { padding: 2px 10px 0; }
      .ig-name b { font-size: 15px; }
      .ig-name .u { color: var(--ink-2); font-size: 14px; }
      .hl-row { display: flex; gap: 16px; overflow-x: auto; padding: 16px 10px 6px; scrollbar-width: none; }
      .hl-row::-webkit-scrollbar { display: none; }
      .hl-item { border: 0; background: transparent; padding: 0; min-height: 0; display: flex; flex-direction: column; align-items: center; gap: 5px; width: 72px; flex: none; }
      .hl-ring { width: 66px; height: 66px; border-radius: 50%; padding: 3px; background: var(--line); display: grid; place-items: center; }
      .hl-ring img, .hl-ring video { width: 58px; height: 58px; border-radius: 50%; object-fit: cover; display: block; background: var(--surface-2); }
      .hl-ring .hl-plus { font-size: 30px; font-weight: 300; color: var(--ink); line-height: 1; }
      .hl-ring .hl-cover-txt { width: 58px; height: 58px; border-radius: 50%; background: var(--accent-soft); color: var(--accent); display: grid; place-items: center; font-size: 22px; }
      .hl-item .hl-name { font-size: 12.5px; max-width: 72px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .post-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 3px; margin-top: 14px; }
      .post-grid .cell { border: 0; padding: 0; min-height: 0; aspect-ratio: 1; position: relative; background: var(--surface-2); overflow: hidden; }
      .post-grid .cell img, .post-grid .cell video { width: 100%; height: 100%; object-fit: cover; display: block; }
      .post-grid .cell .vid-badge {
        position: absolute; top: 6px; right: 6px; color: #fff; filter: drop-shadow(0 1px 3px rgba(0,0,0,0.7));
      }
      .post-grid .cell .vid-badge svg { width: 20px; height: 20px; display: block; }
      .post-grid .cell .txt-cell {
        position: absolute; inset: 0; display: grid; place-items: center; padding: 10px;
        font-size: 13px; line-height: 1.45; text-align: center; color: var(--ink);
        display: -webkit-box; -webkit-line-clamp: 4; -webkit-box-orient: vertical; overflow: hidden;
      }

      /* ---------- ảnh bìa trang cá nhân ---------- */
      .ig-cover { position: relative; height: 158px; background: var(--surface-2); overflow: hidden; margin: -4px -8px 0; }
      .ig-cover img { width: 100%; height: 100%; object-fit: cover; display: block; }
      .ig-cover .cover-empty {
        width: 100%; height: 100%; display: grid; place-items: center; color: var(--ink-2);
        background: linear-gradient(120deg, var(--accent-soft), var(--surface-2)); font-size: 13.5px;
      }
      .cover-btn {
        position: absolute; right: 10px; bottom: 10px; border: 0; border-radius: 999px;
        background: rgba(0,0,0,0.55); color: #fff; min-height: 36px; padding: 0 14px;
        display: inline-flex; align-items: center; gap: 7px; font-size: 13.5px; font-weight: 600;
      }
      .cover-btn svg { width: 17px; height: 17px; }
      .friend-lock-note {
        display: flex; gap: 10px; align-items: center; background: var(--bg); border: 1px solid var(--line);
        border-radius: 12px; padding: 12px 14px; font-size: 14px; color: var(--ink-2); line-height: 1.55; margin: 0 4px;
      }
      /* ---------- trình cắt ảnh ---------- */
      .crop-overlay { position: fixed; inset: 0; z-index: 120; background: #000; color: #fff; display: flex; flex-direction: column; }
      .crop-head { display: flex; align-items: center; gap: 8px; padding: calc(10px + env(safe-area-inset-top)) 12px 8px; }
      .crop-head h3 { margin: 0; font-size: 17px; flex: 1; text-align: center; }
      .crop-head button { border: 0; background: transparent; color: #fff; min-height: 40px; padding: 0 10px; font-size: 15px; font-weight: 600; }
      .crop-head button.go { color: var(--blue); }
      .crop-mid { flex: 1; display: grid; place-items: center; min-height: 0; padding: 6px 0; }
      .crop-stage { position: relative; overflow: hidden; background: #141414; touch-action: none; border-radius: 4px; box-shadow: 0 0 0 999px rgba(0,0,0,0.001); }
      .crop-stage img { position: absolute; left: 50%; top: 50%; max-width: none; user-select: none; -webkit-user-select: none; pointer-events: none; }
      .crop-frame { position: absolute; inset: 0; border: 1.5px solid rgba(255,255,255,0.85); pointer-events: none; }
      .crop-bar { padding: 10px 18px calc(16px + env(safe-area-inset-bottom)); display: flex; flex-direction: column; gap: 12px; }
      .crop-bar .zoom-row { display: flex; align-items: center; gap: 12px; font-size: 13px; color: #ccc; }
      .crop-bar input[type="range"] { flex: 1; accent-color: #fff; min-height: 32px; }
      .crop-aspects { display: flex; gap: 8px; justify-content: center; }
      .crop-aspects button {
        border: 1px solid rgba(255,255,255,0.4); background: transparent; color: #fff; border-radius: 999px;
        min-height: 36px; padding: 0 16px; font-size: 14px; font-weight: 600;
      }
      .crop-aspects button.on { background: #fff; color: #000; }
      .crop-hint { text-align: center; font-size: 12.5px; color: #aaa; }

      /* ---------- responsive ---------- */
      @media (max-width: 859px) {
        .app { grid-template-columns: 1fr; }
        .chat-pane {
          position: fixed; inset: 0; z-index: 40; transform: translateX(100%);
          transition: transform 0.22s ease;
        }
        .chat-pane.open { transform: translateX(0); }
        .chat-pane .chat-empty { display: none; }
        .back-btn { display: grid; }
      }
      @media (min-width: 860px) {
        body { background: var(--bg); }
        .app { border-left: 1px solid var(--line); border-right: 1px solid var(--line); }
      }
      @media (prefers-reduced-motion: reduce) {
        * { transition: none !important; animation: none !important; }
      }
    </style>
  </head>
  <body>

    <!-- ============ MÀN HÌNH KẾT NỐI MÁY CHỦ ============ -->
    <main id="view-setup" class="center-screen hidden">
      <div class="card">
        <div class="brand-row">
          <div class="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none"><path d="M22 3 10.5 14.5M22 3l-6.8 18-4.7-6.5L4 9.8 22 3Z" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </div>
          <h1 data-app-name>anandlin</h1>
        </div>
        <p class="lead">App chat 1-1 của riêng bạn: có tài khoản, kết bạn hai chiều rồi nhắn riêng. Tin nhắn chạy qua máy chủ Supabase free <b>đứng tên bạn</b>. Thông tin máy chủ đã được điền sẵn trong file — app sẽ tự kết nối ngay khi mở. Nếu bạn đang thấy bước kết nối dưới đây, hãy bấm <b>Thử kết nối lại</b> (app tự đổi qua nhiều nguồn tải dự phòng, không cần tải lại trang), hoặc dán lại URL + key vào form dưới đây.</p>

        <h2>Kết nối máy chủ của bạn</h2>
        <div id="setup-loading" class="loading-box hidden"><span class="spinner" aria-hidden="true"></span><span id="setup-loading-text">Đang tải thư viện kết nối…</span></div>
        <div id="setup-error" class="error-box hidden"></div>
        <button class="btn block hidden" id="setup-retry-btn" type="button" style="margin-bottom:14px">Thử kết nối lại</button>
        <form id="setup-form">
          <div class="field">
            <label for="cfg-url">Project URL</label>
            <input id="cfg-url" type="url" inputmode="url" placeholder="https://xxxxx.supabase.co" autocomplete="off" required />
          </div>
          <div class="field">
            <label for="cfg-key">Publishable key (hoặc anon public key)</label>
            <input id="cfg-key" type="text" placeholder="sb_publishable_… hoặc eyJhbGciOi…" autocomplete="off" required />
          </div>
          <button class="btn block" type="submit" id="setup-connect-btn">Kết nối</button>
          <p class="hint" style="margin-top:10px">Hai thông tin này giữ trong lần mở app này; đóng trang là xóa. Muốn gắn cố định để khỏi dán lại, gửi URL + key cho người dựng app điền thẳng vào file.</p>
        </form>

        <h2>Chưa có máy chủ? Tạo free trong 3 phút</h2>
        <ol class="steps">
          <li>Vào <b>supabase.com</b> → “Start your project” → đăng nhập, bấm <b>New project</b>: đặt tên tùy ý (ví dụ <b>chat-app</b>), đặt mật khẩu database và lưu lại, Region chọn <b>Singapore</b> → Create, chờ khoảng 2 phút.</li>
          <li>Trong project, mở <b>SQL Editor</b> → dán toàn bộ đoạn SQL ở mục dưới đây → bấm <b>Run</b>. Đoạn này tạo sẵn bảng tài khoản, bạn bè và tin nhắn cho app.</li>
          <li>Mở <b>Authentication → Providers → Email</b> và tắt <b>“Confirm email”</b> để đăng ký xong vào app ngay, khỏi chờ thư xác nhận.</li>
          <li>Vào <b>Settings → API</b>, copy <b>Project URL</b> và <b>anon public key</b> dán vào form phía trên. Lưu ý lấy đúng key <b>anon public</b>, không lấy key <b>service_role</b>.</li>
        </ol>

        <h2>Đoạn SQL tạo bảng (dán 1 lần)</h2>
        <div class="sql-box" id="sql-box"></div>
        <button class="btn ghost small" id="copy-sql-btn" type="button" style="margin-top:10px">Sao chép SQL</button>

        <h2>Đổi tên app &amp; màu sắc theo ý bạn</h2>
        <p class="hint">Toàn bộ app nằm gọn trong một file HTML này — bạn giữ file là giữ app. Mở file bằng trình soạn thảo bất kỳ, tìm chữ <b>THEME</b> ở phần đầu mã nguồn: đổi <b>APP_NAME</b> để đặt tên app của riêng bạn, đổi <b>ACCENT</b> để thay màu chủ đạo (nút bấm, bong bóng chat, điểm nhấn). Ngay phía trên đó là mục <b>CONFIG</b> — nơi điền sẵn Project URL + anon key để bạn bè mở link là vào thẳng, khỏi qua bước kết nối này.</p>
      </div>
    </main>

    <!-- ============ MÀN HÌNH ĐĂNG NHẬP / ĐĂNG KÝ ============ -->
    <main id="view-auth" class="center-screen hidden">
      <div class="card" style="max-width:440px">
        <div class="brand-row">
          <div class="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none"><path d="M22 3 10.5 14.5M22 3l-6.8 18-4.7-6.5L4 9.8 22 3Z" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </div>
          <h1 data-app-name>anandlin</h1>
        </div>
        <p class="lead">Đăng nhập để nhắn tin với bạn bè. Chưa có tài khoản thì đăng ký — chỉ cần email, mật khẩu và một tên người dùng để bạn bè tìm thấy bạn.</p>
        <div class="seg-tabs" role="tablist">
          <button id="tab-login" class="on" type="button">Đăng nhập</button>
          <button id="tab-register" type="button">Đăng ký</button>
        </div>
        <div id="auth-error" class="error-box hidden"></div>
        <div id="auth-ok" class="ok-box hidden"></div>

        <form id="login-form">
          <div class="field">
            <label for="login-email">Email</label>
            <input id="login-email" type="email" autocomplete="email" required />
          </div>
          <div class="field">
            <label for="login-pass">Mật khẩu</label>
            <input id="login-pass" type="password" autocomplete="current-password" required />
          </div>
          <button class="btn block" type="submit" id="login-btn">Đăng nhập</button>
        </form>

        <form id="register-form" class="hidden">
          <div class="field">
            <label for="reg-name">Tên hiển thị</label>
            <input id="reg-name" type="text" maxlength="40" placeholder="Ví dụ: An Nguyễn" autocomplete="name" required />
          </div>
          <div class="field">
            <label for="reg-username">Tên người dùng (để bạn bè tìm bạn)</label>
            <input id="reg-username" type="text" maxlength="24" placeholder="Ví dụ: an_nguyen" autocomplete="username" required />
            <p class="hint">Chỉ dùng chữ thường, số và dấu gạch dưới, 3–24 ký tự.</p>
          </div>
          <div class="field">
            <label for="reg-email">Email</label>
            <input id="reg-email" type="email" autocomplete="email" required />
          </div>
          <div class="field">
            <label for="reg-pass">Mật khẩu</label>
            <input id="reg-pass" type="password" autocomplete="new-password" minlength="6" required />
            <p class="hint">Tối thiểu 6 ký tự. Đừng dùng lại mật khẩu của Facebook hay ngân hàng.</p>
          </div>
          <button class="btn block" type="submit" id="register-btn">Tạo tài khoản</button>
        </form>

        <form id="profile-form" class="hidden">
          <p class="lead" style="margin-top:0">Tài khoản của bạn chưa có hồ sơ. Đặt tên để bạn bè tìm thấy bạn:</p>
          <div class="field">
            <label for="pf-name">Tên hiển thị</label>
            <input id="pf-name" type="text" maxlength="40" placeholder="Ví dụ: An Nguyễn" required />
          </div>
          <div class="field">
            <label for="pf-username">Tên người dùng</label>
            <input id="pf-username" type="text" maxlength="24" placeholder="Ví dụ: an_nguyen" required />
            <p class="hint">Chỉ dùng chữ thường, số và dấu gạch dưới, 3–24 ký tự.</p>
          </div>
          <button class="btn block" type="submit" id="profile-btn">Hoàn tất</button>
        </form>

        <button class="btn danger-ghost small" id="auth-change-server" type="button" style="margin-top:22px">Đổi máy chủ</button>
      </div>
    </main>

    <!-- ============ APP CHÍNH ============ -->
    <div id="view-app" class="app hidden">
      <aside class="sidebar">
        <div class="list-head">
          <div class="list-title-row">
            <button class="list-title" id="head-me" type="button" aria-label="Trang của tôi">
              <span id="head-username">…</span>
              <svg viewBox="0 0 24 24" fill="none"><path d="m6 9 6 6 6-6" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </button>
            <button class="compose-btn" id="compose-btn" type="button" aria-label="Soạn tin mới — tìm bạn để nhắn">
              <svg viewBox="0 0 24 24" fill="none"><path d="M12 20h9" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5Z" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </button>
          </div>
          <div class="search-pill">
            <svg viewBox="0 0 24 24" fill="none"><circle cx="11" cy="11" r="7" stroke="currentColor" stroke-width="2"/><path d="m20 20-3.8-3.8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
            <input id="chat-search" type="search" placeholder="Tìm kiếm" autocomplete="off" aria-label="Tìm kiếm đoạn chat" />
          </div>
        </div>
        <div class="tab-pages">
          <section id="page-feed" class="tab-page"></section>
          <section id="page-chats" class="tab-page hidden">
            <div class="msgs-head">
              <h2>Tin nhắn</h2>
              <button class="waiting-link" id="waiting-link" type="button">Tin nhắn đang chờ<span class="waiting-badge hidden" id="waiting-badge"></span></button>
            </div>
            <div id="chat-list"></div>
          </section>
          <section id="page-friends" class="tab-page hidden"></section>
          <section id="page-add" class="tab-page hidden"></section>
          <section id="page-me" class="tab-page hidden"></section>
        </div>
        <nav class="bottom-nav" id="bottom-nav" aria-label="Điều hướng"></nav>
      </aside>

      <section class="chat-pane" id="chat-pane">
        <div class="chat-empty" id="chat-empty">
          <div>
            <div class="plane-ring">
              <svg viewBox="0 0 24 24" fill="none"><path d="M22 3 10.5 14.5M22 3l-6.8 18-4.7-6.5L4 9.8 22 3Z" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </div>
            <h3>Tin nhắn của bạn</h3>
            Chọn một đoạn chat ở danh sách bên trái,<br />hoặc qua mục <b>Kết bạn</b> để tìm bạn mới.
          </div>
        </div>
        <div id="chat-main" class="hidden" style="display:flex;flex-direction:column;flex:1;min-height:0">
          <div class="chat-bg" id="chat-bg" aria-hidden="true"></div>
          <div class="chat-head">
            <button class="circle-btn back-btn" id="chat-back" type="button" aria-label="Quay lại">
              <svg viewBox="0 0 24 24" fill="none"><path d="M15 18l-6-6 6-6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </button>
            <button class="peer-id" id="peer-id-btn" type="button" aria-label="Thông tin đoạn chat">
              <span id="chat-peer-avatar"></span>
              <span class="who">
                <b id="chat-peer-name">…</b>
                <span id="chat-peer-username">@…</span>
              </span>
            </button>
            <div class="head-actions">
              <button class="circle-btn" id="call-btn" type="button" aria-label="Gọi thoại">
                <svg viewBox="0 0 24 24" fill="none"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.13.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.25a2 2 0 0 1 2.1-.45c.9.34 1.84.57 2.8.7A2 2 0 0 1 22 16.9Z" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
              </button>
              <button class="circle-btn" id="video-btn" type="button" aria-label="Gọi video">
                <svg viewBox="0 0 24 24" fill="none"><path d="m22 8-6 4 6 4V8Z" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><rect x="2" y="6" width="14" height="12" rx="2" stroke="currentColor" stroke-width="1.8"/></svg>
              </button>
            </div>
          </div>
          <div class="find-bar hidden" id="find-bar">
            <input id="find-input" type="search" placeholder="Tìm trong đoạn chat…" autocomplete="off" />
            <button class="icon-btn" id="find-close" type="button" aria-label="Đóng tìm kiếm">
              <svg viewBox="0 0 24 24" fill="none"><path d="M18 6 6 18M6 6l12 12" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>
            </button>
          </div>
          <div class="messages" id="messages"></div>
          <div class="suggest-row hidden" id="suggest-row"></div>
          <form class="composer" id="composer">
            <div class="composer-pill">
              <button class="cam-btn" id="cam-btn" type="button" aria-label="Máy ảnh">
                <svg viewBox="0 0 24 24" fill="none"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2Z" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/><circle cx="12" cy="13" r="4" stroke="currentColor" stroke-width="1.9"/></svg>
              </button>
              <textarea id="composer-input" rows="1" placeholder="Nhắn tin…" aria-label="Soạn tin nhắn"></textarea>
              <div class="composer-icons">
                <button type="button" id="mic-btn" class="hide-when-typing" aria-label="Ghi âm">
                  <svg viewBox="0 0 24 24" fill="none"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/><path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v3" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>
                </button>
                <button type="button" id="img-btn" class="hide-when-typing" aria-label="Gửi ảnh">
                  <svg viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="18" height="18" rx="3" stroke="currentColor" stroke-width="1.9"/><circle cx="9" cy="9" r="2" stroke="currentColor" stroke-width="1.9"/><path d="m21 15-4.5-4.5L6 21" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>
                </button>
                <button type="button" id="sticker-btn" aria-label="Nhãn dán">
                  <svg viewBox="0 0 24 24" fill="none"><path d="M12 2H6a4 4 0 0 0-4 4v12a4 4 0 0 0 4 4h12a4 4 0 0 0 4-4v-6l-4 4H12V2Z" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" transform="rotate(90 12 12)"/><circle cx="9" cy="10" r="0.5" fill="currentColor"/><circle cx="15" cy="10" r="0.5" fill="currentColor"/><path d="M8.5 14a4.5 4.5 0 0 0 7 0" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>
                </button>
              </div>
              <button class="send-btn" id="send-btn" type="submit" disabled>Gửi</button>
            </div>
          </form>
          <div class="rec-bar hidden" id="rec-bar">
            <span class="rec-dot" aria-hidden="true"></span>
            <span class="rec-time" id="rec-time">0:00</span>
            <span class="grow">Đang ghi âm… nói xong bấm Gửi</span>
            <button class="btn ghost small" id="rec-cancel" type="button">Hủy</button>
            <button class="btn small" id="rec-send" type="button">Gửi</button>
          </div>
          <div class="sticker-tray hidden" id="sticker-tray">
            <div class="tray-search">
              <svg viewBox="0 0 24 24" fill="none"><circle cx="11" cy="11" r="7" stroke="currentColor" stroke-width="2"/><path d="m20 20-3.8-3.8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
              <input id="tray-search-input" type="search" placeholder="Tìm kiếm nhãn dán..." autocomplete="off" aria-label="Tìm kiếm nhãn dán" />
              <button type="button" id="tray-close">Đóng</button>
            </div>
            <div class="tray-chips" id="tray-chips"></div>
            <div class="tray-add" id="tray-add">
              <button type="button" class="btn ghost small" id="add-sticker-toggle">+ Thêm nhãn dán của bạn</button>
              <div class="tray-add-form hidden" id="tray-add-form">
                <div class="field">
                  <label for="add-sticker-file">Chọn ảnh meme từ máy</label>
                  <input id="add-sticker-file" type="file" accept="image/*" />
                </div>
                <div class="field">
                  <label for="add-sticker-keywords">Từ khóa gợi ý (cách nhau bằng dấu phẩy)</label>
                  <input id="add-sticker-keywords" type="text" placeholder="Ví dụ: hay, cười, mèo, ok" />
                </div>
                <button type="button" class="btn small block" id="add-sticker-upload">Tải lên &amp; dùng chung</button>
                <p class="hint" id="add-sticker-status" style="margin-top:8px">Ảnh được tải lên kho chung của app: mọi người dùng đều thấy và dùng được nhãn dán này, và app sẽ tự gợi ý nó khi ai đó gõ trúng từ khóa bạn nhập.</p>
              </div>
            </div>
            <div class="tray-grid" id="tray-grid"></div>
          </div>
          <div class="chat-info hidden" id="chat-info"></div>
        </div>
      </section>
    </div>

    <div class="toast" id="toast" role="status"></div>

    <!-- Đầu vào file ẩn cho gửi media / ảnh đại diện -->
    <input type="file" id="file-gallery" accept="image/*,video/*" class="hidden" />
    <input type="file" id="file-camera-photo" accept="image/*" capture="environment" class="hidden" />
    <input type="file" id="file-camera-video" accept="video/*" capture="environment" class="hidden" />
    <input type="file" id="file-avatar" accept="image/*" class="hidden" />
    <input type="file" id="file-bg-gallery" accept="image/*" class="hidden" />
    <input type="file" id="file-bg-camera" accept="image/*" capture="environment" class="hidden" />
    <input type="file" id="file-story-gallery" accept="image/*,video/*" class="hidden" />
    <input type="file" id="file-story-camera" accept="image/*,video/*" capture="environment" class="hidden" />
    <input type="file" id="file-post-media" accept="image/*,video/*" multiple class="hidden" />
    <input type="file" id="file-cover" accept="image/*" class="hidden" />
    <div id="sheet-root"></div>
    <div id="picker-root"></div>
    <div id="call-root"></div>
    <div id="social-root"></div>

    <!-- SQL tạo bảng: dán 1 lần trong Supabase → SQL Editor -->
    <script type="text/plain" id="sql-setup">
-- ===== APP NHẮN TIN: tạo bảng (chạy 1 lần trong SQL Editor) =====

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique not null,
  display_name text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.friendships (
  id bigint generated always as identity primary key,
  requester_id uuid not null references public.profiles(id) on delete cascade,
  addressee_id uuid not null references public.profiles(id) on delete cascade,
  status text not null default 'pending' check (status in ('pending','accepted')),
  created_at timestamptz not null default now(),
  unique (requester_id, addressee_id)
);

create table if not exists public.messages (
  id bigint generated always as identity primary key,
  sender_id uuid not null references public.profiles(id) on delete cascade,
  receiver_id uuid not null references public.profiles(id) on delete cascade,
  body text not null,
  created_at timestamptz not null default now(),
  read_at timestamptz
);

create index if not exists messages_pair_idx
  on public.messages (sender_id, receiver_id, created_at);

alter table public.profiles enable row level security;
alter table public.friendships enable row level security;
alter table public.messages enable row level security;

drop policy if exists "profiles_select" on public.profiles;
create policy "profiles_select" on public.profiles
  for select to authenticated using (true);
drop policy if exists "profiles_insert" on public.profiles;
create policy "profiles_insert" on public.profiles
  for insert to authenticated with check (id = auth.uid());
drop policy if exists "profiles_update" on public.profiles;
create policy "profiles_update" on public.profiles
  for update to authenticated using (id = auth.uid());

drop policy if exists "friendships_select" on public.friendships;
create policy "friendships_select" on public.friendships
  for select to authenticated
  using (requester_id = auth.uid() or addressee_id = auth.uid());
drop policy if exists "friendships_insert" on public.friendships;
create policy "friendships_insert" on public.friendships
  for insert to authenticated with check (requester_id = auth.uid());
drop policy if exists "friendships_update" on public.friendships;
create policy "friendships_update" on public.friendships
  for update to authenticated
  using (requester_id = auth.uid() or addressee_id = auth.uid());
drop policy if exists "friendships_delete" on public.friendships;
create policy "friendships_delete" on public.friendships
  for delete to authenticated
  using (requester_id = auth.uid() or addressee_id = auth.uid());

drop policy if exists "messages_select" on public.messages;
create policy "messages_select" on public.messages
  for select to authenticated
  using (sender_id = auth.uid() or receiver_id = auth.uid());
drop policy if exists "messages_insert" on public.messages;
create policy "messages_insert" on public.messages
  for insert to authenticated with check (sender_id = auth.uid());
drop policy if exists "messages_update" on public.messages;
create policy "messages_update" on public.messages
  for update to authenticated using (receiver_id = auth.uid());

-- ===== NHÃN DÁN TỰ THÊM (dùng chung cho mọi người dùng) =====
create table if not exists public.stickers (
  id bigint generated always as identity primary key,
  url text not null,
  keywords text not null default '',
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

alter table public.stickers enable row level security;

drop policy if exists "stickers_select" on public.stickers;
create policy "stickers_select" on public.stickers
  for select to authenticated using (true);
drop policy if exists "stickers_insert" on public.stickers;
create policy "stickers_insert" on public.stickers
  for insert to authenticated with check (created_by = auth.uid());
drop policy if exists "stickers_delete" on public.stickers;
create policy "stickers_delete" on public.stickers
  for delete to authenticated using (created_by = auth.uid());

-- Kho chứa ảnh nhãn dán: bucket công khai để đọc, người đã đăng nhập được tải lên
insert into storage.buckets (id, name, public)
values ('stickers', 'stickers', true)
on conflict (id) do nothing;

drop policy if exists "stickers_read" on storage.objects;
create policy "stickers_read" on storage.objects
  for select to public using (bucket_id = 'stickers');
drop policy if exists "stickers_upload" on storage.objects;
create policy "stickers_upload" on storage.objects
  for insert to authenticated with check (bucket_id = 'stickers');
drop policy if exists "stickers_update" on storage.objects;
create policy "stickers_update" on storage.objects
  for update to authenticated using (bucket_id = 'stickers');
drop policy if exists "stickers_remove" on storage.objects;
create policy "stickers_remove" on storage.objects
  for delete to authenticated using (bucket_id = 'stickers');

-- Bật realtime để tin nhắn đến ngay, không cần tải lại trang
alter publication supabase_realtime add table public.messages;
alter publication supabase_realtime add table public.friendships;
alter publication supabase_realtime add table public.stickers;

-- ================================================================
-- ===== CẬP NHẬT MỚI: gửi ảnh/video/ghi âm, ảnh đại diện,   =====
-- ===== biệt danh, màu + ảnh nền riêng từng đoạn chat,      =====
-- ===== cảm xúc tin nhắn, xóa tin nhắn ở phía mình.         =====
-- ===== Nếu đã chạy bản SQL cũ, chỉ cần chạy thêm phần      =====
-- ===== từ đây xuống — chạy lại không lỗi.                  =====
-- ================================================================

-- Ảnh đại diện cho hồ sơ
alter table public.profiles add column if not exists avatar_url text;

-- Màu chủ đề + ảnh nền + biệt danh gắn với từng đoạn chat (quan hệ bạn bè).
-- Policy friendships_update / friendships_select sẵn có đã cho phép
-- cả hai người trong đoạn chat đọc và cập nhật các cột này.
alter table public.friendships add column if not exists theme text;
alter table public.friendships add column if not exists bg_url text;
alter table public.friendships add column if not exists nick_requester text;
alter table public.friendships add column if not exists nick_addressee text;

-- Cảm xúc thả vào tin nhắn (mỗi người 1 cảm xúc cho mỗi tin)
create table if not exists public.message_reactions (
  id bigint generated always as identity primary key,
  message_id bigint not null references public.messages(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  emoji text not null,
  created_at timestamptz not null default now(),
  unique (message_id, user_id)
);
create index if not exists reactions_msg_idx on public.message_reactions (message_id);

alter table public.message_reactions enable row level security;

drop policy if exists "reactions_select" on public.message_reactions;
create policy "reactions_select" on public.message_reactions
  for select to authenticated using (
    exists (select 1 from public.messages m
      where m.id = message_id and (m.sender_id = auth.uid() or m.receiver_id = auth.uid())));
drop policy if exists "reactions_insert" on public.message_reactions;
create policy "reactions_insert" on public.message_reactions
  for insert to authenticated with check (
    user_id = auth.uid() and
    exists (select 1 from public.messages m
      where m.id = message_id and (m.sender_id = auth.uid() or m.receiver_id = auth.uid())));
drop policy if exists "reactions_update" on public.message_reactions;
create policy "reactions_update" on public.message_reactions
  for update to authenticated using (user_id = auth.uid());
drop policy if exists "reactions_delete" on public.message_reactions;
create policy "reactions_delete" on public.message_reactions
  for delete to authenticated using (user_id = auth.uid());

grant select, insert, update, delete on public.message_reactions to authenticated;

-- Kho chứa ảnh/video/ghi âm đã gửi + ảnh đại diện: bucket công khai để đọc
insert into storage.buckets (id, name, public)
values ('media', 'media', true)
on conflict (id) do nothing;

drop policy if exists "media_read" on storage.objects;
create policy "media_read" on storage.objects
  for select to public using (bucket_id = 'media');
drop policy if exists "media_upload" on storage.objects;
create policy "media_upload" on storage.objects
  for insert to authenticated with check (bucket_id = 'media');
drop policy if exists "media_update" on storage.objects;
create policy "media_update" on storage.objects
  for update to authenticated using (bucket_id = 'media');
drop policy if exists "media_remove" on storage.objects;
create policy "media_remove" on storage.objects
  for delete to authenticated using (bucket_id = 'media');

-- Bật realtime cho cảm xúc (bọc do/exception để chạy lại không lỗi)
do $$ begin
  alter publication supabase_realtime add table public.message_reactions;
exception when duplicate_object then null;
end $$;

-- Xóa tin nhắn Ở PHÍA MÌNH: KHÔNG xóa dòng tin nhắn gốc (phía kia vẫn
-- thấy nguyên vẹn) — chỉ ghi lại tin nào đã ẩn với từng người dùng.
-- App đọc bảng này để lọc bỏ tin đã ẩn khi hiển thị và khi tính
-- tin cuối xem trước ở danh sách đoạn chat.
create table if not exists public.message_hides (
  id bigint generated always as identity primary key,
  message_id bigint not null references public.messages(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (message_id, user_id)
);
create index if not exists hides_user_idx on public.message_hides (user_id);

alter table public.message_hides enable row level security;

drop policy if exists "hides_select" on public.message_hides;
create policy "hides_select" on public.message_hides
  for select to authenticated using (user_id = auth.uid());
drop policy if exists "hides_insert" on public.message_hides;
create policy "hides_insert" on public.message_hides
  for insert to authenticated with check (
    user_id = auth.uid() and
    exists (select 1 from public.messages m
      where m.id = message_id and (m.sender_id = auth.uid() or m.receiver_id = auth.uid())));
drop policy if exists "hides_delete" on public.message_hides;
create policy "hides_delete" on public.message_hides
  for delete to authenticated using (user_id = auth.uid());

grant select, insert, delete on public.message_hides to authenticated;

-- ================================================================
-- ===== CẬP NHẬT MỚI 2: BÀI VIẾT (FEED), STORY, TIN NỔI BẬT =====
-- ===== Chỉ bạn bè đã kết bạn mới thấy bài viết / story của  =====
-- ===== nhau (đúng mô hình riêng tư của app). Chạy thêm     =====
-- ===== phần từ đây xuống — chạy lại không lỗi.             =====
-- ================================================================

-- Ảnh bìa trang cá nhân
alter table public.profiles add column if not exists cover_url text;

-- Hàm kiểm tra hai người có phải bạn bè đã kết bạn không (security
-- definer để dùng trong policy của chính bảng friendships mà không
-- bị đệ quy RLS). Nhờ hàm này, danh sách bạn bè của một người chỉ
-- hiện với chính họ và bạn bè của họ — đúng chế độ riêng tư của app.
create or replace function public.are_friends(a uuid, b uuid)
returns boolean
language sql
security definer
set search_path = public
stable
as $$
  select exists (
    select 1 from public.friendships f
    where f.status = 'accepted'
      and ((f.requester_id = a and f.addressee_id = b)
        or (f.requester_id = b and f.addressee_id = a)))
$$;
grant execute on function public.are_friends(uuid, uuid) to authenticated;

drop policy if exists "friendships_select_friends" on public.friendships;
create policy "friendships_select_friends" on public.friendships
  for select to authenticated
  using (public.are_friends(auth.uid(), requester_id)
      or public.are_friends(auth.uid(), addressee_id));

-- Bài viết: media là mảng jsonb các mục {type: 'photo'|'video', url}
create table if not exists public.posts (
  id bigint generated always as identity primary key,
  author_id uuid not null references public.profiles(id) on delete cascade,
  caption text not null default '',
  media jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);
create index if not exists posts_author_idx on public.posts (author_id, created_at desc);

create table if not exists public.post_likes (
  id bigint generated always as identity primary key,
  post_id bigint not null references public.posts(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (post_id, user_id)
);
create index if not exists post_likes_post_idx on public.post_likes (post_id);

create table if not exists public.post_comments (
  id bigint generated always as identity primary key,
  post_id bigint not null references public.posts(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  body text not null,
  created_at timestamptz not null default now()
);
create index if not exists post_comments_post_idx on public.post_comments (post_id, created_at);

-- Story: tự hết hạn sau 24 giờ (app lọc theo created_at khi hiển thị)
create table if not exists public.stories (
  id bigint generated always as identity primary key,
  author_id uuid not null references public.profiles(id) on delete cascade,
  media_type text not null default 'photo' check (media_type in ('photo','video')),
  media_url text not null,
  created_at timestamptz not null default now()
);
create index if not exists stories_author_idx on public.stories (author_id, created_at desc);

-- Lượt xem story (để người đăng xem mục "Hoạt động")
create table if not exists public.story_views (
  id bigint generated always as identity primary key,
  story_id bigint not null references public.stories(id) on delete cascade,
  viewer_id uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (story_id, viewer_id)
);
create index if not exists story_views_story_idx on public.story_views (story_id);

-- Tin nổi bật: bộ sưu tập story của chính người dùng, không hết hạn.
-- cover_url lấy từ story đầu tiên được thêm vào bộ.
create table if not exists public.highlights (
  id bigint generated always as identity primary key,
  owner_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  cover_url text,
  created_at timestamptz not null default now()
);
create index if not exists highlights_owner_idx on public.highlights (owner_id, created_at);

create table if not exists public.highlight_items (
  id bigint generated always as identity primary key,
  highlight_id bigint not null references public.highlights(id) on delete cascade,
  story_id bigint not null references public.stories(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (highlight_id, story_id)
);
create index if not exists highlight_items_hl_idx on public.highlight_items (highlight_id);

alter table public.posts enable row level security;
alter table public.post_likes enable row level security;
alter table public.post_comments enable row level security;
alter table public.stories enable row level security;
alter table public.story_views enable row level security;
alter table public.highlights enable row level security;
alter table public.highlight_items enable row level security;

-- "Thấy được" = là của mình, hoặc của bạn bè đã kết bạn (accepted)
drop policy if exists "posts_select" on public.posts;
create policy "posts_select" on public.posts
  for select to authenticated using (
    author_id = auth.uid() or exists (
      select 1 from public.friendships f
      where f.status = 'accepted'
        and ((f.requester_id = auth.uid() and f.addressee_id = author_id)
          or (f.addressee_id = auth.uid() and f.requester_id = author_id))));
drop policy if exists "posts_insert" on public.posts;
create policy "posts_insert" on public.posts
  for insert to authenticated with check (author_id = auth.uid());
drop policy if exists "posts_update" on public.posts;
create policy "posts_update" on public.posts
  for update to authenticated using (author_id = auth.uid());
drop policy if exists "posts_delete" on public.posts;
create policy "posts_delete" on public.posts
  for delete to authenticated using (author_id = auth.uid());

drop policy if exists "post_likes_select" on public.post_likes;
create policy "post_likes_select" on public.post_likes
  for select to authenticated using (
    exists (select 1 from public.posts p where p.id = post_id));
drop policy if exists "post_likes_insert" on public.post_likes;
create policy "post_likes_insert" on public.post_likes
  for insert to authenticated with check (
    user_id = auth.uid() and exists (select 1 from public.posts p where p.id = post_id));
drop policy if exists "post_likes_delete" on public.post_likes;
create policy "post_likes_delete" on public.post_likes
  for delete to authenticated using (user_id = auth.uid());

drop policy if exists "post_comments_select" on public.post_comments;
create policy "post_comments_select" on public.post_comments
  for select to authenticated using (
    exists (select 1 from public.posts p where p.id = post_id));
drop policy if exists "post_comments_insert" on public.post_comments;
create policy "post_comments_insert" on public.post_comments
  for insert to authenticated with check (
    user_id = auth.uid() and exists (select 1 from public.posts p where p.id = post_id));
drop policy if exists "post_comments_delete" on public.post_comments;
create policy "post_comments_delete" on public.post_comments
  for delete to authenticated using (user_id = auth.uid());

drop policy if exists "stories_select" on public.stories;
create policy "stories_select" on public.stories
  for select to authenticated using (
    author_id = auth.uid() or exists (
      select 1 from public.friendships f
      where f.status = 'accepted'
        and ((f.requester_id = auth.uid() and f.addressee_id = author_id)
          or (f.addressee_id = auth.uid() and f.requester_id = author_id))));
drop policy if exists "stories_insert" on public.stories;
create policy "stories_insert" on public.stories
  for insert to authenticated with check (author_id = auth.uid());
drop policy if exists "stories_delete" on public.stories;
create policy "stories_delete" on public.stories
  for delete to authenticated using (author_id = auth.uid());

drop policy if exists "story_views_select" on public.story_views;
create policy "story_views_select" on public.story_views
  for select to authenticated using (
    viewer_id = auth.uid() or exists (
      select 1 from public.stories s where s.id = story_id and s.author_id = auth.uid()));
drop policy if exists "story_views_insert" on public.story_views;
create policy "story_views_insert" on public.story_views
  for insert to authenticated with check (
    viewer_id = auth.uid() and exists (select 1 from public.stories s where s.id = story_id));

drop policy if exists "highlights_select" on public.highlights;
create policy "highlights_select" on public.highlights
  for select to authenticated using (
    owner_id = auth.uid() or exists (
      select 1 from public.friendships f
      where f.status = 'accepted'
        and ((f.requester_id = auth.uid() and f.addressee_id = owner_id)
          or (f.addressee_id = auth.uid() and f.requester_id = owner_id))));
drop policy if exists "highlights_insert" on public.highlights;
create policy "highlights_insert" on public.highlights
  for insert to authenticated with check (owner_id = auth.uid());
drop policy if exists "highlights_update" on public.highlights;
create policy "highlights_update" on public.highlights
  for update to authenticated using (owner_id = auth.uid());
drop policy if exists "highlights_delete" on public.highlights;
create policy "highlights_delete" on public.highlights
  for delete to authenticated using (owner_id = auth.uid());

drop policy if exists "highlight_items_select" on public.highlight_items;
create policy "highlight_items_select" on public.highlight_items
  for select to authenticated using (
    exists (select 1 from public.highlights h where h.id = highlight_id));
drop policy if exists "highlight_items_insert" on public.highlight_items;
create policy "highlight_items_insert" on public.highlight_items
  for insert to authenticated with check (
    exists (select 1 from public.highlights h
      where h.id = highlight_id and h.owner_id = auth.uid()));
drop policy if exists "highlight_items_delete" on public.highlight_items;
create policy "highlight_items_delete" on public.highlight_items
  for delete to authenticated using (
    exists (select 1 from public.highlights h
      where h.id = highlight_id and h.owner_id = auth.uid()));

grant select, insert, update, delete on public.posts to authenticated;
grant select, insert, delete on public.post_likes to authenticated;
grant select, insert, delete on public.post_comments to authenticated;
grant select, insert, delete on public.stories to authenticated;
grant select, insert on public.story_views to authenticated;
grant select, insert, update, delete on public.highlights to authenticated;
grant select, insert, delete on public.highlight_items to authenticated;

-- Realtime cho tim / bình luận / bài viết mới (bọc do/exception để chạy lại không lỗi)
do $$ begin
  alter publication supabase_realtime add table public.posts;
exception when duplicate_object then null;
end $$;
do $$ begin
  alter publication supabase_realtime add table public.post_likes;
exception when duplicate_object then null;
end $$;
do $$ begin
  alter publication supabase_realtime add table public.post_comments;
exception when duplicate_object then null;
end $$;
do $$ begin
  alter publication supabase_realtime add table public.stories;
exception when duplicate_object then null;
end $$;
    </script>

    <script>
    "use strict";

    /* ================================================================
       CẤU HÌNH MÁY CHỦ — dán Project URL + anon public key vào 2 dòng
       dưới đây để app tự kết nối mỗi lần mở, khỏi dán lại ở màn hình
       kết nối. Để trống cũng được: app sẽ hiện form cho dán thủ công.
       ================================================================ */
    const CONFIG = {
      SUPABASE_URL: "https://prevqnzdgkahckvhrwpk.supabase.co",
      SUPABASE_ANON_KEY: "sb_publishable_RczQIolo3_vI2u703fZXRg_Drr6YJvp"
    };

    /* ================================================================
       THIẾT KẾ THEO Ý BẠN — sửa ngay trong file này:
       - APP_NAME: tên app hiện ở màn hình đầu (để "" nếu giữ nguyên).
       - ACCENT: màu chủ đạo dạng mã hex, ví dụ "#0E7C5B" (xanh lá),
         "#2563EB" (xanh dương), "#BE3455" (hồng đậm). Để "" nếu giữ
         tông Instagram mặc định (hồng #D62976, bong bóng chat chuyển
         màu kiểu Instagram). Bong bóng tin nhắn, nút bấm và avatar
         của bạn sẽ đổi theo màu này.
       ================================================================ */
    const THEME = {
      APP_NAME: "anandlin",
      ACCENT: ""
    };
    function applyTheme() {
      if (THEME.APP_NAME) {
        document.title = THEME.APP_NAME;
        $$("[data-app-name]").forEach((el) => { el.textContent = THEME.APP_NAME; });
      }
      if (/^#[0-9a-fA-F]{6}$/.test(THEME.ACCENT || "")) {
        const hex = THEME.ACCENT;
        const r = parseInt(hex.slice(1, 3), 16), g = parseInt(hex.slice(3, 5), 16), b = parseInt(hex.slice(5, 7), 16);
        const root = document.documentElement.style;
        root.setProperty("--accent", hex);
        root.setProperty("--accent-deep", "rgb(" + Math.round(r * 0.82) + "," + Math.round(g * 0.82) + "," + Math.round(b * 0.82) + ")");
        root.setProperty("--accent-soft", "rgba(" + r + "," + g + "," + b + ",0.12)");
        root.setProperty("--bubble-own", hex);
      }
    }

    /* ---------------- tiện ích ---------------- */
    const $ = (s, r) => (r || document).querySelector(s);
    const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
    const esc = (s) => String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
    const AVATAR_COLORS = ["#D9481C", "#0E7C5B", "#B7791F", "#0F766E", "#BE3455", "#4D6B0F", "#33617A", "#8A5A12", "#5B4A8A", "#7A2E4D"];
    function colorFor(name) {
      let h = 0; const s = String(name || "?");
      for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
      return AVATAR_COLORS[h % AVATAR_COLORS.length];
    }
    function initials(name) {
      const parts = String(name || "?").trim().split(/\s+/);
      if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    }
    function avatarHTML(profile, size) {
      size = size || 48;
      const fs = Math.round(size * 0.38);
      if (profile && profile.avatar_url) {
        return '<img class="avatar" src="' + esc(profile.avatar_url) + '" alt="" loading="lazy" aria-hidden="true" style="width:' +
          size + "px;height:" + size + 'px" />';
      }
      return '<div class="avatar" style="width:' + size + 'px;height:' + size + 'px;font-size:' + fs +
        'px;background:' + colorFor(profile.username || profile.display_name) + '" aria-hidden="true">' +
        esc(initials(profile.display_name || profile.username)) + "</div>";
    }
    let toastTimer = null;
    function toast(msg) {
      const t = $("#toast"); t.textContent = msg; t.classList.add("show");
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => t.classList.remove("show"), 2600);
    }
    function fmtListTime(iso) {
      const d = new Date(iso), now = new Date();
      const sameDay = d.toDateString() === now.toDateString();
      if (sameDay) return d.toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" });
      const diffDays = Math.floor((now - d) / 86400000);
      if (diffDays < 7) return d.toLocaleDateString("vi-VN", { weekday: "short" });
      return d.toLocaleDateString("vi-VN", { day: "2-digit", month: "2-digit", year: "2-digit" });
    }
    function fmtClock(iso) {
      return new Date(iso).toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" });
    }
    function fmtDaySep(iso) {
      const d = new Date(iso), now = new Date();
      if (d.toDateString() === now.toDateString()) return "Hôm nay";
      const y = new Date(now); y.setDate(now.getDate() - 1);
      if (d.toDateString() === y.toDateString()) return "Hôm qua";
      return d.toLocaleDateString("vi-VN", { weekday: "long", day: "numeric", month: "numeric", year: "numeric" });
    }
    /* Kiểu Instagram: "30 phút trước", "2 giờ trước", "vào Thứ Năm" */
    function fmtAgo(iso) {
      const s = Math.floor((Date.now() - new Date(iso).getTime()) / 1000);
      if (s < 60) return "vừa xong";
      const m = Math.floor(s / 60);
      if (m < 60) return m + " phút trước";
      const h = Math.floor(m / 60);
      if (h < 24) return h + " giờ trước";
      const d = Math.floor(h / 24);
      if (d < 7) {
        let wd = new Date(iso).toLocaleDateString("vi-VN", { weekday: "long" });
        wd = wd.charAt(0).toUpperCase() + wd.slice(1);
        return "vào " + wd;
      }
      return "vào " + new Date(iso).toLocaleDateString("vi-VN", { day: "numeric", month: "numeric", year: "numeric" });
    }
    function friendlyError(err) {
      const m = (err && err.message) || String(err || "Đã có lỗi xảy ra");
      if (/Invalid login credentials/i.test(m)) return "Email hoặc mật khẩu chưa đúng.";
      if (/already registered/i.test(m)) return "Email này đã có tài khoản. Hãy đăng nhập.";
      if (/Password should be at least/i.test(m)) return "Mật khẩu phải có ít nhất 6 ký tự.";
      if (/profiles_username_key|duplicate key/i.test(m)) return "Tên người dùng này đã có người dùng. Chọn tên khác nhé.";
      if (/relation .* does not exist|Could not find the table/i.test(m))
        return "Chưa thấy bảng dữ liệu trên máy chủ. Hãy chạy đoạn SQL tạo bảng trong Supabase → SQL Editor rồi thử lại.";
      if (/Failed to fetch|NetworkError/i.test(m)) return "Không kết nối được tới máy chủ. Kiểm tra lại Project URL và mạng.";
      return m;
    }
    const USERNAME_RE = /^[a-z0-9_]{3,24}$/;

    /* ================================================================
       NHÃN DÁN (STICKER) — có sẵn ngay trong file, không cần tải về.
       Tin nhãn dán lưu trong cùng bảng messages với thân tin dạng
       [[stk:id]] để phân biệt với tin chữ khi hiển thị.
       ================================================================ */
    const STK_PREFIX = "[[stk:";
    function stickerIdOf(body) {
      if (typeof body === "string" && body.startsWith(STK_PREFIX) && body.endsWith("]]")) {
        const id = body.slice(STK_PREFIX.length, -2);
        return STICKERS.some((s) => s.id === id) ? id : null;
      }
      return null;
    }
    function stickerCode(id) { return STK_PREFIX + id + "]]"; }

    const SVG_STICKERS = {
      "svg-heart": '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><path d="M50 84C24 64 12 50 12 35A19 19 0 0 1 50 25a19 19 0 0 1 38 10c0 15-12 29-38 49Z" fill="#ff5b8f"/><circle cx="38" cy="42" r="3.4" fill="#5b1030"/><circle cx="62" cy="42" r="3.4" fill="#5b1030"/><path d="M42 54q8 7 16 0" stroke="#5b1030" stroke-width="3.4" fill="none" stroke-linecap="round"/><circle cx="30" cy="52" r="4.5" fill="#ff9ebb" opacity="0.8"/><circle cx="70" cy="52" r="4.5" fill="#ff9ebb" opacity="0.8"/></svg>',
      "svg-cat": '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><path d="M22 34 18 12l20 12ZM78 34l4-22-20 12Z" fill="#ffb45e"/><circle cx="50" cy="56" r="34" fill="#ffd9a0"/><circle cx="38" cy="52" r="3.6" fill="#4a2f14"/><circle cx="62" cy="52" r="3.6" fill="#4a2f14"/><path d="M46 62h8l-4 5Z" fill="#e2607a"/><path d="M50 67q-2 6-9 5M50 67q2 6 9 5" stroke="#4a2f14" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M12 58h16M14 68l15-3M88 58H72M86 68l-15-3" stroke="#c98a3d" stroke-width="2.6" stroke-linecap="round"/><circle cx="28" cy="64" r="5" fill="#ffb3a0" opacity="0.75"/><circle cx="72" cy="64" r="5" fill="#ffb3a0" opacity="0.75"/></svg>',
      "svg-star": '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><path d="M50 6l12.7 27.6L93 37.5 70.5 58l6.2 29.9L50 72.6 23.3 87.9 29.5 58 7 37.5l30.3-3.9Z" fill="#ffcf3f" stroke="#eda812" stroke-width="3" stroke-linejoin="round"/><circle cx="41" cy="47" r="3.4" fill="#7a4d00"/><circle cx="59" cy="47" r="3.4" fill="#7a4d00"/><path d="M42 58q8 6 16 0" stroke="#7a4d00" stroke-width="3.2" fill="none" stroke-linecap="round"/></svg>',
      "svg-bear": '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><circle cx="26" cy="26" r="13" fill="#a5713f"/><circle cx="74" cy="26" r="13" fill="#a5713f"/><circle cx="26" cy="26" r="6.5" fill="#e8c491"/><circle cx="74" cy="26" r="6.5" fill="#e8c491"/><circle cx="50" cy="56" r="35" fill="#bd8650"/><ellipse cx="50" cy="66" rx="15" ry="11.5" fill="#f0d3a5"/><circle cx="38" cy="50" r="3.6" fill="#3a2410"/><circle cx="62" cy="50" r="3.6" fill="#3a2410"/><ellipse cx="50" cy="62" rx="5" ry="3.8" fill="#3a2410"/><path d="M50 66v4M50 70q-3 4-8 3M50 70q3 4 8 3" stroke="#3a2410" stroke-width="2.6" fill="none" stroke-linecap="round"/></svg>',
      "svg-flower": '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><g fill="#ff9ec7"><circle cx="50" cy="24" r="15"/><circle cx="74" cy="42" r="15"/><circle cx="66" cy="70" r="15"/><circle cx="34" cy="70" r="15"/><circle cx="26" cy="42" r="15"/></g><circle cx="50" cy="48" r="14" fill="#ffd93f"/><circle cx="45" cy="45" r="2.6" fill="#7a5200"/><circle cx="55" cy="45" r="2.6" fill="#7a5200"/><path d="M44 52q6 5 12 0" stroke="#7a5200" stroke-width="2.8" fill="none" stroke-linecap="round"/></svg>',
      "svg-fire": '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><path d="M50 4c4 14 20 20 20 40a20 20 0 0 1-40 0c0-8 4-13 8-19 1 5 3 8 6 10C43 24 45 12 50 4Z" fill="#ff7a1a"/><path d="M50 38c2 8 10 11 10 21a10.5 10.5 0 0 1-21 0c0-9 7-12 11-21Z" fill="#ffd93f"/><circle cx="43" cy="56" r="2.4" fill="#8a4a00"/><circle cx="57" cy="56" r="2.4" fill="#8a4a00"/><path d="M44 64q6 4 12 0" stroke="#8a4a00" stroke-width="2.6" fill="none" stroke-linecap="round"/></svg>',
      "svg-frog": '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><circle cx="28" cy="26" r="13" fill="#58b368"/><circle cx="72" cy="26" r="13" fill="#58b368"/><circle cx="28" cy="26" r="7" fill="#fff"/><circle cx="72" cy="26" r="7" fill="#fff"/><circle cx="28" cy="27" r="3.4" fill="#173d1e"/><circle cx="72" cy="27" r="3.4" fill="#173d1e"/><ellipse cx="50" cy="58" rx="38" ry="30" fill="#6fce7e"/><path d="M34 60q16 12 32 0" stroke="#173d1e" stroke-width="3.2" fill="none" stroke-linecap="round"/><circle cx="26" cy="58" r="6" fill="#ffb3a0" opacity="0.8"/><circle cx="74" cy="58" r="6" fill="#ffb3a0" opacity="0.8"/></svg>',
      "svg-cake": '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><rect x="16" y="52" width="68" height="34" rx="6" fill="#ff8fb5"/><rect x="16" y="52" width="68" height="10" rx="5" fill="#fff"/><rect x="26" y="34" width="48" height="20" rx="5" fill="#a5d8ff"/><rect x="26" y="34" width="48" height="8" rx="4" fill="#fff"/><rect x="47" y="16" width="6" height="14" rx="2" fill="#ffd93f"/><path d="M50 4c3 4 3 7 0 9-3-2-3-5 0-9Z" fill="#ff7a1a"/><circle cx="34" cy="70" r="3" fill="#fff"/><circle cx="50" cy="76" r="3" fill="#fff"/><circle cx="66" cy="70" r="3" fill="#fff"/></svg>'
    };
    /* Bộ nhãn dán có sẵn: emoji cỡ lớn + hình SVG vẽ trong file */
    const STICKERS = [
      { id: "svg-heart", svg: true }, { id: "svg-cat", svg: true }, { id: "svg-bear", svg: true },
      { id: "svg-star", svg: true }, { id: "svg-flower", svg: true }, { id: "svg-fire", svg: true },
      { id: "svg-frog", svg: true }, { id: "svg-cake", svg: true },
      { id: "e-haha", e: "😂" }, { id: "e-rofl", e: "🤣" }, { id: "e-grin", e: "😆" },
      { id: "e-smile", e: "😊" }, { id: "e-love", e: "😍" }, { id: "e-kiss", e: "😘" },
      { id: "e-shy", e: "🥰" }, { id: "e-cool", e: "😎" }, { id: "e-party", e: "🥳" },
      { id: "e-tongue", e: "😜" }, { id: "e-wink", e: "😉" }, { id: "e-sleep", e: "😴" },
      { id: "e-yawn", e: "🥱" }, { id: "e-yum", e: "😋" }, { id: "e-think", e: "🤔" },
      { id: "e-meh", e: "😐" }, { id: "e-eye", e: "🙄" }, { id: "e-plead", e: "🥺" },
      { id: "e-sad", e: "😢" }, { id: "e-cry", e: "😭" }, { id: "e-angry", e: "😡" },
      { id: "e-pout", e: "😤" }, { id: "e-hot", e: "🥵" }, { id: "e-cold", e: "🥶" },
      { id: "e-wow", e: "😲" }, { id: "e-shock", e: "😱" }, { id: "e-sick", e: "🤒" },
      { id: "e-mask", e: "😷" }, { id: "e-devil", e: "😈" }, { id: "e-ghost", e: "👻" },
      { id: "e-thumb", e: "👍" }, { id: "e-down", e: "👎" }, { id: "e-clap", e: "👏" },
      { id: "e-pray", e: "🙏" }, { id: "e-wave", e: "👋" }, { id: "e-ok", e: "👌" },
      { id: "e-muscle", e: "💪" }, { id: "e-heart", e: "❤️" }, { id: "e-broken", e: "💔" },
      { id: "e-fire", e: "🔥" }, { id: "e-100", e: "💯" }, { id: "e-sparkle", e: "✨" },
      { id: "e-party2", e: "🎉" }, { id: "e-gift", e: "🎁" }, { id: "e-rose", e: "🌹" },
      { id: "e-coffee", e: "☕" }, { id: "e-beer", e: "🍻" }, { id: "e-noodle", e: "🍜" },
      { id: "e-cat", e: "🐱" }, { id: "e-dog", e: "🐶" }, { id: "e-panda", e: "🐼" },
      { id: "e-unicorn", e: "🦄" }, { id: "e-rainbow", e: "🌈" }, { id: "e-star", e: "⭐" },
      { id: "e-ball", e: "⚽" }, { id: "e-game", e: "🎮" }, { id: "e-book", e: "📚" },
      { id: "e-money", e: "💸" }, { id: "e-rich", e: "🤑" }, { id: "e-moon", e: "🌙" },
      { id: "e-zzz", e: "💤" }
    ];
    function stickerHTML(id) {
      if (SVG_STICKERS[id]) return '<span class="stk-svg" aria-hidden="true">' + SVG_STICKERS[id] + "</span>";
      const s = STICKERS.find((x) => x.id === id);
      return '<span class="stk-emoji" aria-hidden="true">' + (s ? s.e : "🙂") + "</span>";
    }
    /* Gợi ý tự động kiểu TikTok: gõ chữ -> đề xuất nhãn dán theo từ khóa/cảm xúc */
    const SUGGEST_RULES = [
      { keys: ["haha", "ha ha", "hehe", "hihi", "cười", "buồn cười", "vui quá", "kkk", ":))", "=))", "mắc cười"], ids: ["e-haha", "e-rofl", "e-grin", "svg-cat"] },
      { keys: ["khóc", "huhu", "hu hu", "tủi"], ids: ["e-cry", "e-sad", "e-plead"] },
      { keys: ["buồn", "chán", "tệ quá", "sầu"], ids: ["e-sad", "e-plead", "e-cry"] },
      { keys: ["yêu", "thương", "iu ", "iu,", "iu.", "thích", "mê"], ids: ["e-love", "e-shy", "e-heart", "svg-heart"] },
      { keys: ["ok", "oke", "oki", "được", "ừ", "uh", "vâng", "rồi"], ids: ["e-thumb", "e-ok", "e-100"] },
      { keys: ["chào", "hello", "hey", "alo", "hi "], ids: ["e-wave", "e-smile", "svg-flower"] },
      { keys: ["ngủ", "buồn ngủ", "ngủ ngon", "đi ngủ"], ids: ["e-sleep", "e-yawn", "e-zzz", "e-moon"] },
      { keys: ["giận", "tức", "bực", "ghét"], ids: ["e-angry", "e-pout", "e-devil"] },
      { keys: ["ngon", "đói", "ăn gì", "ăn cơm", "ăn chưa"], ids: ["e-yum", "e-noodle", "e-beer"] },
      { keys: ["cảm ơn", "cám ơn", "thanks", "thank"], ids: ["e-pray", "e-heart", "e-rose"] },
      { keys: ["wow", "trời", "ôi", "sốc", "ngạc nhiên", "gì cơ"], ids: ["e-wow", "e-shock", "e-sparkle"] },
      { keys: ["tuyệt", "giỏi", "đỉnh", "hay quá", "xuất sắc"], ids: ["e-party2", "svg-fire", "e-clap", "e-cool"] },
      { keys: ["ốm", "mệt", "đau", "bệnh", "sốt"], ids: ["e-sick", "e-mask", "e-sad"] },
      { keys: ["sinh nhật", "chúc mừng", "hpbd", "snvv"], ids: ["svg-cake", "e-gift", "e-party2", "e-party"] },
      { keys: ["tiền", "lương", "giàu", "nợ"], ids: ["e-rich", "e-money", "e-100"] },
      { keys: ["lạnh", "rét"], ids: ["e-cold"] },
      { keys: ["nóng", "nắng"], ids: ["e-hot"] },
      { keys: ["đẹp", "xinh", "dễ thương", "cute"], ids: ["e-love", "e-sparkle", "svg-flower", "e-unicorn"] },
      { keys: ["mèo", "meo"], ids: ["e-cat", "svg-cat"] },
      { keys: ["chó", "gâu", "cún"], ids: ["e-dog"] },
      { keys: ["cà phê", "cafe", "coffee"], ids: ["e-coffee"] },
      { keys: ["nhậu", "bia", "uống"], ids: ["e-beer"] },
      { keys: ["game", "chơi"], ids: ["e-game", "e-cool"] },
      { keys: ["học", "thi", "bài tập"], ids: ["e-book", "e-think"] },
      { keys: ["bóng đá", "đá bóng", "bóng"], ids: ["e-ball"] },
      { keys: ["tim", "love"], ids: ["e-heart", "svg-heart", "e-love"] },
      { keys: ["mưa"], ids: ["e-rainbow", "e-cold"] },
      { keys: ["ốm", "mệt"], ids: ["e-sick", "e-mask"] }
    ];
    function suggestStickers(text) {
      const t = " " + String(text || "").toLowerCase() + " ";
      const out = [];
      SUGGEST_RULES.forEach((rule) => {
        if (rule.keys.some((k) => t.includes(k))) {
          rule.ids.forEach((id) => { if (!out.includes(id)) out.push(id); });
        }
      });
      return out.slice(0, 8);
    }
    /* Tin nhãn dán tự thêm (ảnh tải lên Storage) có thân dạng [[img:url]] */
    function customStickerUrlOf(body) {
      if (typeof body === "string" && body.startsWith("[[img:") && body.endsWith("]]")) {
        const url = body.slice(7, -2);
        return /^https?:\/\//.test(url) ? url : null;
      }
      return null;
    }
    /* Dòng xem trước ngoài danh sách cho 1 tin nhắn */
    function previewText(m, isMine) {
      if (!m) return "Đã kết bạn — nhắn câu đầu tiên đi";
      if (sharedPostIdOf(m.body)) return isMine ? "Bạn đã chia sẻ một bài viết" : "Đã chia sẻ một bài viết";
      const media = mediaOf(m.body);
      if (media) {
        const label = media.type === "photo" ? "một ảnh" : media.type === "video" ? "một video" : "một tin nhắn thoại";
        return isMine ? "Bạn đã gửi " + label : "Đã gửi " + label;
      }
      if (stickerIdOf(m.body) || customStickerUrlOf(m.body)) return isMine ? "Bạn đã gửi một nhãn dán" : "Đã gửi một nhãn dán";
      if (isMine) return "Đã gửi " + fmtAgo(m.created_at);
      return m.body;
    }

    /* ---------------- trạng thái ---------------- */
    let sb = null;              // supabase client
    let me = null;              // auth user
    let myProfile = null;       // profile của tôi
    let friendships = [];       // mọi dòng friendship liên quan tới tôi
    let profilesById = new Map();
    let lastMsgByPeer = new Map();   // peerId -> message
    let unreadByPeer = new Map();    // peerId -> count
    let activePeer = null;      // profile đang chat
    let activeMsgs = [];        // tin nhắn trong đoạn chat đang mở
    let rtChannels = [];
    let currentTab = "chats";
    let pendingProfile = null;  // {display_name, username} chờ tạo sau đăng ký
    let chatFilter = "";        // lọc danh sách đoạn chat (ô Tìm kiếm)
    const mutedPeers = new Set(); // tắt thông báo tạm trong lần mở này
    let customStickers = [];    // nhãn dán người dùng tự thêm (bảng stickers, dùng chung)
    const hiddenMsgIds = new Set(); // id các tin nhắn TÔI đã xóa ở phía mình (bảng message_hides) — chỉ ẩn với tôi, phía kia vẫn thấy nguyên vẹn

    function showView(id) {
      ["#view-setup", "#view-auth", "#view-app"].forEach((v) => $(v).classList.add("hidden"));
      $(id).classList.remove("hidden");
    }

    /* ---------------- nạp thư viện Supabase (đa nguồn + tự thử lại) ----------------
       Trước đây app nạp thư viện từ đúng 1 CDN (jsdelivr) bằng thẻ script
       tĩnh: CDN đó chập chờn/chặn là window.supabase trống và app chết ở
       lỗi "Chưa tải được thư viện kết nối". Nay app tự nạp động, lần lượt
       thử nhiều CDN khác nhau, mỗi nguồn có timeout, hỏng nguồn này tự
       chuyển nguồn khác và tự thử lại thêm 1 vòng — không cần tải lại trang. */
    const SUPABASE_LIB_URLS = [
      "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js",
      "https://unpkg.com/@supabase/supabase-js@2/dist/umd/supabase.js",
      "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.47.10/dist/umd/supabase.min.js",
      "https://unpkg.com/@supabase/supabase-js@2.47.10/dist/umd/supabase.js"
    ];
    let supabaseLibPromise = null;
    function loadScriptOnce(src, timeoutMs) {
      return new Promise((resolve, reject) => {
        const s = document.createElement("script");
        let done = false;
        const timer = setTimeout(() => {
          if (done) return; done = true;
          s.remove();
          reject(new Error("timeout: " + src));
        }, timeoutMs);
        s.src = src;
        s.async = true;
        s.onload = () => {
          if (done) return; done = true; clearTimeout(timer);
          if (window.supabase && window.supabase.createClient) resolve();
          else { s.remove(); reject(new Error("loaded-but-empty: " + src)); }
        };
        s.onerror = () => {
          if (done) return; done = true; clearTimeout(timer);
          s.remove();
          reject(new Error("load-failed: " + src));
        };
        document.head.appendChild(s);
      });
    }
    function setSetupLoading(text) {
      const box = $("#setup-loading");
      if (!box) return;
      if (text) {
        $("#setup-loading-text").textContent = text;
        box.classList.remove("hidden");
      } else {
        box.classList.add("hidden");
      }
    }
    function ensureSupabaseLib(onProgress) {
      if (window.supabase && window.supabase.createClient) return Promise.resolve();
      if (supabaseLibPromise) return supabaseLibPromise;
      supabaseLibPromise = (async () => {
        let lastErr = null;
        for (let round = 1; round <= 2; round++) {
          for (let i = 0; i < SUPABASE_LIB_URLS.length; i++) {
            if (window.supabase && window.supabase.createClient) return;
            if (onProgress) onProgress("Đang tải thư viện kết nối… (nguồn " + (i + 1) + "/" + SUPABASE_LIB_URLS.length + (round > 1 ? ", thử lại lần " + round : "") + ")");
            try {
              await loadScriptOnce(SUPABASE_LIB_URLS[i], 9000);
              return;
            } catch (err) {
              lastErr = err;
            }
          }
          if (round < 2) await new Promise((r) => setTimeout(r, 1200));
        }
        supabaseLibPromise = null;
        throw new Error("Chưa tải được thư viện kết nối sau khi đã thử " + SUPABASE_LIB_URLS.length + " nguồn khác nhau. Kiểm tra mạng (thử đổi Wi-Fi/4G hoặc tắt VPN/chặn quảng cáo nếu có) rồi bấm “Thử kết nối lại” — không cần tải lại trang." + (lastErr ? "" : ""));
      })();
      /* Nếu vòng nạp này hỏng, cho phép lần bấm sau nạp lại từ đầu */
      supabaseLibPromise.catch(() => { supabaseLibPromise = null; });
      return supabaseLibPromise;
    }

    /* ---------------- kết nối máy chủ ---------------- */
    async function connect(url, key) {
      if (!window.supabase || !window.supabase.createClient) {
        await ensureSupabaseLib((t) => setSetupLoading(t));
        setSetupLoading(null);
      }
      const client = window.supabase.createClient(url, key);
      const { data } = await client.auth.getSession();
      sb = client;
      if (data && data.session) {
        me = data.session.user;
        await afterLogin();
      } else {
        showView("#view-auth");
      }
    }

    function showSetupError(err) {
      setSetupLoading(null);
      const b = $("#setup-error");
      b.textContent = friendlyError(err);
      b.classList.remove("hidden");
      $("#setup-retry-btn").classList.remove("hidden");
    }
    async function autoConnect() {
      const retryBtn = $("#setup-retry-btn");
      retryBtn.classList.add("hidden");
      retryBtn.disabled = true; retryBtn.textContent = "Đang thử lại…";
      $("#setup-error").classList.add("hidden");
      showView("#view-setup");
      setSetupLoading("Đang tải thư viện kết nối…");
      try {
        await connect(CONFIG.SUPABASE_URL, CONFIG.SUPABASE_ANON_KEY);
      } catch (err) {
        showSetupError(err);
      } finally {
        setSetupLoading(null);
        retryBtn.disabled = false; retryBtn.textContent = "Thử kết nối lại";
      }
    }
    $("#setup-retry-btn").addEventListener("click", () => { autoConnect(); });

    $("#setup-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      const url = $("#cfg-url").value.trim().replace(/\/+$/, "");
      const key = $("#cfg-key").value.trim();
      const errBox = $("#setup-error");
      errBox.classList.add("hidden");
      $("#setup-retry-btn").classList.add("hidden");
      const btn = $("#setup-connect-btn");
      btn.disabled = true; btn.textContent = "Đang kết nối…";
      try {
        if (!/^https:\/\/.+\.supabase\.co$/.test(url)) throw new Error("Project URL chưa đúng định dạng (phải dạng https://xxxxx.supabase.co).");
        if (key.length < 20) throw new Error("Key có vẻ chưa đúng — publishable key bắt đầu bằng sb_publishable_, anon key bắt đầu bằng eyJ, cả hai đều khá dài.");
        await connect(url, key);
        toast("Đã kết nối máy chủ");
      } catch (err) {
        showSetupError(err);
      } finally {
        setSetupLoading(null);
        btn.disabled = false; btn.textContent = "Kết nối";
      }
    });

    $("#copy-sql-btn").addEventListener("click", async () => {
      const sql = $("#sql-setup").textContent.trim();
      try {
        await navigator.clipboard.writeText(sql);
        toast("Đã sao chép SQL");
      } catch (_) {
        const ta = document.createElement("textarea");
        ta.value = sql; document.body.appendChild(ta); ta.select();
        document.execCommand("copy"); ta.remove();
        toast("Đã sao chép SQL");
      }
    });

    /* ---------------- đăng nhập / đăng ký ---------------- */
    function authMsg(boxId, msg) {
      const b = $(boxId);
      if (!msg) { b.classList.add("hidden"); b.textContent = ""; }
      else { b.textContent = msg; b.classList.remove("hidden"); }
    }
    function setAuthTab(which) {
      $("#tab-login").classList.toggle("on", which === "login");
      $("#tab-register").classList.toggle("on", which === "register");
      $("#login-form").classList.toggle("hidden", which !== "login");
      $("#register-form").classList.toggle("hidden", which !== "register");
      $("#profile-form").classList.add("hidden");
      authMsg("#auth-error", ""); authMsg("#auth-ok", "");
    }
    $("#tab-login").addEventListener("click", () => setAuthTab("login"));
    $("#tab-register").addEventListener("click", () => setAuthTab("register"));

    $("#login-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      authMsg("#auth-error", ""); authMsg("#auth-ok", "");
      const btn = $("#login-btn"); btn.disabled = true; btn.textContent = "Đang đăng nhập…";
      try {
        const { data, error } = await sb.auth.signInWithPassword({
          email: $("#login-email").value.trim(),
          password: $("#login-pass").value
        });
        if (error) throw error;
        me = data.user;
        await afterLogin();
      } catch (err) {
        authMsg("#auth-error", friendlyError(err));
      } finally {
        btn.disabled = false; btn.textContent = "Đăng nhập";
      }
    });

    $("#register-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      authMsg("#auth-error", ""); authMsg("#auth-ok", "");
      const displayName = $("#reg-name").value.trim();
      const username = $("#reg-username").value.trim().toLowerCase();
      if (!USERNAME_RE.test(username)) {
        authMsg("#auth-error", "Tên người dùng chỉ gồm chữ thường, số, dấu gạch dưới và dài 3–24 ký tự.");
        return;
      }
      const btn = $("#register-btn"); btn.disabled = true; btn.textContent = "Đang tạo tài khoản…";
      try {
        const { data, error } = await sb.auth.signUp({
          email: $("#reg-email").value.trim(),
          password: $("#reg-pass").value
        });
        if (error) throw error;
        pendingProfile = { display_name: displayName, username };
        if (data.session) {
          me = data.user;
          await afterLogin();
        } else {
          setAuthTab("login");
          authMsg("#auth-ok", "Đã tạo tài khoản. Nếu app yêu cầu xác nhận email, hãy tắt “Confirm email” trong Supabase (Authentication → Providers → Email) rồi đăng nhập lại.");
        }
      } catch (err) {
        authMsg("#auth-error", friendlyError(err));
      } finally {
        btn.disabled = false; btn.textContent = "Tạo tài khoản";
      }
    });

    $("#profile-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      authMsg("#auth-error", "");
      const displayName = $("#pf-name").value.trim();
      const username = $("#pf-username").value.trim().toLowerCase();
      if (!USERNAME_RE.test(username)) {
        authMsg("#auth-error", "Tên người dùng chỉ gồm chữ thường, số, dấu gạch dưới và dài 3–24 ký tự.");
        return;
      }
      const btn = $("#profile-btn"); btn.disabled = true; btn.textContent = "Đang lưu…";
      try {
        await createProfile(displayName, username);
        await enterApp();
      } catch (err) {
        authMsg("#auth-error", friendlyError(err));
      } finally {
        btn.disabled = false; btn.textContent = "Hoàn tất";
      }
    });

    $("#auth-change-server").addEventListener("click", () => {
      if (sb) { sb.auth.signOut().catch(() => {}); }
      sb = null; me = null; myProfile = null;
      showView("#view-setup");
    });

    async function createProfile(displayName, username) {
      const { data, error } = await sb.from("profiles")
        .insert({ id: me.id, username, display_name: displayName })
        .select().single();
      if (error) throw error;
      myProfile = data;
      profilesById.set(data.id, data);
    }

    async function afterLogin() {
      const { data, error } = await sb.from("profiles").select("*").eq("id", me.id).maybeSingle();
      if (error) {
        showView("#view-auth");
        authMsg("#auth-error", friendlyError(error));
        return;
      }
      if (data) {
        myProfile = data;
        profilesById.set(data.id, data);
        await enterApp();
        return;
      }
      if (pendingProfile) {
        try {
          await createProfile(pendingProfile.display_name, pendingProfile.username);
          pendingProfile = null;
          await enterApp();
          return;
        } catch (err) {
          authMsg("#auth-error", friendlyError(err));
        }
      }
      showView("#view-auth");
      $("#login-form").classList.add("hidden");
      $("#register-form").classList.add("hidden");
      $("#profile-form").classList.remove("hidden");
    }

    /* ---------------- dữ liệu bạn bè & đoạn chat ---------------- */
    function peerOf(f) { return f.requester_id === me.id ? f.addressee_id : f.requester_id; }
    function relWith(peerId) {
      const f = friendships.find((x) => peerOf(x) === peerId);
      if (!f) return { type: "none" };
      if (f.status === "accepted") return { type: "friend", row: f };
      if (f.requester_id === me.id) return { type: "sent", row: f };
      return { type: "received", row: f };
    }
    function friendIds() {
      return friendships.filter((f) => f.status === "accepted").map(peerOf);
    }
    function pendingIn() { return friendships.filter((f) => f.status === "pending" && f.addressee_id === me.id); }
    function pendingOut() { return friendships.filter((f) => f.status === "pending" && f.requester_id === me.id); }

    async function fetchProfiles(ids) {
      const need = ids.filter((id) => !profilesById.has(id));
      if (need.length) {
        const { data } = await sb.from("profiles").select("*").in("id", need);
        (data || []).forEach((p) => profilesById.set(p.id, p));
      }
    }

    async function loadFriendships() {
      const { data, error } = await sb.from("friendships").select("*")
        .or("requester_id.eq." + me.id + ",addressee_id.eq." + me.id)
        .order("created_at", { ascending: false });
      if (error) throw error;
      friendships = data || [];
      await fetchProfiles(friendships.map(peerOf));
    }

    async function loadConversations() {
      const { data, error } = await sb.from("messages").select("*")
        .or("sender_id.eq." + me.id + ",receiver_id.eq." + me.id)
        .order("created_at", { ascending: false }).limit(400);
      if (error) throw error;
      lastMsgByPeer = new Map(); unreadByPeer = new Map();
      const peers = new Set();
      (data || []).forEach((m) => {
        /* Tin tôi đã xóa ở phía mình: không tính vào xem trước lẫn số chưa đọc */
        if (hiddenMsgIds.has(m.id)) return;
        const peer = m.sender_id === me.id ? m.receiver_id : m.sender_id;
        peers.add(peer);
        if (!lastMsgByPeer.has(peer)) lastMsgByPeer.set(peer, m);
        if (m.receiver_id === me.id && !m.read_at) unreadByPeer.set(peer, (unreadByPeer.get(peer) || 0) + 1);
      });
      await fetchProfiles(Array.from(peers));
    }

    /* ---------------- điều hướng: thanh viên thuốc nổi kiểu Instagram ---------------- */
    const NAV = [
      { tab: "feed", label: "Trang chủ", icon: '<svg viewBox="0 0 24 24" fill="none"><path d="m3 10.5 9-7 9 7V20a2 2 0 0 1-2 2h-4v-7h-6v7H5a2 2 0 0 1-2-2V10.5Z" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/></svg>' },
      { tab: "friends", label: "Bạn bè", icon: '<svg viewBox="0 0 24 24" fill="none"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/><circle cx="9" cy="7" r="4" stroke="currentColor" stroke-width="1.9"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>', badge: "friends" },
      { tab: "chats", label: "Tin nhắn", icon: '<svg viewBox="0 0 24 24" fill="none"><path d="M22 3 10.5 14.5M22 3l-6.8 18-4.7-6.5L4 9.8 22 3Z" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>', badge: "chats" },
      { tab: "add", label: "Tìm kiếm bạn bè", icon: '<svg viewBox="0 0 24 24" fill="none"><circle cx="11" cy="11" r="7" stroke="currentColor" stroke-width="1.9"/><path d="m20.5 20.5-4-4" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>' },
      { tab: "me", label: "Trang cá nhân", avatar: true }
    ];
    function buildNav(el) {
      el.innerHTML = NAV.map((n, i) =>
        '<button type="button" data-tab="' + n.tab + '" data-navidx="' + i + '" aria-label="' + n.label + '">' +
        (n.avatar ? '<span class="nav-avatar" data-nav-avatar></span>' : n.icon) +
        (n.badge ? '<span class="nav-badge hidden" data-badge="' + n.badge + '"></span>' : "") +
        "</button>"
      ).join("");
      $$("[data-nav-avatar]", el).forEach((s) => { s.innerHTML = avatarHTML(myProfile, 27); });
      $$("button", el).forEach((b) => b.addEventListener("click", () => switchTab(b.dataset.tab)));
    }
    function switchTab(id) {
      currentTab = id;
      ["feed", "chats", "friends", "add", "me"].forEach((t) => { $("#page-" + t).classList.toggle("hidden", t !== id); });
      $$("#bottom-nav button").forEach((b) => b.classList.toggle("on", b.dataset.tab === id));
      if (id === "feed") renderFeed();
      if (id === "chats") renderChats();
      if (id === "friends") renderFriends();
      if (id === "add") renderAddTab();
      if (id === "me") renderMe();
    }
    function updateBadges() {
      let unreadTotal = 0;
      unreadByPeer.forEach((n) => { unreadTotal += n; });
      const pin = pendingIn().length;
      $$("[data-badge]").forEach((b) => {
        let n = 0;
        if (b.dataset.badge === "chats") n = unreadTotal;
        if (b.dataset.badge === "friends") n = pin;
        b.textContent = n > 99 ? "99+" : String(n);
        b.classList.toggle("hidden", n === 0);
      });
      const wb = $("#waiting-badge");
      if (wb) {
        wb.textContent = String(pin);
        wb.classList.toggle("hidden", pin === 0);
      }
      /* Số tin chưa đọc lên tiêu đề trang (thấy ngay cả khi đang ở tab khác) */
      const baseTitle = THEME.APP_NAME || "anandlin";
      document.title = unreadTotal > 0 ? "(" + unreadTotal + ") " + baseTitle : baseTitle;
    }

    /* ---------------- nhãn dán meme + thẻ từ khóa ----------------
       Mỗi nhãn dán có thẻ (tags) tiếng Việt: khay tìm kiếm lọc theo
       thẻ, và hàng gợi ý khi gõ cũng khớp theo thẻ của từ đang gõ. */
    const MEME_STICKERS = [
      { id: "meme-hehe", e: "🐱", cap: "hehe", bg: "#ffe9a8", tags: ["hehe", "cười", "mèo", "haha"] },
      { id: "meme-du", e: "😮", cap: "đùuuu", bg: "#d7f0ff", tags: ["đù", "wow", "ngạc nhiên", "sốc"] },
      { id: "meme-omg", e: "😱", cap: "ô mai gót", bg: "#ffd9ec", tags: ["ô mai gót", "omg", "wow", "sốc", "ngạc nhiên"] },
      { id: "meme-aok", e: "🐶", cap: "A ok", bg: "#e6f7d9", tags: ["ok", "a ok", "được", "chó"] },
      { id: "meme-hay", e: "🐈", cap: "Hay rồi", bg: "#3b3b4d", tags: ["hay", "hay rồi", "đỉnh", "mèo"] },
      { id: "meme-hayhay", e: "😎", cap: "Hay hay", bg: "#ffe3c2", tags: ["hay", "ngầu", "tuyệt"] },
      { id: "meme-huhu", e: "😭", cap: "huhu", bg: "#dceeff", tags: ["khóc", "buồn", "huhu", "huhu"] },
      { id: "meme-khakha", e: "🤣", cap: "khà khà", bg: "#fff3b0", tags: ["haha", "cười", "khà khà", "chết cười"] },
      { id: "meme-gian", e: "🐸", cap: "giận á", bg: "#ffd2c2", tags: ["giận", "tức", "ếch"] },
      { id: "meme-iu", e: "🥰", cap: "iuuu", bg: "#ffdce8", tags: ["yêu", "thích", "iu", "thương", "tim"] },
      { id: "meme-ngu", e: "😴", cap: "buồn ngủ quá", bg: "#d9dcff", tags: ["ngủ", "buồn ngủ", "mệt"] },
      { id: "meme-chao", e: "👋", cap: "hế lô", bg: "#d9f7e3", tags: ["chào", "hello", "hế lô", "hi"] },
      { id: "meme-xin", e: "🥺", cap: "xin á", bg: "#f3e2ff", tags: ["xin", "năn nỉ", "buồn", "làm ơn"] },
      { id: "meme-luom", e: "🙄", cap: "lườm", bg: "#eeeeee", tags: ["lườm", "chán", "khinh"] },
      { id: "meme-cam-on", e: "🙏", cap: "cảm ơn nhìu", bg: "#fff0d6", tags: ["cảm ơn", "thanks"] },
      { id: "meme-chet-cuoi", e: "💀", cap: "chết cười", bg: "#e2e2e2", tags: ["chết cười", "haha", "cười"] }
    ];
    MEME_STICKERS.forEach((m) => STICKERS.push({ id: m.id, meme: true }));
    const MEME_BY_ID = {};
    MEME_STICKERS.forEach((m) => { MEME_BY_ID[m.id] = m; });
    const STICKER_TAGS = {
      "svg-heart": ["yêu", "tim", "thích"], "svg-cat": ["mèo", "cười", "dễ thương"],
      "svg-bear": ["gấu", "dễ thương", "ôm"], "svg-star": ["sao", "tuyệt", "hay"],
      "svg-flower": ["hoa", "đẹp", "xinh"], "svg-fire": ["lửa", "cháy", "đỉnh", "hay"],
      "svg-frog": ["ếch", "cười"], "svg-cake": ["sinh nhật", "bánh", "chúc mừng"],
      "e-haha": ["haha", "cười"], "e-rofl": ["haha", "cười", "chết cười"], "e-grin": ["cười", "vui"],
      "e-smile": ["cười", "vui", "chào"], "e-love": ["yêu", "thích", "tim"], "e-kiss": ["yêu", "hôn"],
      "e-shy": ["yêu", "ngại", "thích"], "e-cool": ["ngầu", "hay", "tuyệt"], "e-party": ["tiệc", "vui", "chúc mừng"],
      "e-tongue": ["lêu lêu", "đùa"], "e-wink": ["nháy mắt", "đùa"], "e-sleep": ["ngủ", "buồn ngủ"],
      "e-yawn": ["ngáp", "buồn ngủ", "mệt"], "e-yum": ["ngon", "ăn", "đói"], "e-think": ["nghĩ", "học", "sao ta"],
      "e-meh": ["chán", "thường"], "e-eye": ["lườm", "chán"], "e-plead": ["xin", "buồn", "năn nỉ"],
      "e-sad": ["buồn", "chán"], "e-cry": ["khóc", "buồn", "huhu"], "e-angry": ["giận", "tức"],
      "e-pout": ["giận", "tức", "hờn"], "e-hot": ["nóng", "nắng"], "e-cold": ["lạnh", "rét", "mưa"],
      "e-wow": ["wow", "ngạc nhiên"], "e-shock": ["sốc", "wow", "ngạc nhiên"], "e-sick": ["ốm", "mệt", "bệnh"],
      "e-mask": ["ốm", "bệnh", "mệt"], "e-devil": ["giận", "quỷ"], "e-ghost": ["ma", "sợ"],
      "e-thumb": ["ok", "được", "tốt"], "e-down": ["tệ", "không"], "e-clap": ["vỗ tay", "tuyệt", "giỏi"],
      "e-pray": ["cảm ơn", "cầu", "xin"], "e-wave": ["chào", "hello", "hi"], "e-ok": ["ok", "được"],
      "e-muscle": ["khỏe", "cố lên"], "e-heart": ["tim", "yêu", "thích"], "e-broken": ["buồn", "thất tình", "tim vỡ"],
      "e-fire": ["lửa", "đỉnh", "hay", "cháy"], "e-100": ["tuyệt", "điểm 10", "ok"], "e-sparkle": ["đẹp", "xinh", "lấp lánh"],
      "e-party2": ["chúc mừng", "tiệc", "vui"], "e-gift": ["quà", "sinh nhật", "chúc mừng"], "e-rose": ["hoa", "yêu", "đẹp"],
      "e-coffee": ["cà phê", "cafe", "coffee"], "e-beer": ["bia", "nhậu", "uống"], "e-noodle": ["ăn", "ngon", "đói", "mì"],
      "e-cat": ["mèo", "meo"], "e-dog": ["chó", "cún", "gâu"], "e-panda": ["gấu trúc", "dễ thương"],
      "e-unicorn": ["kỳ lân", "dễ thương", "đẹp"], "e-rainbow": ["cầu vồng", "mưa", "đẹp"], "e-star": ["sao", "tuyệt"],
      "e-ball": ["bóng đá", "bóng"], "e-game": ["game", "chơi"], "e-book": ["học", "thi", "sách"],
      "e-money": ["tiền", "lương"], "e-rich": ["tiền", "giàu", "lương"], "e-moon": ["ngủ", "đêm", "trăng"],
      "e-zzz": ["ngủ", "buồn ngủ"]
    };
    function tagsOf(id) {
      if (MEME_BY_ID[id]) return MEME_BY_ID[id].tags;
      return STICKER_TAGS[id] || [];
    }
    /* Ghi đè bản gợi ý cũ: khớp theo THẺ của từng nhãn dán + luật cảm xúc */
    function suggestStickers(text) {
      const t = " " + String(text || "").toLowerCase() + " ";
      const out = [];
      const push = (id) => { if (!out.includes(id)) out.push(id); };
      STICKERS.forEach((s) => {
        if (tagsOf(s.id).some((tag) => t.includes(tag))) push(s.id);
      });
      SUGGEST_RULES.forEach((rule) => {
        if (rule.keys.some((k) => t.includes(k))) rule.ids.forEach(push);
      });
      return out.slice(0, 10);
    }
    /* Vẽ 1 nhãn dán (dùng cho khay, hàng gợi ý, tin nhắn, lưới đã chia sẻ) */
    const _stickerHTMLBase = stickerHTML;
    stickerHTML = function (id) {
      const m = MEME_BY_ID[id];
      if (m) {
        return '<span class="stk-meme" style="background:' + m.bg + '"><span class="stk-meme-e" aria-hidden="true">' +
          m.e + '</span><span class="stk-meme-cap">' + esc(m.cap) + "</span></span>";
      }
      return _stickerHTMLBase(id);
    };

    /* ---------------- render: đoạn chat ---------------- */
    function personRow(p, opts) {
      opts = opts || {};
      const sub = opts.sub != null ? opts.sub : "@" + p.username;
      return '<button type="button" class="row-item ' + (opts.unread ? "unread" : "") + '" data-open-chat="' + p.id + '">' +
        avatarHTML(p, 54) +
        '<span class="grow"><span class="name">' + esc(displayNameFor(p)) + '</span>' +
        '<span class="sub">' + esc(sub) + "</span></span>" +
        (opts.meta || "") + "</button>";
    }
    function sortedPeers() {
      const ids = new Set([...friendIds(), ...lastMsgByPeer.keys()]);
      const peers = Array.from(ids).map((id) => profilesById.get(id)).filter(Boolean);
      peers.sort((a, b) => {
        const ta = lastMsgByPeer.has(a.id) ? lastMsgByPeer.get(a.id).created_at : "";
        const tb = lastMsgByPeer.has(b.id) ? lastMsgByPeer.get(b.id).created_at : "";
        return tb.localeCompare(ta) || a.display_name.localeCompare(b.display_name, "vi");
      });
      return peers;
    }
    function renderStories(peers) {
      const row = $("#stories-row");
      if (!row) return;
      let html = '<button type="button" class="story-item" id="story-me">' +
        '<span class="story-ring"><span class="ring-in">' + avatarHTML(myProfile, 60) + '</span><span class="story-plus">+</span></span>' +
        '<span class="story-name">Bạn</span></button>';
      html += peers.map((p) => {
        const unread = (unreadByPeer.get(p.id) || 0) > 0;
        return '<button type="button" class="story-item" data-open-chat="' + p.id + '">' +
          '<span class="story-ring' + (unread ? " hot" : "") + '"><span class="ring-in">' + avatarHTML(p, 60) + "</span></span>" +
          '<span class="story-name">' + esc(displayNameFor(p)) + "</span></button>";
      }).join("");
      row.innerHTML = html;
      const meBtn = $("#story-me");
      if (meBtn) meBtn.addEventListener("click", () => switchTab("me"));
      bindChatOpeners(row);
    }
    function renderChats() {
      const list = $("#chat-list");
      if (!list) return;
      const all = sortedPeers();
      let peers = all;
      if (chatFilter) {
        const q = chatFilter.toLowerCase();
        peers = all.filter((p) => p.display_name.toLowerCase().includes(q) || p.username.toLowerCase().includes(q));
      }
      if (!all.length) {
        list.innerHTML = '<div class="empty-note"><span class="big">👋</span>Chưa có đoạn chat nào.<br />Qua mục <b>Kết bạn</b>, tìm bạn bằng tên người dùng, gửi lời mời — bạn kia đồng ý là nhắn được ngay.</div>';
        return;
      }
      if (!peers.length) {
        list.innerHTML = '<div class="empty-note">Không có đoạn chat nào khớp với “' + esc(chatFilter) + '”.</div>';
        return;
      }
      list.innerHTML = peers.map((p) => {
        const last = lastMsgByPeer.get(p.id);
        const unread = unreadByPeer.get(p.id) || 0;
        const sub = previewText(last, last ? last.sender_id === me.id : false);
        const meta = unread ? '<span class="meta"><span class="unread-dot"></span></span>' : "";
        return personRow(p, { sub, meta, unread: unread > 0 });
      }).join("");
      bindChatOpeners(list);
    }
    function bindChatOpeners(root) {
      $$("[data-open-chat]", root).forEach((b) =>
        b.addEventListener("click", () => {
          const p = profilesById.get(b.dataset.openChat);
          if (p) openChat(p);
        })
      );
    }
    $("#chat-search").addEventListener("input", (e) => {
      chatFilter = e.target.value.trim();
      if (currentTab === "chats") renderChats();
    });
    $("#compose-btn").addEventListener("click", () => switchTab("add"));
    $("#head-me").addEventListener("click", () => switchTab("me"));
    $("#waiting-link").addEventListener("click", () => switchTab("friends"));

    /* ---------------- render: bạn bè ---------------- */
    function renderFriends() {
      const page = $("#page-friends");
      const pin = pendingIn(), pout = pendingOut();
      const friends = friendIds().map((id) => profilesById.get(id)).filter(Boolean)
        .sort((a, b) => a.display_name.localeCompare(b.display_name, "vi"));
      let html = "";
      if (pin.length) {
        html += '<div class="section-title">Lời mời kết bạn</div>';
        html += pin.map((f) => {
          const p = profilesById.get(f.requester_id);
          if (!p) return "";
          return '<div class="row-item">' + avatarHTML(p, 50) +
            '<span class="grow"><span class="name">' + esc(p.display_name) + '</span>' +
            '<span class="sub">@' + esc(p.username) + "</span></span>" +
            '<span class="row-actions">' +
            '<button class="btn small" data-accept="' + f.id + '">Đồng ý</button>' +
            '<button class="btn ghost small" data-decline="' + f.id + '">Từ chối</button>' +
            "</span></div>";
        }).join("");
      }
      if (pout.length) {
        html += '<div class="section-title">Đã gửi, đang chờ</div>';
        html += pout.map((f) => {
          const p = profilesById.get(f.addressee_id);
          if (!p) return "";
          return '<div class="row-item">' + avatarHTML(p, 50) +
            '<span class="grow"><span class="name">' + esc(p.display_name) + '</span>' +
            '<span class="sub">@' + esc(p.username) + "</span></span>" +
            '<span class="row-actions"><button class="btn ghost small" data-cancel="' + f.id + '">Hủy mời</button></span></div>';
        }).join("");
      }
      html += '<div class="section-title">Bạn bè (' + friends.length + ")</div>";
      if (!friends.length) {
        html += '<div class="empty-note">Chưa có bạn nào.<br />Qua mục <b>Kết bạn</b> để tìm và gửi lời mời.</div>';
      } else {
        html += friends.map((p) => personRow(p)).join("");
      }
      page.innerHTML = html;
      bindChatOpeners(page);
      $$("[data-accept]", page).forEach((b) => b.addEventListener("click", () => respondRequest(b.dataset.accept, true)));
      $$("[data-decline]", page).forEach((b) => b.addEventListener("click", () => respondRequest(b.dataset.decline, false)));
      $$("[data-cancel]", page).forEach((b) => b.addEventListener("click", () => cancelRequest(b.dataset.cancel)));
    }

    async function respondRequest(rowId, accept) {
      const id = Number(rowId);
      try {
        if (accept) {
          const { error } = await sb.from("friendships").update({ status: "accepted" }).eq("id", id);
          if (error) throw error;
          toast("Đã kết bạn — nhắn được rồi");
        } else {
          const { error } = await sb.from("friendships").delete().eq("id", id);
          if (error) throw error;
        }
        await loadFriendships();
        renderFriends(); updateBadges();
        if (currentTab === "chats") renderChats();
      } catch (err) { toast(friendlyError(err)); }
    }
    async function cancelRequest(rowId) {
      try {
        const { error } = await sb.from("friendships").delete().eq("id", Number(rowId));
        if (error) throw error;
        await loadFriendships();
        renderFriends(); updateBadges();
      } catch (err) { toast(friendlyError(err)); }
    }

    /* ---------------- render: kết bạn (tìm kiếm) ---------------- */
    let searchTimer = null;
    function renderAddTab() {
      const page = $("#page-add");
      if (!$("#search-input", page)) {
        page.innerHTML =
          '<div class="search-wrap"><input id="search-input" type="search" placeholder="Tìm theo tên hoặc @tên-người-dùng…" autocomplete="off" /></div>' +
          '<p class="hint" style="padding:2px 6px 0">Nhờ bạn bè cho bạn <b>tên người dùng</b> của họ (xem trong mục trang cá nhân), gõ vào đây để gửi lời mời kết bạn.</p>' +
          '<div id="search-results"></div>';
        $("#search-input", page).addEventListener("input", (e) => {
          clearTimeout(searchTimer);
          const q = e.target.value.trim();
          searchTimer = setTimeout(() => doSearch(q), 300);
        });
      }
    }
    async function doSearch(q) {
      const box = $("#search-results");
      if (!box) return;
      if (q.length < 2) { box.innerHTML = ""; return; }
      const like = "%" + q.replace(/[%_]/g, "") + "%";
      const { data, error } = await sb.from("profiles").select("*")
        .or("username.ilike." + like + ",display_name.ilike." + like)
        .neq("id", me.id).limit(20);
      if (error) { box.innerHTML = '<div class="empty-note">' + esc(friendlyError(error)) + "</div>"; return; }
      (data || []).forEach((p) => profilesById.set(p.id, p));
      if (!data || !data.length) {
        box.innerHTML = '<div class="empty-note">Không tìm thấy ai với từ khóa này.<br />Kiểm tra lại tên người dùng nhé.</div>';
        return;
      }
      box.innerHTML = data.map((p) => {
        const rel = relWith(p.id);
        let action = "";
        if (rel.type === "friend") action = '<button class="btn ghost small" data-open-chat="' + p.id + '">Nhắn tin</button>';
        else if (rel.type === "sent") action = '<button class="btn ghost small" disabled>Đã gửi mời</button>';
        else if (rel.type === "received") action = '<button class="btn small" data-goto-friends="1">Đã mời bạn — xem ở Bạn bè</button>';
        else action = '<button class="btn small" data-send-request="' + p.id + '">Kết bạn</button>';
        return '<div class="row-item">' + avatarHTML(p, 50) +
          '<span class="grow"><span class="name">' + esc(p.display_name) + '</span>' +
          '<span class="sub">@' + esc(p.username) + "</span></span>" +
          '<span class="row-actions">' + action + "</span></div>";
      }).join("");
      $$("[data-send-request]", box).forEach((b) => b.addEventListener("click", () => sendRequest(b.dataset.sendRequest)));
      $$("[data-goto-friends]", box).forEach((b) => b.addEventListener("click", () => switchTab("friends")));
      bindChatOpeners(box);
    }
    async function sendRequest(peerId) {
      try {
        const { error } = await sb.from("friendships")
          .insert({ requester_id: me.id, addressee_id: peerId, status: "pending" });
        if (error) throw error;
        toast("Đã gửi lời mời kết bạn");
        await loadFriendships();
        const inp = $("#search-input");
        if (inp) doSearch(inp.value.trim());
        updateBadges();
      } catch (err) { toast(friendlyError(err)); }
    }

    /* ---------------- render: hồ sơ của tôi ---------------- */
    function renderMe() {
      const page = $("#page-me");
      const friendCount = friendIds().length;
      page.innerHTML =
        coverHTML(myProfile, true) +
        '<div class="ig-head">' + avatarHTML(myProfile, 84) +
        '<div class="ig-stats">' +
        '<div><span class="n" id="me-stat-posts">…</span><span class="l">bài viết</span></div>' +
        '<div><span class="n">' + friendCount + '</span><span class="l">bạn bè</span></div>' +
        "</div></div>" +
        '<div class="ig-name"><b>' + esc(myProfile.display_name) + '</b> <span class="u">@' + esc(myProfile.username) + "</span></div>" +
        '<div id="me-highlights"></div>' +
        '<div id="me-post-grid"></div>' +
        '<div class="section-title">Bạn bè (' + friendCount + ")</div>" +
        '<div id="me-friends"></div>' +
        '<div class="handle-box">Bạn bè tìm thấy bạn bằng tên người dùng <b>@' + esc(myProfile.username) +
        "</b>. Gửi tên này cho bạn bè để họ kết bạn với bạn.</div>" +
        '<form id="rename-form"><div class="field"><label for="rename-input">Đổi tên hiển thị</label>' +
        '<input id="rename-input" type="text" maxlength="40" value="' + esc(myProfile.display_name) + '" /></div>' +
        '<button class="btn ghost block" type="submit">Lưu tên mới</button></form>' +
        '<div style="margin-top:10px"><button class="btn ghost block" id="avatar-btn" type="button">Đổi ảnh đại diện</button></div>' +
        '<div class="menu-list" style="margin-top:18px">' +
        '<button class="btn ghost block" id="notify-btn" type="button">' + notifyLabel() + '</button>' +
        '<button class="btn danger-ghost block" id="logout-btn" type="button">Đăng xuất</button>' +
        '<button class="btn danger-ghost block" id="me-change-server" type="button">Đổi máy chủ</button></div>';
      const coverBtn = $("#cover-change-btn", page);
      if (coverBtn) coverBtn.addEventListener("click", () => $("#file-cover").click());
      $("#rename-form", page).addEventListener("submit", async (e) => {
        e.preventDefault();
        const name = $("#rename-input").value.trim();
        if (!name) return;
        const { error } = await sb.from("profiles").update({ display_name: name }).eq("id", me.id);
        if (error) { toast(friendlyError(error)); return; }
        myProfile.display_name = name;
        profilesById.set(me.id, myProfile);
        toast("Đã đổi tên hiển thị");
        renderChats();
      });
      $("#avatar-btn", page).addEventListener("click", () => $("#file-avatar").click());
      $("#notify-btn", page).addEventListener("click", async () => {
        if (!("Notification" in window)) { toast("Trình duyệt này không hỗ trợ thông báo hệ thống."); return; }
        if (Notification.permission === "default") {
          await Notification.requestPermission().catch(() => {});
          renderMe();
        } else if (Notification.permission === "granted") {
          toast("Thông báo đang bật — có tin nhắn mới là app báo ngay.");
        } else {
          toast("Thông báo đang bị chặn. Hãy bật lại quyền thông báo cho trang này trong cài đặt trình duyệt.");
        }
      });
      $("#logout-btn", page).addEventListener("click", async () => {
        await sb.auth.signOut().catch(() => {});
        location.reload();
      });
      $("#me-change-server", page).addEventListener("click", async () => {
        await sb.auth.signOut().catch(() => {});
        teardownRealtime();
        sb = null; me = null; myProfile = null;
        showView("#view-setup");
      });
      /* Danh sách bạn bè của chính mình: mình luôn xem được */
      const friends = friendIds().map((id) => profilesById.get(id)).filter(Boolean)
        .sort((a, b) => a.display_name.localeCompare(b.display_name, "vi"));
      const mf = $("#me-friends");
      mf.innerHTML = friends.length
        ? friends.map((p) =>
            '<button type="button" class="row-item" data-view-profile="' + p.id + '">' + avatarHTML(p, 46) +
            '<span class="grow"><span class="name">' + esc(p.display_name) + '</span>' +
            '<span class="sub">@' + esc(p.username) + "</span></span></button>").join("")
        : '<div class="empty-note">Chưa có bạn nào.<br />Qua mục <b>Kết bạn</b> để tìm và gửi lời mời.</div>';
      $$("[data-view-profile]", mf).forEach((b) => b.addEventListener("click", () => {
        const p = profilesById.get(b.dataset.viewProfile);
        if (p) openUserProfile(p);
      }));
      fillMeSocial();
    }

    /* ---------------- khung chat ---------------- */
    async function openChat(peer) {
      activePeer = peer;
      $("#chat-empty").classList.add("hidden");
      const main = $("#chat-main");
      main.classList.remove("hidden");
      $("#chat-peer-avatar").innerHTML = avatarHTML(peer, 40);
      $("#chat-peer-name").textContent = displayNameFor(peer);
      $("#chat-peer-username").textContent = "@" + peer.username;
      $("#chat-pane").classList.add("open");
      hideInfo(); hideTray(); hideFind();
      const box = $("#messages");
      box.innerHTML = '<div class="empty-note">Đang tải tin nhắn…</div>';
      const { data, error } = await sb.from("messages").select("*")
        .or("and(sender_id.eq." + me.id + ",receiver_id.eq." + peer.id + "),and(sender_id.eq." + peer.id + ",receiver_id.eq." + me.id + ")")
        .order("created_at", { ascending: true }).limit(300);
      if (error) { box.innerHTML = '<div class="empty-note">' + esc(friendlyError(error)) + "</div>"; return; }
      activeMsgs = data || [];
      await loadHiddenMessages();
      await loadReactionsFor(activeMsgs.map((m) => m.id));
      applyChatTheme();
      renderMessages(true);
      await markRead(peer.id);
      updateSuggestions();
      $("#composer-input").focus();
    }
    function closeChat() {
      activePeer = null; activeMsgs = [];
      applyChatTheme();
      $("#chat-pane").classList.remove("open");
      hideInfo(); hideTray();
      if (window.innerWidth >= 860) {
        $("#chat-main").classList.add("hidden");
        $("#chat-empty").classList.remove("hidden");
      }
      renderChats();
    }
    $("#chat-back").addEventListener("click", closeChat);
    $("#call-btn").addEventListener("click", () => startCall("audio"));
    $("#video-btn").addEventListener("click", () => startCall("video"));
    $("#cam-btn").addEventListener("click", openMediaSheet);
    $("#mic-btn").addEventListener("click", () => { if (!recState) startRecording(); });
    $("#img-btn").addEventListener("click", () => $("#file-gallery").click());

    function renderMessages(scrollBottom) {
      const box = $("#messages");
      /* Tin tôi đã xóa ở phía mình thì không vẽ nữa (phía kia vẫn thấy bình thường) */
      const visMsgs = activeMsgs.filter((m) => !hiddenMsgIds.has(m.id));
      if (!visMsgs.length) {
        box.innerHTML = '<div class="empty-note"><span class="big">✉️</span>Chưa có tin nhắn nào.<br />Gửi câu đầu tiên, hoặc chạm nút nhãn dán để gửi một nhãn dán.</div>';
        return;
      }
      let html = "", lastDay = "", prev = null;
      visMsgs.forEach((m, i) => {
        const day = new Date(m.created_at).toDateString();
        if (day !== lastDay) {
          html += '<div class="day-sep"><span>' + fmtDaySep(m.created_at) + "</span></div>";
          lastDay = day; prev = null;
        }
        const grouped = prev && prev.sender_id === m.sender_id &&
          (new Date(m.created_at) - new Date(prev.created_at)) < 5 * 60 * 1000;
        const mine = m.sender_id === me.id;
        const next = visMsgs[i + 1];
        const showAvatar = !mine && (!next || next.sender_id !== m.sender_id || stickerIdOf(m.body));
        const stk = stickerIdOf(m.body);
        const cstk = customStickerUrlOf(m.body);
        const media = mediaOf(m.body);
        let inner;
        if (stk) {
          inner = '<div class="sticker-msg">' + stickerHTML(stk) + "</div>";
        } else if (media && media.type === "photo") {
          inner = '<a href="' + esc(media.url) + '" target="_blank" rel="noopener"><img class="msg-photo" src="' + esc(media.url) + '" alt="Ảnh đã gửi" loading="lazy" /></a>';
        } else if (media && media.type === "video") {
          inner = '<video class="msg-video" src="' + esc(media.url) + '" controls playsinline preload="metadata"></video>';
        } else if (media && media.type === "audio") {
          inner = '<div class="bubble audio-bubble"><span class="audio-msg">' +
            '<button type="button" class="audio-play" data-audio="' + esc(media.url) + '" aria-label="Nghe tin nhắn thoại">' + ICON_PLAY + "</button>" +
            '<span class="audio-wave"><i></i></span>' +
            '<span class="audio-dur">' + fmtDur(media.dur) + "</span></span></div>";
        } else if (sharedPostIdOf(m.body)) {
          const spId = sharedPostIdOf(m.body);
          const sp = postsCache.get(spId);
          if (!sp) ensureSharedPost(spId);
          const spAuthor = sp ? profilesById.get(sp.author_id) : null;
          const spMedia = sp && Array.isArray(sp.media) ? sp.media : [];
          const thumb = spMedia.length
            ? (spMedia[0].type === "video"
              ? '<video src="' + esc(spMedia[0].url) + '" muted playsinline preload="metadata"></video>'
              : '<img src="' + esc(spMedia[0].url) + '" alt="Ảnh bài viết" loading="lazy" />')
            : '<span class="sp-noimg">📰</span>';
          inner = '<button type="button" class="shared-post-card" data-open-post="' + spId + '">' + thumb +
            '<span class="grow"><span class="t">Bài viết' + (spAuthor ? " của " + esc(spAuthor.display_name) : "") + '</span>' +
            '<span class="s">' + esc(sp ? (sp.caption || "Chạm để xem bài viết") : "Đang tải bài viết…") + "</span></span></button>";
        } else if (cstk) {
          inner = '<div class="sticker-msg"><img class="stk-img" src="' + esc(cstk) + '" alt="Nhãn dán" loading="lazy" /></div>';
        } else {
          inner = '<div class="bubble" data-mid="' + m.id + '">' + esc(m.body) + "</div>";
        }
        const reacts = reactionsByMsg.get(m.id) || [];
        let reactBar = "";
        if (reacts.length) {
          const byEmoji = {};
          reacts.forEach((r) => { (byEmoji[r.emoji] = byEmoji[r.emoji] || []).push(r.user_id); });
          reactBar = '<div class="react-bar">' + Object.keys(byEmoji).map((e) => {
            const mineR = byEmoji[e].includes(me.id);
            return '<button type="button" class="react-chip' + (mineR ? " mine" : "") + '" data-react-chip="' + m.id + '" data-emoji="' + esc(e) + '">' +
              e + (byEmoji[e].length > 1 ? " " + byEmoji[e].length : "") + "</button>";
          }).join("") + "</div>";
        }
        html += '<div class="msg-row ' + (mine ? "mine" : "") + (grouped ? " grouped" : "") + '">' +
          (mine ? "" : '<span class="msg-avatar">' + (showAvatar && activePeer ? avatarHTML(activePeer, 28) : "") + "</span>") +
          '<div class="msg-stack">' + inner + reactBar +
          '<div class="msg-time">' + fmtClock(m.created_at) + "</div></div>" +
          '<button type="button" class="react-btn" data-react-btn="' + m.id + '" aria-label="Thả cảm xúc cho tin nhắn này">' + ICON_SMILE + "</button>" +
          '<button type="button" class="react-btn" data-del-btn="' + m.id + '" aria-label="Xóa tin nhắn này ở phía bạn">' + ICON_TRASH + "</button></div>";
        prev = m;
      });
      const lastMine = [...visMsgs].reverse().find((m) => m.sender_id === me.id);
      if (lastMine && lastMine.read_at) html += '<div class="seen-note">Đã xem ' + fmtClock(lastMine.read_at) + "</div>";
      const prevScroll = box.scrollTop;
      box.innerHTML = html;
      bindMessageMedia(box);
      if (scrollBottom) box.scrollTop = box.scrollHeight;
      else box.scrollTop = prevScroll;
    }

    async function markRead(peerId) {
      if (!unreadByPeer.get(peerId)) { updateBadges(); return; }
      const { error } = await sb.from("messages")
        .update({ read_at: new Date().toISOString() })
        .eq("sender_id", peerId).eq("receiver_id", me.id).is("read_at", null);
      if (!error) {
        unreadByPeer.delete(peerId);
        activeMsgs.forEach((m) => { if (m.sender_id === peerId && !m.read_at) m.read_at = new Date().toISOString(); });
        updateBadges();
        renderChats();
      }
    }

    /* ---------------- gửi tin chữ + nhãn dán ---------------- */
    async function sendBody(body) {
      if (!activePeer) return;
      const peer = activePeer;
      const { data, error } = await sb.from("messages")
        .insert({ sender_id: me.id, receiver_id: peer.id, body })
        .select().single();
      if (error) { toast(friendlyError(error)); return; }
      if (activePeer && activePeer.id === peer.id) {
        if (!activeMsgs.some((m) => m.id === data.id)) {
          activeMsgs.push(data);
          renderMessages(true);
        }
      }
      lastMsgByPeer.set(peer.id, data);
      if (currentTab === "chats") renderChats();
    }
    function sendSticker(id) { sendBody(stickerCode(id)); }

    const composerInput = $("#composer-input");
    const sendBtn = $("#send-btn");
    function syncComposer() {
      const has = !!composerInput.value.trim();
      sendBtn.disabled = !has || !activePeer;
      $("#composer").classList.toggle("typing", has);
      composerInput.style.height = "auto";
      composerInput.style.height = Math.min(composerInput.scrollHeight, 110) + "px";
    }
    function updateSuggestions() {
      const row = $("#suggest-row");
      const ids = activePeer ? suggestStickers(composerInput.value) : [];
      const customs = activePeer ? customSuggestions(composerInput.value) : [];
      if (!ids.length && !customs.length) { row.classList.add("hidden"); row.innerHTML = ""; return; }
      row.innerHTML = '<span class="suggest-label">Nhãn dán gợi ý</span>' +
        ids.map((id) =>
          '<button type="button" class="suggest-chip" data-sticker="' + id + '" aria-label="Gửi nhãn dán">' + stickerHTML(id) + "</button>"
        ).join("") +
        customs.map((r) =>
          '<button type="button" class="suggest-chip" data-custom-sticker="' + r.id + '" aria-label="Gửi nhãn dán tự thêm"><img class="suggest-img" src="' + esc(r.url) + '" alt="Nhãn dán" loading="lazy" /></button>'
        ).join("");
      row.classList.remove("hidden");
      $$("[data-sticker]", row).forEach((b) => b.addEventListener("click", () => sendSticker(b.dataset.sticker)));
      $$("[data-custom-sticker]", row).forEach((b) => b.addEventListener("click", () => {
        const r = customStickers.find((x) => String(x.id) === b.dataset.customSticker);
        if (r) sendCustomSticker(r.url);
      }));
    }
    composerInput.addEventListener("input", () => { syncComposer(); updateSuggestions(); });
    composerInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        $("#composer").requestSubmit();
      }
    });
    $("#composer").addEventListener("submit", async (e) => {
      e.preventDefault();
      const body = composerInput.value.trim();
      if (!body || !activePeer) return;
      composerInput.value = ""; syncComposer(); updateSuggestions();
      await sendBody(body);
    });

    /* ---------------- khay nhãn dán (TikTok) ---------------- */
    const TRAY_CATS = [
      { id: "hot", label: "Thịnh hành" },
      { id: "meme", label: "Meme" },
      { id: "mine", label: "Của bạn" },
      { id: "cuoi", label: "😂" },
      { id: "yeu", label: "❤️" },
      { id: "buon", label: "🥺" },
      { id: "gian", label: "😡" }
    ];
    const TRENDING = ["meme-hehe", "e-haha", "meme-hay", "e-love", "meme-omg", "e-thumb", "svg-cat", "e-cry", "meme-aok", "e-fire", "svg-heart", "e-party", "meme-khakha", "e-cool", "svg-fire", "e-wave", "meme-iu", "e-yum"];
    let trayCat = "hot";
    let trayQuery = "";
    function trayList() {
      let ids;
      if (trayCat === "mine") ids = customStickers.map((r) => "custom:" + r.id);
      else if (trayCat === "meme") ids = MEME_STICKERS.map((m) => m.id);
      else if (trayCat === "cuoi") ids = STICKERS.map((s) => s.id).filter((id) => tagsOf(id).some((t) => ["cười", "haha", "chết cười", "vui"].includes(t)));
      else if (trayCat === "yeu") ids = STICKERS.map((s) => s.id).filter((id) => tagsOf(id).some((t) => ["yêu", "tim", "thích", "thương", "iu"].includes(t)));
      else if (trayCat === "buon") ids = STICKERS.map((s) => s.id).filter((id) => tagsOf(id).some((t) => ["buồn", "khóc", "xin", "năn nỉ", "huhu"].includes(t)));
      else if (trayCat === "gian") ids = STICKERS.map((s) => s.id).filter((id) => tagsOf(id).some((t) => ["giận", "tức", "hờn"].includes(t)));
      else ids = TRENDING.slice();
      if (trayCat === "hot") {
        const rest = STICKERS.map((s) => s.id).filter((id) => !ids.includes(id));
        ids = ids.concat(rest).concat(customStickers.map((r) => "custom:" + r.id));
      }
      if (trayQuery) {
        const q = trayQuery.toLowerCase();
        ids = STICKERS.map((s) => s.id).filter((id) =>
          tagsOf(id).some((t) => t.includes(q)) || (MEME_BY_ID[id] && MEME_BY_ID[id].cap.toLowerCase().includes(q)));
        ids = ids.concat(customStickers
          .filter((r) => String(r.keywords || "").toLowerCase().includes(q))
          .map((r) => "custom:" + r.id));
      }
      return ids;
    }
    function renderTray() {
      const chips = $("#tray-chips");
      chips.innerHTML = TRAY_CATS.map((c) =>
        '<button type="button" class="tray-chip' + (trayCat === c.id && !trayQuery ? " on" : "") + '" data-cat="' + c.id + '">' + c.label + "</button>"
      ).join("");
      $$("[data-cat]", chips).forEach((b) => b.addEventListener("click", () => {
        trayCat = b.dataset.cat; trayQuery = ""; $("#tray-search-input").value = ""; renderTray();
      }));
      const ids = trayList();
      const grid = $("#tray-grid");
      grid.classList.toggle("meme-grid", trayCat === "meme" || trayCat === "mine" || !!trayQuery);
      if (!ids.length) {
        grid.innerHTML = trayCat === "mine" && !trayQuery
          ? '<div class="empty-note" style="grid-column:1/-1">Chưa có nhãn dán tự thêm nào.<br />Bấm nút <b>“Thêm nhãn dán của bạn”</b> ở trên để tải ảnh meme của bạn lên dùng chung.</div>'
          : '<div class="empty-note" style="grid-column:1/-1">Không thấy nhãn dán nào khớp. Thử từ khóa khác như “cười”, “yêu”, “ok”, “ngủ”…</div>';
        return;
      }
      grid.innerHTML = ids.map((id) => {
        if (String(id).startsWith("custom:")) {
          const r = customStickers.find((x) => "custom:" + x.id === id);
          if (!r) return "";
          return '<button type="button" class="tray-item" data-custom-sticker="' + r.id + '" aria-label="Gửi nhãn dán tự thêm"><img class="tray-img" src="' + esc(r.url) + '" alt="Nhãn dán tự thêm" loading="lazy" /></button>';
        }
        return '<button type="button" class="tray-item" data-sticker="' + id + '" aria-label="Gửi nhãn dán">' + stickerHTML(id) + "</button>";
      }).join("");
      $$("[data-sticker]", grid).forEach((b) => b.addEventListener("click", () => {
        sendSticker(b.dataset.sticker);
        hideTray();
      }));
      $$("[data-custom-sticker]", grid).forEach((b) => b.addEventListener("click", () => {
        const r = customStickers.find((x) => String(x.id) === b.dataset.customSticker);
        if (r) { sendCustomSticker(r.url); hideTray(); }
      }));
    }
    function showTray() {
      renderTray();
      $("#sticker-tray").classList.remove("hidden");
      $("#sticker-btn").classList.add("on");
      const box = $("#messages"); box.scrollTop = box.scrollHeight;
    }
    function hideTray() {
      $("#sticker-tray").classList.add("hidden");
      $("#sticker-btn").classList.remove("on");
    }
    $("#sticker-btn").addEventListener("click", () => {
      if ($("#sticker-tray").classList.contains("hidden")) showTray(); else hideTray();
    });
    $("#tray-close").addEventListener("click", hideTray);
    $("#tray-search-input").addEventListener("input", (e) => {
      trayQuery = e.target.value.trim();
      renderTray();
    });

    /* ---------------- tìm trong đoạn chat ---------------- */
    function hideFind() {
      $("#find-bar").classList.add("hidden");
      $$(".bubble.found").forEach((b) => b.classList.remove("found"));
    }
    $("#find-close").addEventListener("click", hideFind);
    $("#find-input").addEventListener("input", (e) => {
      const q = e.target.value.trim().toLowerCase();
      $$(".bubble.found").forEach((b) => b.classList.remove("found"));
      if (!q) return;
      const hit = activeMsgs.find((m) => !stickerIdOf(m.body) && m.body.toLowerCase().includes(q));
      if (hit) {
        const el = $('.bubble[data-mid="' + hit.id + '"]');
        if (el) { el.classList.add("found"); el.scrollIntoView({ block: "center", behavior: "smooth" }); }
      }
    });

    /* ---------------- màn hình thông tin đoạn chat ---------------- */
    function hideInfo() { $("#chat-info").classList.add("hidden"); }
    $("#peer-id-btn").addEventListener("click", () => { if (activePeer) renderInfo(); });
    function renderInfo() {
      const p = activePeer;
      if (!p) return;
      const panel = $("#chat-info");
      const stkMsgs = activeMsgs.filter((m) => !hiddenMsgIds.has(m.id) && (stickerIdOf(m.body) || customStickerUrlOf(m.body)));
      const muted = mutedPeers.has(p.id);
      const rel = relWith(p.id);
      const ICON = {
        user: '<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="8" r="4" stroke="currentColor" stroke-width="1.9"/><path d="M4 21v-1a8 8 0 0 1 16 0v1" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>',
        search: '<svg viewBox="0 0 24 24" fill="none"><circle cx="11" cy="11" r="7" stroke="currentColor" stroke-width="1.9"/><path d="m20.5 20.5-4-4" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>',
        bell: '<svg viewBox="0 0 24 24" fill="none"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.94 1.94 0 0 0 3.4 0" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>',
        dots: '<svg viewBox="0 0 24 24" fill="none"><circle cx="5" cy="12" r="1.8" fill="currentColor"/><circle cx="12" cy="12" r="1.8" fill="currentColor"/><circle cx="19" cy="12" r="1.8" fill="currentColor"/></svg>',
        palette: '<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.9"/><circle cx="8.5" cy="10" r="1.3" fill="currentColor"/><circle cx="12" cy="7.5" r="1.3" fill="currentColor"/><circle cx="15.5" cy="10" r="1.3" fill="currentColor"/><path d="M12 21a2.6 2.6 0 0 1 0-5.2h1.4A3.6 3.6 0 0 0 17 12" stroke="currentColor" stroke-width="1.9"/></svg>',
        image: '<svg viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="18" height="18" rx="3" stroke="currentColor" stroke-width="1.9"/><circle cx="9" cy="9" r="2" stroke="currentColor" stroke-width="1.9"/><path d="m21 15-4.5-4.5L6 21" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>',
        nick: '<svg viewBox="0 0 24 24" fill="none"><circle cx="10" cy="8" r="3.6" stroke="currentColor" stroke-width="1.9"/><path d="M3.5 20a6.5 6.5 0 0 1 11-4.9M15.5 21l1.2-4.2L21 18l-3.2 3.2-2.3-.2Z" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>',
        timer: '<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="13" r="8" stroke="currentColor" stroke-width="1.9" stroke-dasharray="3.5 3"/><path d="M12 9.5V13l2.5 1.5M9.5 2.5h5" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>',
        lock: '<svg viewBox="0 0 24 24" fill="none"><rect x="4" y="11" width="16" height="10" rx="2" stroke="currentColor" stroke-width="1.9"/><path d="M8 11V7a4 4 0 0 1 8 0v4" stroke="currentColor" stroke-width="1.9"/></svg>',
        group: '<svg viewBox="0 0 24 24" fill="none"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/><circle cx="9" cy="7" r="4" stroke="currentColor" stroke-width="1.9"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75M19 8v6M22 11h-6" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>',
        chev: '<svg viewBox="0 0 24 24" fill="none"><path d="m9 6 6 6-6 6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
      };
      const row = (icon, t, s, act) =>
        '<button type="button" class="info-row" data-info-act="' + act + '"><span class="ic">' + icon + '</span>' +
        '<span class="grow"><span class="t">' + t + "</span>" + (s ? '<span class="s">' + s + "</span>" : "") +
        '</span><span class="chev">' + ICON.chev + "</span></button>";
      panel.innerHTML =
        '<div class="info-top"><button class="circle-btn" id="info-back" type="button" aria-label="Quay lại">' +
        '<svg viewBox="0 0 24 24" fill="none" style="width:21px;height:21px"><path d="M15 18l-6-6 6-6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div>' +
        '<div class="info-hero">' + avatarHTML(p, 96) + "<h3>" + esc(displayNameFor(p)) + "</h3><p>@" + esc(p.username) + "</p></div>" +
        '<div class="info-actions">' +
        '<button type="button" class="info-action" data-info-act="profile"><span class="ic">' + ICON.user + '</span><span>Trang cá nhân</span></button>' +
        '<button type="button" class="info-action" data-info-act="search"><span class="ic">' + ICON.search + '</span><span>Tìm kiếm</span></button>' +
        '<button type="button" class="info-action" data-info-act="mute"><span class="ic">' + ICON.bell + '</span><span>' + (muted ? "Bật" : "Tắt") + "</span></button>" +
        '<button type="button" class="info-action" data-info-act="more"><span class="ic">' + ICON.dots + '</span><span>Lựa chọn</span></button>' +
        "</div>" +
        '<div class="info-menu">' +
        row(ICON.palette, "Tùy chỉnh", chatThemeOf(p.id) ? "Đang dùng màu riêng của đoạn chat này" : "Màu chung của cả hai người trong đoạn chat", "theme") +
        row(ICON.image, "Ảnh nền đoạn chat", chatBgOf(p.id) ? "Đang dùng ảnh nền chung của đoạn chat này" : "Ảnh nền chung của cả hai người trong đoạn chat", "bg") +
        row(ICON.nick, "Biệt danh", nickFor(p.id) || "", "nick") +
        row(ICON.timer, "Tin nhắn tự hủy", "Tắt", "vanish") +
        row(ICON.lock, "Quyền riêng tư và an toàn", "", "privacy") +
        row(ICON.group, "Tạo nhóm chat", "", "group") +
        "</div>" +
        '<div id="info-extra"></div>' +
        '<div class="section-title" style="margin-left:2px">Nhãn dán đã chia sẻ trong đoạn chat (' + stkMsgs.length + ")</div>" +
        (stkMsgs.length
          ? '<div class="shared-grid">' + stkMsgs.slice(-24).map((m) => {
              const sid = stickerIdOf(m.body);
              if (sid) return '<div class="cell">' + stickerHTML(sid) + "</div>";
              return '<div class="cell"><img class="cell-img" src="' + esc(customStickerUrlOf(m.body)) + '" alt="Nhãn dán" loading="lazy" /></div>';
            }).join("") + "</div>"
          : '<p class="hint" style="padding:0 2px">Chưa có nhãn dán nào được gửi trong đoạn chat này. Chạm nút nhãn dán cạnh ô soạn tin để gửi cái đầu tiên.</p>') +
        '<p class="hint" style="padding:14px 2px 0">Đoạn chat này có tổng cộng ' + activeMsgs.filter((m) => !hiddenMsgIds.has(m.id)).length + " tin nhắn đã tải.</p>";
      panel.classList.remove("hidden");
      $("#info-back").addEventListener("click", hideInfo);
      $$("[data-info-act]", panel).forEach((b) => b.addEventListener("click", () => infoAction(b.dataset.infoAct)));
    }
    function infoAction(act) {
      const p = activePeer;
      if (!p) return;
      const extra = $("#info-extra");
      if (act === "profile") {
        hideInfo();
        openUserProfile(p);
      } else if (act === "search") {
        hideInfo();
        $("#find-bar").classList.remove("hidden");
        $("#find-input").focus();
      } else if (act === "mute") {
        if (mutedPeers.has(p.id)) { mutedPeers.delete(p.id); toast("Đã bật lại thông báo cho " + p.display_name); }
        else { mutedPeers.add(p.id); toast("Đã tắt thông báo cho " + p.display_name + " trong lần mở này"); }
        renderInfo();
      } else if (act === "more") {
        extra.innerHTML =
          '<div class="menu-list" style="padding:10px 0 0">' +
          '<button class="btn danger-ghost block" id="unfriend-btn" type="button">Hủy kết bạn với ' + esc(p.display_name) + "</button></div>";
        $("#unfriend-btn").addEventListener("click", async (e) => {
          const btn = e.currentTarget;
          if (btn.dataset.confirm !== "1") {
            btn.dataset.confirm = "1";
            btn.textContent = "Bấm lần nữa để xác nhận hủy kết bạn";
            return;
          }
          const rel = relWith(p.id);
          if (rel.row) {
            const { error } = await sb.from("friendships").delete().eq("id", rel.row.id);
            if (error) { toast(friendlyError(error)); return; }
          }
          await loadFriendships();
          updateBadges();
          hideInfo(); closeChat(); switchTab("chats");
          toast("Đã hủy kết bạn");
        });
      } else if (act === "theme") {
        renderThemePicker(extra);
      } else if (act === "bg") {
        renderBgPicker(extra);
      } else if (act === "nick") {
        renderNickEditor(extra);
      } else if (act === "vanish") {
        toast("Bản này chưa có tin nhắn tự hủy.");
      } else if (act === "privacy") {
        toast("Tin nhắn lưu trên máy chủ Supabase của chính bạn; chỉ hai người trong đoạn chat đọc được.");
      } else if (act === "group") {
        toast("App hiện chỉ chat 1-1, chưa có nhóm chat.");
      }
    }

    /* ---------------- nhãn dán tự thêm (dùng chung qua Supabase) ---------------- */
    async function loadCustomStickers() {
      try {
        const { data, error } = await sb.from("stickers").select("*")
          .order("created_at", { ascending: false }).limit(200);
        if (error) throw error;
        customStickers = data || [];
      } catch (_) {
        /* Bảng stickers chưa có (chưa chạy SQL mới) — bỏ qua, bộ có sẵn vẫn dùng được */
        customStickers = customStickers || [];
      }
    }
    function sendCustomSticker(url) { sendBody("[[img:" + url + "]]"); }
    function customSuggestions(text) {
      const t = " " + String(text || "").toLowerCase() + " ";
      return customStickers.filter((r) =>
        String(r.keywords || "").toLowerCase().split(",")
          .map((k) => k.trim()).filter((k) => k.length >= 2)
          .some((k) => t.includes(k))
      ).slice(0, 4);
    }
    $("#add-sticker-toggle").addEventListener("click", () => {
      $("#tray-add-form").classList.toggle("hidden");
    });
    $("#add-sticker-upload").addEventListener("click", async () => {
      const fileInp = $("#add-sticker-file");
      const file = fileInp.files && fileInp.files[0];
      if (!file) { toast("Hãy chọn một ảnh meme trước"); return; }
      if (!/^image\//.test(file.type)) { toast("File phải là ảnh"); return; }
      if (file.size > 3 * 1024 * 1024) { toast("Ảnh hơi nặng — chọn ảnh dưới 3MB nhé"); return; }
      const btn = $("#add-sticker-upload");
      btn.disabled = true; btn.textContent = "Đang tải lên…";
      try {
        const ext = (file.name.split(".").pop() || "png").toLowerCase().replace(/[^a-z0-9]/g, "") || "png";
        const path = me.id + "/" + Date.now() + "." + ext;
        const up = await sb.storage.from("stickers").upload(path, file, { contentType: file.type, upsert: false });
        if (up.error) throw up.error;
        const url = sb.storage.from("stickers").getPublicUrl(path).data.publicUrl;
        const ins = await sb.from("stickers").insert({
          url, keywords: $("#add-sticker-keywords").value.trim(), created_by: me.id
        });
        if (ins.error) throw ins.error;
        await loadCustomStickers();
        trayCat = "mine"; trayQuery = ""; $("#tray-search-input").value = "";
        renderTray();
        fileInp.value = ""; $("#add-sticker-keywords").value = "";
        $("#tray-add-form").classList.add("hidden");
        toast("Đã thêm nhãn dán — mọi người đều dùng được");
      } catch (err) {
        const m = (err && err.message) || "";
        if (/bucket|stickers|relation|schema cache|not found/i.test(m)) {
          toast("Chưa có kho nhãn dán trên máy chủ — hãy chạy lại đoạn SQL cài đặt mới (có trong app) trong Supabase rồi thử lại.");
        } else {
          toast(friendlyError(err));
        }
      } finally {
        btn.disabled = false; btn.textContent = "Tải lên & dùng chung";
      }
    });

    /* ---------------- realtime ---------------- */
    function teardownRealtime() {
      rtChannels.forEach((ch) => { try { sb.removeChannel(ch); } catch (_) {} });
      rtChannels = [];
    }
    function subscribeRealtime() {
      teardownRealtime();
      const onMsg = async (payload) => {
        const m = payload.new;
        if (!m || !m.id) return;
        const peerId = m.sender_id === me.id ? m.receiver_id : m.sender_id;
        await fetchProfiles([peerId]);
        const prevLast = lastMsgByPeer.get(peerId);
        if (!prevLast || new Date(m.created_at) >= new Date(prevLast.created_at)) lastMsgByPeer.set(peerId, m);
        if (activePeer && activePeer.id === peerId) {
          if (!activeMsgs.some((x) => x.id === m.id)) {
            activeMsgs.push(m);
            renderMessages(true);
          }
          if (m.receiver_id === me.id) markRead(peerId);
        } else if (m.receiver_id === me.id) {
          unreadByPeer.set(peerId, (unreadByPeer.get(peerId) || 0) + 1);
          if (!mutedPeers.has(peerId)) {
            const p = profilesById.get(peerId);
            toast("Tin nhắn mới" + (p ? " từ " + p.display_name : ""));
          }
        }
        /* Thông báo (âm thanh + thông báo hệ thống) chỉ cho tin của người
           khác gửi tới, và chỉ khi mình không đang xem đúng đoạn chat đó */
        if (m.receiver_id === me.id && m.sender_id !== me.id && !mutedPeers.has(peerId)) {
          const viewing = activePeer && activePeer.id === peerId && !document.hidden;
          if (!viewing) notifyIncoming(peerId, m);
        }
        updateBadges();
        if (currentTab === "chats") renderChats();
      };
      const onMsgUpdate = (payload) => {
        const m = payload.new;
        if (!m) return;
        const idx = activeMsgs.findIndex((x) => x.id === m.id);
        if (idx >= 0) { activeMsgs[idx] = m; renderMessages(false); }
      };
      const onFriend = async () => {
        await loadFriendships();
        updateBadges();
        /* Bạn kia vừa đổi màu / ảnh nền đoạn chat / biệt danh -> áp dụng ngay phía mình */
        if (activePeer) {
          applyChatTheme();
          const nm = $("#chat-peer-name");
          if (nm) nm.textContent = displayNameFor(activePeer);
          const av = $("#chat-peer-avatar");
          if (av) av.innerHTML = avatarHTML(activePeer, 40);
        }
        if (currentTab === "friends") renderFriends();
        if (currentTab === "chats") renderChats();
      };
      rtChannels.push(
        sb.channel("msg-in").on("postgres_changes",
          { event: "INSERT", schema: "public", table: "messages", filter: "receiver_id=eq." + me.id }, onMsg).subscribe()
      );
      rtChannels.push(
        sb.channel("msg-out").on("postgres_changes",
          { event: "INSERT", schema: "public", table: "messages", filter: "sender_id=eq." + me.id }, onMsg)
          .on("postgres_changes",
          { event: "UPDATE", schema: "public", table: "messages", filter: "sender_id=eq." + me.id }, onMsgUpdate).subscribe()
      );
      rtChannels.push(
        sb.channel("fr-in").on("postgres_changes",
          { event: "INSERT", schema: "public", table: "friendships", filter: "addressee_id=eq." + me.id }, onFriend)
          .on("postgres_changes",
          { event: "UPDATE", schema: "public", table: "friendships", filter: "addressee_id=eq." + me.id }, onFriend).subscribe()
      );
      rtChannels.push(
        sb.channel("fr-out").on("postgres_changes",
          { event: "*", schema: "public", table: "friendships", filter: "requester_id=eq." + me.id }, onFriend).subscribe()
      );
      rtChannels.push(
        sb.channel("stk-all").on("postgres_changes",
          { event: "INSERT", schema: "public", table: "stickers" }, async () => {
            await loadCustomStickers();
            if (!$("#sticker-tray").classList.contains("hidden")) renderTray();
            updateSuggestions();
          }).subscribe()
      );
    }

    /* ================================================================
       TÍNH NĂNG MỚI: gửi ảnh/video, ghi âm, gọi thoại/video,
       ảnh đại diện, biệt danh, màu + ảnh nền riêng từng đoạn chat,
       thả cảm xúc tin nhắn, thông báo tin nhắn mới,
       xóa tin nhắn ở phía mình (chỉ ẩn với người bấm, phía kia vẫn thấy).
       Media lưu ở bucket "media" trên Supabase Storage; tin media
       dùng thân dạng [[photo:url]] / [[video:url]] / [[audio:url|giây]].
       ================================================================ */
    const ICON_PLAY = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5-11-6.5Z"/></svg>';
    const ICON_PAUSE = '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>';
    const ICON_SMILE = '<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.8"/><circle cx="9" cy="10" r="0.6" fill="currentColor"/><circle cx="15" cy="10" r="0.6" fill="currentColor"/><path d="M8.5 14a4.5 4.5 0 0 0 7 0" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
    const ICON_TRASH = '<svg viewBox="0 0 24 24" fill="none"><path d="M3 6h18M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2m2 0v14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    const ICON_PHONE = '<svg viewBox="0 0 24 24" fill="none"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.13.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.25a2 2 0 0 1 2.1-.45c.9.34 1.84.57 2.8.7A2 2 0 0 1 22 16.9Z" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    const ICON_MIC = '<svg viewBox="0 0 24 24" fill="none"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/><path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v3" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    const ICON_VID = '<svg viewBox="0 0 24 24" fill="none"><path d="m22 8-6 4 6 4V8Z" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><rect x="2" y="6" width="14" height="12" rx="2" stroke="currentColor" stroke-width="1.8"/></svg>';
    const ICON_CAM = '<svg viewBox="0 0 24 24" fill="none"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2Z" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/><circle cx="12" cy="13" r="4" stroke="currentColor" stroke-width="1.9"/></svg>';
    const ICON_IMG = '<svg viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="18" height="18" rx="3" stroke="currentColor" stroke-width="1.9"/><circle cx="9" cy="9" r="2" stroke="currentColor" stroke-width="1.9"/><path d="m21 15-4.5-4.5L6 21" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>';

    function mediaOf(body) {
      if (typeof body !== "string") return null;
      let mm = body.match(/^\[\[(photo|video):(https?:\/\/[^\]]+)\]\]$/);
      if (mm) return { type: mm[1], url: mm[2] };
      mm = body.match(/^\[\[audio:(https?:\/\/[^\]|]+)(?:\|(\d+))?\]\]$/);
      if (mm) return { type: "audio", url: mm[1], dur: Number(mm[2] || 0) };
      return null;
    }
    function fmtDur(sec) {
      sec = Math.max(0, Math.floor(sec || 0));
      return Math.floor(sec / 60) + ":" + String(sec % 60).padStart(2, "0");
    }

    /* ---------------- tải media lên Storage ---------------- */
    async function uploadMediaFile(file) {
      try {
        const extFromType = {
          "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "image/gif": "gif",
          "video/mp4": "mp4", "video/webm": "webm", "video/quicktime": "mov",
          "audio/webm": "webm", "audio/ogg": "ogg", "audio/mp4": "m4a", "audio/mpeg": "mp3"
        };
        let ext = file.name && file.name.includes(".")
          ? file.name.split(".").pop().toLowerCase().replace(/[^a-z0-9]/g, "") : "";
        if (!ext || ext.length > 5) ext = extFromType[file.type] || "bin";
        const path = me.id + "/" + Date.now() + "-" + Math.random().toString(36).slice(2, 8) + "." + ext;
        const up = await sb.storage.from("media").upload(path, file, { contentType: file.type || undefined, upsert: false });
        if (up.error) throw up.error;
        return sb.storage.from("media").getPublicUrl(path).data.publicUrl;
      } catch (err) {
        const m = (err && err.message) || "";
        if (/bucket|not found/i.test(m)) {
          toast("Chưa có kho media trên máy chủ — hãy chạy phần SQL cập nhật mới (có trong màn hình kết nối của app) trong Supabase rồi thử lại.");
        } else {
          toast(friendlyError(err));
        }
        return null;
      }
    }
    async function sendMediaFile(file) {
      if (!file || !activePeer) return;
      const isVideo = /^video\//.test(file.type);
      const isImage = /^image\//.test(file.type);
      if (!isVideo && !isImage) { toast("File này không phải ảnh hoặc video."); return; }
      if (file.size > 50 * 1024 * 1024) { toast("File hơi lớn — chọn file dưới 50MB nhé."); return; }
      let upFile = file;
      if (isImage) {
        upFile = await cropImage(file, { title: "Chỉnh sửa ảnh", aspect: "free" });
        if (!upFile) return;
      }
      toast(isVideo ? "Đang tải video lên…" : "Đang tải ảnh lên…");
      const url = await uploadMediaFile(upFile);
      if (url) sendBody("[[" + (isVideo ? "video" : "photo") + ":" + url + "]]");
    }
    ["#file-gallery", "#file-camera-photo", "#file-camera-video"].forEach((sel) => {
      $(sel).addEventListener("change", (e) => {
        const file = e.target.files && e.target.files[0];
        e.target.value = "";
        if (file) sendMediaFile(file);
      });
    });

    /* ---------------- bảng chọn (action sheet) ---------------- */
    function openSheet(items) {
      const root = $("#sheet-root");
      root.innerHTML = '<div class="sheet-mask"><div class="sheet">' +
        items.map((it, i) => '<button type="button" class="sheet-item" data-sheet="' + i + '">' + it.icon + "<span>" + esc(it.label) + "</span></button>").join("") +
        '<button type="button" class="sheet-item" data-sheet="-1"><span>Hủy</span></button></div></div>';
      const close = () => { root.innerHTML = ""; };
      $(".sheet-mask", root).addEventListener("click", (e) => { if (e.target.classList.contains("sheet-mask")) close(); });
      $$("[data-sheet]", root).forEach((b) => b.addEventListener("click", () => {
        const idx = Number(b.dataset.sheet);
        close();
        if (idx >= 0 && items[idx]) items[idx].fn();
      }));
    }
    function openMediaSheet() {
      if (!activePeer) return;
      openSheet([
        { label: "Chụp ảnh", icon: ICON_CAM, fn: () => $("#file-camera-photo").click() },
        { label: "Quay video", icon: ICON_VID, fn: () => $("#file-camera-video").click() },
        { label: "Chọn ảnh / video từ thư viện", icon: ICON_IMG, fn: () => $("#file-gallery").click() }
      ]);
    }

    /* ---------------- ghi âm tin nhắn thoại ---------------- */
    let recState = null;
    async function startRecording() {
      if (!activePeer || recState) return;
      if (!navigator.mediaDevices || !window.MediaRecorder) {
        toast("Trình duyệt này chưa hỗ trợ ghi âm.");
        return;
      }
      let stream;
      try {
        stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      } catch (_) {
        toast("Không mở được mic — hãy cấp quyền ghi âm cho trình duyệt.");
        return;
      }
      const mr = new MediaRecorder(stream);
      const chunks = [];
      const startedAt = Date.now();
      mr.ondataavailable = (e) => { if (e.data && e.data.size) chunks.push(e.data); };
      recState = { mr, stream, chunks, startedAt, timer: null };
      mr.start();
      $("#composer").classList.add("hidden");
      $("#rec-bar").classList.remove("hidden");
      const timeEl = $("#rec-time");
      timeEl.textContent = "0:00";
      recState.timer = setInterval(() => {
        timeEl.textContent = fmtDur(Math.floor((Date.now() - startedAt) / 1000));
      }, 250);
    }
    function stopRecording(send) {
      if (!recState) return;
      const st = recState;
      recState = null;
      clearInterval(st.timer);
      $("#rec-bar").classList.add("hidden");
      $("#composer").classList.remove("hidden");
      st.mr.onstop = async () => {
        st.stream.getTracks().forEach((t) => t.stop());
        if (!send) return;
        const dur = Math.max(1, Math.round((Date.now() - st.startedAt) / 1000));
        const type = st.mr.mimeType || "audio/webm";
        const blob = new Blob(st.chunks, { type });
        const file = new File([blob], "voice-" + Date.now() + ".webm", { type });
        toast("Đang gửi tin nhắn thoại…");
        const url = await uploadMediaFile(file);
        if (url) sendBody("[[audio:" + url + "|" + dur + "]]");
      };
      try { st.mr.stop(); } catch (_) {
        st.stream.getTracks().forEach((t) => t.stop());
      }
    }
    $("#rec-cancel").addEventListener("click", () => stopRecording(false));
    $("#rec-send").addEventListener("click", () => stopRecording(true));

    /* ---------------- nghe tin nhắn thoại ---------------- */
    let audioPlayer = null;
    function stopAudio() {
      if (!audioPlayer) return;
      try { audioPlayer.el.pause(); } catch (_) {}
      audioPlayer.btn.innerHTML = ICON_PLAY;
      if (audioPlayer.wave) audioPlayer.wave.style.width = "0%";
      audioPlayer = null;
    }
    function toggleAudio(btn) {
      const url = btn.dataset.audio;
      if (audioPlayer && audioPlayer.btn === btn) {
        if (audioPlayer.el.paused) audioPlayer.el.play().catch(() => {});
        else audioPlayer.el.pause();
        return;
      }
      stopAudio();
      const el = new Audio(url);
      const wave = btn.parentElement ? btn.parentElement.querySelector(".audio-wave i") : null;
      audioPlayer = { el, btn, wave };
      btn.innerHTML = ICON_PAUSE;
      el.addEventListener("timeupdate", () => {
        if (wave && el.duration) wave.style.width = (el.currentTime / el.duration * 100) + "%";
      });
      el.addEventListener("play", () => { btn.innerHTML = ICON_PAUSE; });
      el.addEventListener("pause", () => { btn.innerHTML = ICON_PLAY; });
      el.addEventListener("ended", stopAudio);
      el.play().catch(() => {});
    }

    /* ---------------- thả cảm xúc tin nhắn ---------------- */
    const REACTION_EMOJIS = ["❤️", "😂", "😮", "😢", "😡", "👍"];
    const reactionsByMsg = new Map();
    async function loadReactionsFor(ids) {
      const uniq = Array.from(new Set(ids)).filter(Boolean);
      if (!uniq.length) return;
      try {
        const { data, error } = await sb.from("message_reactions").select("*").in("message_id", uniq);
        if (error) throw error;
        uniq.forEach((id) => reactionsByMsg.set(id, []));
        (data || []).forEach((r) => {
          if (!reactionsByMsg.has(r.message_id)) reactionsByMsg.set(r.message_id, []);
          reactionsByMsg.get(r.message_id).push(r);
        });
      } catch (_) { /* Bảng cảm xúc chưa có (chưa chạy SQL cập nhật) — bỏ qua */ }
    }
    async function toggleReaction(mid, emoji) {
      const list = reactionsByMsg.get(mid) || [];
      const mine = list.find((r) => r.user_id === me.id);
      try {
        if (mine && mine.emoji === emoji) {
          const { error } = await sb.from("message_reactions").delete().eq("message_id", mid).eq("user_id", me.id);
          if (error) throw error;
          reactionsByMsg.set(mid, list.filter((r) => r.user_id !== me.id));
        } else if (mine) {
          const { error } = await sb.from("message_reactions").update({ emoji }).eq("message_id", mid).eq("user_id", me.id);
          if (error) throw error;
          reactionsByMsg.set(mid, list.map((r) => (r.user_id === me.id ? Object.assign({}, r, { emoji }) : r)));
        } else {
          const { data, error } = await sb.from("message_reactions")
            .insert({ message_id: mid, user_id: me.id, emoji }).select().single();
          if (error) throw error;
          reactionsByMsg.set(mid, list.concat([data]));
        }
        renderMessages(false);
      } catch (err) {
        const m = (err && err.message) || "";
        if (/message_reactions|relation|schema cache/i.test(m)) {
          toast("Chưa có bảng cảm xúc trên máy chủ — hãy chạy phần SQL cập nhật mới (có trong app) trong Supabase.");
        } else {
          toast(friendlyError(err));
        }
      }
    }
    let pickerCleanup = null;
    function closeReactionPicker() {
      $("#picker-root").innerHTML = "";
      if (pickerCleanup) { pickerCleanup(); pickerCleanup = null; }
    }
    function openReactionPicker(anchorBtn, mid) {
      closeReactionPicker();
      const root = $("#picker-root");
      root.innerHTML = '<div class="react-picker" role="menu">' + REACTION_EMOJIS.map((e) =>
        '<button type="button" data-pick="' + e + '" aria-label="Thả cảm xúc ' + e + '">' + e + "</button>").join("") + "</div>";
      const picker = $(".react-picker", root);
      const r = anchorBtn.getBoundingClientRect();
      picker.style.left = Math.max(8, Math.min(r.left, window.innerWidth - 292)) + "px";
      picker.style.top = Math.max(8, r.top - 58) + "px";
      $$("[data-pick]", picker).forEach((b) => b.addEventListener("click", () => {
        toggleReaction(mid, b.dataset.pick);
        closeReactionPicker();
      }));
      const onDoc = (e) => { if (!picker.contains(e.target)) closeReactionPicker(); };
      setTimeout(() => document.addEventListener("pointerdown", onDoc), 0);
      pickerCleanup = () => document.removeEventListener("pointerdown", onDoc);
    }
    function bindMessageMedia(box) {
      $$("[data-audio]", box).forEach((b) => b.addEventListener("click", () => toggleAudio(b)));
      $$("[data-del-btn]", box).forEach((b) => b.addEventListener("click", () => openDeleteSheet(Number(b.dataset.delBtn))));
      $$("[data-react-btn]", box).forEach((b) => b.addEventListener("click", () => openReactionPicker(b, Number(b.dataset.reactBtn))));
      $$("[data-react-chip]", box).forEach((b) => b.addEventListener("click", () => toggleReaction(Number(b.dataset.reactChip), b.dataset.emoji)));
      $$("[data-open-post]", box).forEach((b) => b.addEventListener("click", () => openPostDetail(Number(b.dataset.openPost))));
      $$(".bubble[data-mid]", box).forEach((el) => el.addEventListener("dblclick", () => toggleReaction(Number(el.dataset.mid), "❤️")));
    }
    /* ---------------- xóa tin nhắn Ở PHÍA MÌNH ----------------
       Xóa ở đây KHÔNG thu hồi: tin nhắn chỉ biến mất khỏi màn hình của
       người bấm, phía bên kia vẫn thấy nguyên vẹn và không nhận bất kỳ
       thông báo nào. Dữ liệu gốc trong bảng messages giữ nguyên — app
       chỉ ghi thêm 1 dòng vào bảng message_hides (tin này đã ẩn với
       user này) rồi lọc bỏ khi hiển thị + khi tính tin xem trước. */
    async function loadHiddenMessages() {
      try {
        const { data, error } = await sb.from("message_hides").select("message_id")
          .eq("user_id", me.id).limit(2000);
        if (error) throw error;
        hiddenMsgIds.clear();
        (data || []).forEach((r) => hiddenMsgIds.add(r.message_id));
      } catch (_) { /* Bảng message_hides chưa có (chưa chạy SQL cập nhật) — bỏ qua */ }
    }
    function openDeleteSheet(mid) {
      openSheet([
        { label: "Xóa cho tất cả", icon: ICON_TRASH, fn: () => deleteMessageForMe(mid) }
      ]);
    }
    async function deleteMessageForMe(mid) {
      /* Ẩn ngay trên màn hình của mình trước, lưu lên máy chủ sau */
      hiddenMsgIds.add(mid);
      renderMessages(false);
      try {
        const { error } = await sb.from("message_hides")
          .upsert({ message_id: mid, user_id: me.id }, { onConflict: "message_id,user_id", ignoreDuplicates: true });
        if (error) throw error;
      } catch (err) {
        /* Lưu không được thì hiện lại tin nhắn, tránh tưởng đã xóa mà mở lại vẫn còn */
        hiddenMsgIds.delete(mid);
        renderMessages(false);
        const m = (err && err.message) || "";
        if (/message_hides|relation|schema cache/i.test(m)) {
          toast("Chưa có chỗ lưu tin đã xóa trên máy chủ — hãy chạy phần SQL cập nhật mới (có trong app) trong Supabase rồi thử lại.");
        } else {
          toast(friendlyError(err));
        }
        return;
      }
      toast("Đã xóa");
      /* Tính lại tin cuối xem trước + số chưa đọc theo trạng thái đã ẩn của mình */
      await loadConversations();
      updateBadges();
      if (currentTab === "chats") renderChats();
    }

    function subscribeReactions() {
      const ch = sb.channel("react-all")
        .on("postgres_changes", { event: "*", schema: "public", table: "message_reactions" }, async (payload) => {
          const row = (payload.new && payload.new.message_id) ? payload.new : payload.old;
          if (!row || !row.message_id) return;
          if (!activeMsgs.some((m) => m.id === row.message_id)) return;
          await loadReactionsFor([row.message_id]);
          renderMessages(false);
        }).subscribe();
      rtChannels.push(ch);
    }

    /* ---------------- biệt danh + màu riêng của đoạn chat ---------------- */
    function relRowFor(peerId) {
      const rel = relWith(peerId);
      return rel.row || null;
    }
    function nickFor(peerId) {
      const f = relRowFor(peerId);
      if (!f) return "";
      return (f.requester_id === peerId ? f.nick_requester : f.nick_addressee) || "";
    }
    function myNickFor(peerId) {
      const f = relRowFor(peerId);
      if (!f) return "";
      return (f.requester_id === me.id ? f.nick_requester : f.nick_addressee) || "";
    }
    function displayNameFor(p) {
      if (!p) return "";
      if (!me || p.id === me.id) return p.display_name;
      return nickFor(p.id) || p.display_name;
    }
    function renderNickEditor(extra) {
      if (!extra || !activePeer) return;
      const p = activePeer;
      extra.innerHTML =
        '<form id="nick-form" style="padding-top:12px"><b>Biệt danh trong đoạn chat này</b>' +
        '<p class="hint" style="margin:4px 0 10px">Biệt danh chỉ dùng trong đoạn chat này và cả hai người đều thấy.</p>' +
        '<div class="field"><label for="nick-peer">Biệt danh của ' + esc(p.display_name) + '</label>' +
        '<input id="nick-peer" type="text" maxlength="40" value="' + esc(nickFor(p.id)) + '" placeholder="' + esc(p.display_name) + '" /></div>' +
        '<div class="field"><label for="nick-me">Biệt danh của bạn</label>' +
        '<input id="nick-me" type="text" maxlength="40" value="' + esc(myNickFor(p.id)) + '" placeholder="' + esc(myProfile.display_name) + '" /></div>' +
        '<button class="btn small block" type="submit">Lưu biệt danh</button></form>';
      $("#nick-form", extra).addEventListener("submit", async (e) => {
        e.preventDefault();
        const f = relRowFor(p.id);
        if (!f) { toast("Chưa kết bạn nên chưa đặt được biệt danh."); return; }
        const peerNick = $("#nick-peer", extra).value.trim();
        const myNick = $("#nick-me", extra).value.trim();
        const patch = {};
        if (f.requester_id === p.id) { patch.nick_requester = peerNick || null; patch.nick_addressee = myNick || null; }
        else { patch.nick_addressee = peerNick || null; patch.nick_requester = myNick || null; }
        const { error } = await sb.from("friendships").update(patch).eq("id", f.id);
        if (error) {
          toast("Chưa lưu được biệt danh — có thể máy chủ chưa có cột biệt danh. Hãy chạy phần SQL cập nhật mới trong app.");
          return;
        }
        Object.assign(f, patch);
        toast("Đã lưu biệt danh — bạn kia cũng thấy tên mới");
        $("#chat-peer-name").textContent = displayNameFor(p);
        renderInfo();
        if (currentTab === "chats") renderChats();
      });
    }

    const CHAT_THEME_COLORS = ["#d62976", "#962fbf", "#0095f6", "#0e7c5b", "#12805c", "#e8590c", "#ed4956", "#f59f00", "#5b4a8a", "#33617a", "#0f766e", "#be3455"];
    function chatThemeOf(peerId) {
      const f = relRowFor(peerId);
      return f && f.theme ? f.theme : "";
    }
    function shade(hex, percent) {
      const n = parseInt(hex.slice(1), 16);
      let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
      const t = percent < 0 ? 0 : 255;
      const p = Math.abs(percent) / 100;
      r = Math.round((t - r) * p + r);
      g = Math.round((t - g) * p + g);
      b = Math.round((t - b) * p + b);
      return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
    }
    function applyChatTheme() {
      const pane = $("#chat-pane");
      if (!pane) return;
      const c = activePeer ? chatThemeOf(activePeer.id) : "";
      if (c) {
        pane.style.setProperty("--bubble-own", "linear-gradient(45deg, " + shade(c, -18) + ", " + c + " 55%, " + shade(c, 24) + ")");
        pane.style.setProperty("--accent", c);
        pane.style.setProperty("--accent-deep", shade(c, -16));
      } else {
        pane.style.removeProperty("--bubble-own");
        pane.style.removeProperty("--accent");
        pane.style.removeProperty("--accent-deep");
      }
      /* Ảnh nền đoạn chat đi cùng mỗi lần áp dụng giao diện đoạn chat
         (mở chat, đóng chat, realtime từ phía bên kia đổi) */
      applyChatBg();
    }
    async function setChatTheme(color) {
      if (!activePeer) return;
      const f = relRowFor(activePeer.id);
      if (!f) { toast("Chưa kết bạn nên chưa đổi được màu đoạn chat."); return; }
      f.theme = color || null;
      applyChatTheme();
      renderThemePicker($("#info-extra"));
      const { error } = await sb.from("friendships").update({ theme: color || null }).eq("id", f.id);
      if (error) {
        toast("Chưa lưu được màu — có thể máy chủ chưa có cột theme. Hãy chạy phần SQL cập nhật mới trong app.");
        loadFriendships().then(() => applyChatTheme());
      } else {
        toast(color ? "Đã đổi màu đoạn chat — bạn kia cũng thấy màu mới" : "Đã đưa đoạn chat về màu mặc định");
      }
    }
    function renderThemePicker(extra) {
      if (!extra || !activePeer) return;
      const cur = chatThemeOf(activePeer.id);
      extra.innerHTML =
        '<div style="padding-top:12px"><b>Màu của đoạn chat này</b>' +
        '<p class="hint" style="margin:4px 0 0">Đây là màu chung của cả hai người trong đoạn chat: bạn đổi là phía bên kia cũng thấy màu mới ngay. Mỗi đoạn chat có một màu riêng, không ảnh hưởng đoạn chat khác hay màu chung của app. Chạm một màu là áp dụng + xem trước luôn ở khung dưới.</p>' +
        '<div class="swatch-grid">' +
        '<button type="button" class="swatch default' + (!cur ? " on" : "") + '" data-theme-color="" aria-label="Màu mặc định"></button>' +
        CHAT_THEME_COLORS.map((c) => '<button type="button" class="swatch' + (cur === c ? " on" : "") + '" data-theme-color="' + c + '" style="background:' + c + '" aria-label="Chọn màu ' + c + '"></button>').join("") +
        "</div>" +
        '<div class="theme-preview"><span class="bubble pv-them">Xem trước nè</span><span class="bubble pv-mine">Màu này đẹp đó!</span></div>' +
        '<div class="bg-actions"><button type="button" class="btn ghost small" id="theme-to-bg">Đổi ảnh nền đoạn chat</button></div></div>';
      $$("[data-theme-color]", extra).forEach((b) => b.addEventListener("click", () => setChatTheme(b.dataset.themeColor || "")));
      $("#theme-to-bg", extra).addEventListener("click", () => renderBgPicker(extra));
    }

    /* ---------------- ảnh nền riêng của đoạn chat ----------------
       Ảnh nền là của chung đoạn chat như màu chủ đề: URL ảnh lưu ở
       cột bg_url trên dòng friendships, ảnh thật tải lên bucket
       "media"; một người đổi thì cả hai phía đều thấy qua realtime
       friendships (onFriend gọi applyChatTheme -> applyChatBg). */
    function chatBgOf(peerId) {
      const f = relRowFor(peerId);
      return f && f.bg_url ? f.bg_url : "";
    }
    function applyChatBg() {
      const pane = $("#chat-pane");
      const layer = $("#chat-bg");
      if (!pane || !layer) return;
      const url = activePeer ? chatBgOf(activePeer.id) : "";
      if (url) {
        layer.style.backgroundImage = 'url("' + url + '")';
        pane.classList.add("has-bg");
      } else {
        layer.style.backgroundImage = "";
        pane.classList.remove("has-bg");
      }
    }
    async function setChatBg(url) {
      if (!activePeer) return;
      const f = relRowFor(activePeer.id);
      if (!f) { toast("Chưa kết bạn nên chưa đặt được ảnh nền đoạn chat."); return; }
      f.bg_url = url || null;
      applyChatBg();
      renderBgPicker($("#info-extra"));
      const { error } = await sb.from("friendships").update({ bg_url: url || null }).eq("id", f.id);
      if (error) {
        toast("Chưa lưu được ảnh nền — có thể máy chủ chưa có cột bg_url. Hãy chạy phần SQL cập nhật mới trong app.");
        loadFriendships().then(() => applyChatBg());
      } else {
        toast(url ? "Đã đổi ảnh nền đoạn chat — bạn kia cũng thấy ảnh mới" : "Đã xóa ảnh nền, đoạn chat về nền mặc định");
      }
    }
    async function uploadChatBg(file) {
      if (!file || !activePeer) return;
      if (!/^image\//.test(file.type)) { toast("Hãy chọn một file ảnh."); return; }
      if (file.size > 8 * 1024 * 1024) { toast("Ảnh hơi nặng — chọn ảnh dưới 8MB nhé."); return; }
      const cropped = await cropImage(file, { title: "Cắt ảnh nền đoạn chat", aspect: "free" });
      if (!cropped) return;
      toast("Đang tải ảnh nền lên…");
      const url = await uploadMediaFile(cropped);
      if (url) setChatBg(url);
    }
    ["#file-bg-gallery", "#file-bg-camera"].forEach((sel) => {
      $(sel).addEventListener("change", (e) => {
        const file = e.target.files && e.target.files[0];
        e.target.value = "";
        if (file) uploadChatBg(file);
      });
    });
    function renderBgPicker(extra) {
      if (!extra || !activePeer) return;
      const cur = chatBgOf(activePeer.id);
      extra.innerHTML =
        '<div style="padding-top:12px"><b>Ảnh nền của đoạn chat này</b>' +
        '<p class="hint" style="margin:4px 0 0">Ảnh nền là của chung đoạn chat: bạn đổi là phía bên kia cũng thấy ảnh mới ngay, và mỗi đoạn chat có một ảnh nền riêng, không ảnh hưởng đoạn chat khác. Ảnh phủ sau các tin nhắn, có một lớp mờ nhẹ để chữ vẫn dễ đọc.</p>' +
        (cur
          ? '<div class="bg-preview"><img src="' + esc(cur) + '" alt="Ảnh nền hiện tại của đoạn chat" /></div>'
          : '<div class="bg-preview">Chưa có ảnh nền — đoạn chat đang dùng nền mặc định</div>') +
        '<div class="bg-actions">' +
        '<button type="button" class="btn small" id="bg-pick-gallery">Chọn ảnh từ thư viện</button>' +
        '<button type="button" class="btn ghost small" id="bg-pick-camera">Chụp ảnh mới</button>' +
        (cur ? '<button type="button" class="btn danger-ghost small" id="bg-remove">Xóa ảnh nền</button>' : "") +
        "</div></div>";
      $("#bg-pick-gallery", extra).addEventListener("click", () => $("#file-bg-gallery").click());
      $("#bg-pick-camera", extra).addEventListener("click", () => $("#file-bg-camera").click());
      const rm = $("#bg-remove", extra);
      if (rm) rm.addEventListener("click", () => setChatBg(""));
    }

    /* ---------------- ảnh đại diện ---------------- */
    $("#file-avatar").addEventListener("change", async (e) => {
      const file = e.target.files && e.target.files[0];
      e.target.value = "";
      if (!file) return;
      if (!/^image\//.test(file.type)) { toast("Hãy chọn một file ảnh."); return; }
      if (file.size > 5 * 1024 * 1024) { toast("Ảnh hơi nặng — chọn ảnh dưới 5MB nhé."); return; }
      const cropped = await cropImage(file, { title: "Cắt ảnh đại diện", aspect: 1 });
      if (!cropped) return;
      toast("Đang tải ảnh đại diện…");
      const url = await uploadMediaFile(cropped);
      if (!url) return;
      const { error } = await sb.from("profiles").update({ avatar_url: url }).eq("id", me.id);
      if (error) {
        toast("Chưa lưu được ảnh đại diện — có thể máy chủ chưa có cột avatar_url. Hãy chạy phần SQL cập nhật mới trong app.");
        return;
      }
      myProfile.avatar_url = url;
      profilesById.set(me.id, myProfile);
      buildNav($("#bottom-nav"));
      switchTab("me");
      renderChats();
      toast("Đã đổi ảnh đại diện");
    });

    /* ---------------- thông báo tin nhắn mới ---------------- */
    let audioCtx = null;
    function playNotifySound() {
      try {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        audioCtx = audioCtx || new AC();
        if (audioCtx.state === "suspended") audioCtx.resume();
        const t0 = audioCtx.currentTime;
        [880, 1174.66].forEach((f, i) => {
          const o = audioCtx.createOscillator();
          const g = audioCtx.createGain();
          o.type = "sine";
          o.frequency.value = f;
          const start = t0 + i * 0.13;
          g.gain.setValueAtTime(0.0001, start);
          g.gain.exponentialRampToValueAtTime(0.16, start + 0.02);
          g.gain.exponentialRampToValueAtTime(0.0001, start + 0.22);
          o.connect(g);
          g.connect(audioCtx.destination);
          o.start(start);
          o.stop(start + 0.26);
        });
      } catch (_) {}
    }
    function requestNotifyPermission() {
      if (!("Notification" in window)) return;
      if (Notification.permission === "default") {
        try { Notification.requestPermission().catch(() => {}); } catch (_) {}
      }
    }
    function notifyLabel() {
      if (!("Notification" in window)) return "Thông báo: trình duyệt không hỗ trợ";
      if (Notification.permission === "granted") return "Thông báo tin nhắn mới: đang bật";
      if (Notification.permission === "denied") return "Thông báo tin nhắn mới: đang bị chặn";
      return "Bật thông báo tin nhắn mới";
    }
    function notifyIncoming(peerId, m) {
      playNotifySound();
      if (!("Notification" in window) || Notification.permission !== "granted") return;
      const p = profilesById.get(peerId);
      const name = p ? displayNameFor(p) : "Tin nhắn mới";
      const media = mediaOf(m.body);
      let text;
      if (media) text = media.type === "photo" ? "Đã gửi một ảnh" : media.type === "video" ? "Đã gửi một video" : "Đã gửi một tin nhắn thoại";
      else if (stickerIdOf(m.body) || customStickerUrlOf(m.body)) text = "Đã gửi một nhãn dán";
      else text = m.body;
      try {
        const n = new Notification(name, { body: text, tag: "chat-" + peerId });
        n.onclick = () => {
          window.focus();
          if (p) openChat(p);
          n.close();
        };
      } catch (_) {}
    }

    /* ---------------- gọi thoại / video (WebRTC + Supabase Realtime) ---------------- */
    const RTC_CFG = { iceServers: [{ urls: "stun:stun.l.google.com:19302" }, { urls: "stun:stun1.l.google.com:19302" }] };
    let callState = null;

    function subscribeCallSignal() {
      const ch = sb.channel("ring-" + me.id);
      ch.on("broadcast", { event: "invite" }, ({ payload }) => onIncomingCall(payload));
      ch.on("broadcast", { event: "cancel" }, ({ payload }) => {
        if (callState && callState.role === "callee" && payload && callState.room === payload.room) {
          endCallUI("Cuộc gọi nhỡ");
        }
      });
      ch.subscribe();
      rtChannels.push(ch);
    }
    function channelReady(ch) {
      return new Promise((resolve) => {
        let done = false;
        const finish = () => { if (!done) { done = true; resolve(); } };
        ch.subscribe((s) => { if (s === "SUBSCRIBED") finish(); });
        setTimeout(finish, 4000);
      });
    }
    async function startCall(kind) {
      if (!activePeer) return;
      if (callState) { toast("Đang có một cuộc gọi khác."); return; }
      if (!navigator.mediaDevices || !window.RTCPeerConnection) {
        toast("Trình duyệt này chưa hỗ trợ gọi điện.");
        return;
      }
      const peer = activePeer;
      let stream;
      try {
        stream = await navigator.mediaDevices.getUserMedia({ audio: true, video: kind === "video" });
      } catch (_) {
        toast("Không mở được mic/camera — hãy cấp quyền cho trình duyệt.");
        return;
      }
      const room = me.id + "-" + peer.id + "-" + Date.now();
      callState = { peer, kind, room, role: "caller", stream, pc: null, roomCh: null, ringCh: null, muted: false, camOff: false, timer: null, ringTimer: null, iceQueue: [] };
      renderCallUI("Đang gọi…");
      const roomCh = sb.channel("room-" + room, { config: { broadcast: { self: false } } });
      callState.roomCh = roomCh;
      wireRoomChannel(roomCh);
      await channelReady(roomCh);
      const ringCh = sb.channel("ring-" + peer.id, { config: { broadcast: { self: false } } });
      callState.ringCh = ringCh;
      await channelReady(ringCh);
      ringCh.send({ type: "broadcast", event: "invite", payload: { room, from: me.id, name: myProfile.display_name, kind } });
    }
    function onIncomingCall(payload) {
      if (!payload || !payload.room || !payload.from) return;
      if (callState) {
        /* Đang bận: tự từ chối qua kênh phòng của cuộc gọi đến */
        const ch = sb.channel("room-" + payload.room, { config: { broadcast: { self: false } } });
        channelReady(ch).then(() => {
          try { ch.send({ type: "broadcast", event: "decline", payload: {} }); } catch (_) {}
          setTimeout(() => { try { sb.removeChannel(ch); } catch (_) {} }, 600);
        });
        return;
      }
      fetchProfiles([payload.from]).then(() => {
        const p = profilesById.get(payload.from) ||
          { id: payload.from, display_name: payload.name || "Người dùng", username: "" };
        callState = { peer: p, kind: payload.kind === "video" ? "video" : "audio", room: payload.room, role: "callee", stream: null, pc: null, roomCh: null, ringCh: null, muted: false, camOff: false, timer: null, ringTimer: null, iceQueue: [] };
        renderCallUI(payload.kind === "video" ? "Đang gọi video tới bạn…" : "Đang gọi thoại tới bạn…");
        startRingTone();
        playNotifySound();
      });
    }
    async function acceptCall() {
      if (!callState) return;
      stopRingTone();
      let stream;
      try {
        stream = await navigator.mediaDevices.getUserMedia({ audio: true, video: callState.kind === "video" });
      } catch (_) {
        toast("Không mở được mic/camera — hãy cấp quyền cho trình duyệt.");
        declineCall();
        return;
      }
      callState.stream = stream;
      const roomCh = sb.channel("room-" + callState.room, { config: { broadcast: { self: false } } });
      callState.roomCh = roomCh;
      wireRoomChannel(roomCh);
      await channelReady(roomCh);
      attachLocalPreview();
      setCallStatus("Đang kết nối…");
      roomCh.send({ type: "broadcast", event: "accept", payload: {} });
    }
    async function declineCall() {
      if (!callState) return;
      const room = callState.room;
      stopRingTone();
      const ch = sb.channel("room-" + room, { config: { broadcast: { self: false } } });
      try {
        await channelReady(ch);
        await ch.send({ type: "broadcast", event: "decline", payload: {} });
      } catch (_) {}
      try { sb.removeChannel(ch); } catch (_) {}
      cleanupCall();
    }
    function wireRoomChannel(ch) {
      ch.on("broadcast", { event: "accept" }, async () => {
        if (!callState || callState.role !== "caller" || callState.pc) return;
        setCallStatus("Đang kết nối…");
        const pc = makePC();
        const offer = await pc.createOffer();
        await pc.setLocalDescription(offer);
        ch.send({ type: "broadcast", event: "offer", payload: { sdp: { type: pc.localDescription.type, sdp: pc.localDescription.sdp } } });
      });
      ch.on("broadcast", { event: "offer" }, async ({ payload }) => {
        if (!callState || callState.role !== "callee" || !payload || !payload.sdp) return;
        const pc = makePC();
        await pc.setRemoteDescription(new RTCSessionDescription(payload.sdp));
        await flushIce(pc);
        const answer = await pc.createAnswer();
        await pc.setLocalDescription(answer);
        ch.send({ type: "broadcast", event: "answer", payload: { sdp: { type: pc.localDescription.type, sdp: pc.localDescription.sdp } } });
        startCallTimer();
      });
      ch.on("broadcast", { event: "answer" }, async ({ payload }) => {
        if (!callState || !callState.pc || !payload || !payload.sdp) return;
        try {
          await callState.pc.setRemoteDescription(new RTCSessionDescription(payload.sdp));
          await flushIce(callState.pc);
        } catch (_) {}
        startCallTimer();
      });
      ch.on("broadcast", { event: "ice" }, async ({ payload }) => {
        if (!callState || !payload || !payload.candidate) return;
        if (callState.pc && callState.pc.remoteDescription) {
          try { await callState.pc.addIceCandidate(new RTCIceCandidate(payload.candidate)); } catch (_) {}
        } else {
          callState.iceQueue.push(payload.candidate);
        }
      });
      ch.on("broadcast", { event: "hangup" }, () => endCallUI("Cuộc gọi đã kết thúc"));
      ch.on("broadcast", { event: "decline" }, () => endCallUI("Người kia đã từ chối cuộc gọi"));
    }
    async function flushIce(pc) {
      if (!callState || !callState.iceQueue.length) return;
      const q = callState.iceQueue.splice(0);
      for (const c of q) {
        try { await pc.addIceCandidate(new RTCIceCandidate(c)); } catch (_) {}
      }
    }
    function makePC() {
      const pc = new RTCPeerConnection(RTC_CFG);
      callState.pc = pc;
      callState.stream.getTracks().forEach((t) => pc.addTrack(t, callState.stream));
      pc.ontrack = (e) => {
        const stream = e.streams[0];
        if (!stream) return;
        if (callState && callState.kind === "video") {
          const v = $("#call-remote-video");
          if (v) {
            v.srcObject = stream;
            const w = $("#call-who");
            if (w) w.classList.add("mini");
          }
        } else {
          const a = $("#call-remote-audio");
          if (a) a.srcObject = stream;
        }
      };
      pc.onicecandidate = (e) => {
        if (e.candidate && callState && callState.roomCh) {
          callState.roomCh.send({ type: "broadcast", event: "ice", payload: { candidate: e.candidate.toJSON() } });
        }
      };
      return pc;
    }
    function renderCallUI(status) {
      const cs = callState;
      if (!cs) return;
      const p = cs.peer;
      const isVideo = cs.kind === "video";
      const ringing = cs.role === "callee" && !cs.stream;
      $("#call-root").innerHTML =
        '<div class="call-screen">' +
          '<div class="call-remote">' +
            (isVideo ? '<video id="call-remote-video" class="call-remote-video" autoplay playsinline></video>' : "") +
            '<audio id="call-remote-audio" autoplay></audio>' +
            '<div class="call-who" id="call-who">' + avatarHTML(p, 96) + "<h3>" + esc(displayNameFor(p)) + '</h3><p id="call-status">' + esc(status) + "</p></div>" +
            (isVideo ? '<video id="call-local-video" class="call-local" autoplay playsinline muted></video>' : "") +
          "</div>" +
          '<div class="call-actions">' +
            (ringing
              ? '<button type="button" class="call-act end" id="call-decline"><span class="ic">' + ICON_PHONE + '</span>Từ chối</button>' +
                '<button type="button" class="call-act accept" id="call-accept"><span class="ic">' + ICON_PHONE + '</span>Trả lời</button>'
              : '<button type="button" class="call-act" id="call-mute"><span class="ic">' + ICON_MIC + '</span><span id="call-mute-label">Tắt mic</span></button>' +
                (isVideo ? '<button type="button" class="call-act" id="call-cam"><span class="ic">' + ICON_VID + '</span><span id="call-cam-label">Tắt camera</span></button>' : "") +
                '<button type="button" class="call-act end" id="call-end"><span class="ic">' + ICON_PHONE + '</span>Kết thúc</button>') +
          "</div></div>";
      attachLocalPreview();
      const dec = $("#call-decline");
      if (dec) dec.addEventListener("click", declineCall);
      const acc = $("#call-accept");
      if (acc) acc.addEventListener("click", acceptCall);
      const end = $("#call-end");
      if (end) end.addEventListener("click", () => endCall());
      const muteBtn = $("#call-mute");
      if (muteBtn) muteBtn.addEventListener("click", () => {
        if (!callState || !callState.stream) return;
        callState.muted = !callState.muted;
        callState.stream.getAudioTracks().forEach((t) => { t.enabled = !callState.muted; });
        muteBtn.classList.toggle("off", callState.muted);
        $("#call-mute-label").textContent = callState.muted ? "Bật mic" : "Tắt mic";
      });
      const camBtn = $("#call-cam");
      if (camBtn) camBtn.addEventListener("click", () => {
        if (!callState || !callState.stream) return;
        callState.camOff = !callState.camOff;
        callState.stream.getVideoTracks().forEach((t) => { t.enabled = !callState.camOff; });
        camBtn.classList.toggle("off", callState.camOff);
        $("#call-cam-label").textContent = callState.camOff ? "Bật camera" : "Tắt camera";
      });
    }
    function attachLocalPreview() {
      const v = $("#call-local-video");
      if (v && callState && callState.stream) v.srcObject = callState.stream;
    }
    function setCallStatus(t) {
      const el = $("#call-status");
      if (el) el.textContent = t;
    }
    function startCallTimer() {
      if (!callState || callState.timer) return;
      const t0 = Date.now();
      setCallStatus("Đang trò chuyện • 0:00");
      callState.timer = setInterval(() => {
        setCallStatus("Đang trò chuyện • " + fmtDur(Math.floor((Date.now() - t0) / 1000)));
      }, 500);
    }
    function startRingTone() {
      if (!callState) return;
      stopRingTone();
      callState.ringTimer = setInterval(playNotifySound, 2200);
    }
    function stopRingTone() {
      if (callState && callState.ringTimer) {
        clearInterval(callState.ringTimer);
        callState.ringTimer = null;
      }
    }
    function endCall() {
      if (!callState) return;
      const cs = callState;
      try { if (cs.roomCh) cs.roomCh.send({ type: "broadcast", event: "hangup", payload: {} }); } catch (_) {}
      if (cs.role === "caller" && cs.ringCh) {
        try { cs.ringCh.send({ type: "broadcast", event: "cancel", payload: { room: cs.room } }); } catch (_) {}
      }
      cleanupCall();
    }
    function endCallUI(msg) {
      cleanupCall();
      if (msg) toast(msg);
    }
    function cleanupCall() {
      stopRingTone();
      if (callState) {
        if (callState.timer) clearInterval(callState.timer);
        if (callState.pc) { try { callState.pc.close(); } catch (_) {} }
        if (callState.stream) callState.stream.getTracks().forEach((t) => t.stop());
        if (callState.roomCh) { try { sb.removeChannel(callState.roomCh); } catch (_) {} }
        if (callState.ringCh) { try { sb.removeChannel(callState.ringCh); } catch (_) {} }
      }
      callState = null;
      $("#call-root").innerHTML = "";
    }

    /* ================================================================
       MẢNG XÃ HỘI: bài viết (feed nằm ở tab Trang chủ — biểu tượng
       ngôi nhà), story 24 giờ, tin nổi bật, ảnh bìa trang cá nhân.
       Dữ liệu ở các bảng posts / post_likes / post_comments /
       stories / story_views / highlights / highlight_items; chỉ
       bạn bè đã kết bạn mới thấy bài viết / story của nhau (RLS).
       Tin nhắn chia sẻ bài viết dùng thân dạng [[post:id]].
       ================================================================ */
    const ICON_HEART = '<svg viewBox="0 0 24 24" fill="none"><path d="M12 21C7 16.9 3 13.6 3 9.6 3 6.9 5.1 5 7.6 5c1.7 0 3.4 1 4.4 2.4C13 6 14.7 5 16.4 5 18.9 5 21 6.9 21 9.6c0 4-4 7.3-9 11.4Z" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/></svg>';
    const ICON_COMMENT = '<svg viewBox="0 0 24 24" fill="none"><path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5c-1.5 0-3-.4-4.2-1.1L3 20l1.1-5.3A8.5 8.5 0 1 1 21 11.5Z" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/></svg>';
    const ICON_SHARE = '<svg viewBox="0 0 24 24" fill="none"><path d="M22 3 10.5 14.5M22 3l-6.8 18-4.7-6.5L4 9.8 22 3Z" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    const ICON_STAR = '<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9.2" stroke="currentColor" stroke-width="1.7" stroke-dasharray="3 3.4"/><path d="m12 7.2 1.5 3.1 3.4.5-2.5 2.4.6 3.4-3-1.6-3 1.6.6-3.4-2.5-2.4 3.4-.5L12 7.2Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>';
    const ICON_DOTS = '<svg viewBox="0 0 24 24" fill="none"><circle cx="5" cy="12" r="1.8" fill="currentColor"/><circle cx="12" cy="12" r="1.8" fill="currentColor"/><circle cx="19" cy="12" r="1.8" fill="currentColor"/></svg>';
    const ICON_PLAY_SM = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5-11-6.5Z"/></svg>';

    let feedPosts = [];
    const likesByPost = new Map();
    const commentCountByPost = new Map();
    const postsCache = new Map();
    const storiesByAuthor = new Map();
    let myHighlights = [];
    const highlightsByOwner = new Map();
    const highlightItemsCache = new Map();
    let socialReady = false;
    const sharedFetchInFlight = new Set();

    function sharedPostIdOf(body) {
      if (typeof body !== "string") return null;
      const m = body.match(/^\[\[post:(\d+)\]\]$/);
      return m ? Number(m[1]) : null;
    }
    function socialFail(err) {
      const m = (err && err.message) || "";
      if (/posts|post_likes|post_comments|stories|highlights|story_views|relation|schema cache|does not exist/i.test(m)) {
        toast("Tính năng này cần chạy thêm phần SQL cập nhật mới (có trong màn hình kết nối của app) trong Supabase.");
      } else {
        toast(friendlyError(err));
      }
    }
    function visibleAuthorIds() { return [me.id].concat(friendIds()); }
    function fmtStoryAgo(iso) {
      const s = Math.floor((Date.now() - new Date(iso).getTime()) / 1000);
      if (s < 3600) return Math.max(1, Math.floor(s / 60)) + " phút";
      if (s < 86400) return Math.floor(s / 3600) + " giờ";
      return Math.floor(s / 86400) + " ngày";
    }

    async function loadSocialData() {
      try {
        const ids = visibleAuthorIds();
        const since = new Date(Date.now() - 24 * 3600 * 1000).toISOString();
        const results = await Promise.all([
          sb.from("posts").select("*").in("author_id", ids).order("created_at", { ascending: false }).limit(100),
          sb.from("stories").select("*").in("author_id", ids).gte("created_at", since).order("created_at", { ascending: true }).limit(200)
        ]);
        const pr = results[0], sr = results[1];
        if (pr.error) throw pr.error;
        feedPosts = pr.data || [];
        feedPosts.forEach((p) => postsCache.set(p.id, p));
        await fetchProfiles(feedPosts.map((p) => p.author_id));
        storiesByAuthor.clear();
        if (!sr.error) {
          (sr.data || []).forEach((st) => {
            if (!storiesByAuthor.has(st.author_id)) storiesByAuthor.set(st.author_id, []);
            storiesByAuthor.get(st.author_id).push(st);
          });
          await fetchProfiles(Array.from(storiesByAuthor.keys()));
        }
        likesByPost.clear();
        commentCountByPost.clear();
        const postIds = feedPosts.map((p) => p.id);
        if (postIds.length) {
          const lr = await sb.from("post_likes").select("*").in("post_id", postIds);
          if (!lr.error) (lr.data || []).forEach((l) => {
            if (!likesByPost.has(l.post_id)) likesByPost.set(l.post_id, new Set());
            likesByPost.get(l.post_id).add(l.user_id);
          });
          const cr = await sb.from("post_comments").select("id, post_id").in("post_id", postIds);
          if (!cr.error) (cr.data || []).forEach((c) => commentCountByPost.set(c.post_id, (commentCountByPost.get(c.post_id) || 0) + 1));
        }
        await loadMyHighlights();
        socialReady = true;
      } catch (err) {
        socialReady = false;
      }
    }
    async function loadMyHighlights() {
      try {
        const { data, error } = await sb.from("highlights").select("*").eq("owner_id", me.id).order("created_at", { ascending: true });
        if (error) throw error;
        myHighlights = data || [];
        highlightsByOwner.set(me.id, myHighlights);
      } catch (_) { myHighlights = []; }
    }
    async function loadHighlightsOf(ownerId) {
      if (highlightsByOwner.has(ownerId)) return highlightsByOwner.get(ownerId);
      try {
        const { data } = await sb.from("highlights").select("*").eq("owner_id", ownerId).order("created_at", { ascending: true });
        const list = data || [];
        highlightsByOwner.set(ownerId, list);
        return list;
      } catch (_) { return []; }
    }
    async function highlightStories(hlId) {
      if (highlightItemsCache.has(hlId)) return highlightItemsCache.get(hlId);
      try {
        const { data } = await sb.from("highlight_items").select("story_id").eq("highlight_id", hlId).order("created_at", { ascending: true });
        const sids = (data || []).map((r) => r.story_id);
        if (!sids.length) { highlightItemsCache.set(hlId, []); return []; }
        const res = await sb.from("stories").select("*").in("id", sids);
        const byId = new Map((res.data || []).map((s) => [s.id, s]));
        const list = sids.map((id) => byId.get(id)).filter(Boolean);
        highlightItemsCache.set(hlId, list);
        return list;
      } catch (_) { return []; }
    }
    async function ensureSharedPost(postId) {
      if (postsCache.has(postId) || sharedFetchInFlight.has(postId)) return;
      sharedFetchInFlight.add(postId);
      try {
        const { data } = await sb.from("posts").select("*").eq("id", postId).maybeSingle();
        if (data) {
          postsCache.set(postId, data);
          await fetchProfiles([data.author_id]);
          if (activePeer) renderMessages(false);
        }
      } catch (_) {}
      sharedFetchInFlight.delete(postId);
    }

    /* ---------------- lớp phủ / bảng chọn cho mảng xã hội ---------------- */
    function openSocialOverlay(html) {
      const root = $("#social-root");
      root.innerHTML = '<div class="social-overlay">' + html + "</div>";
      return $(".social-overlay", root);
    }
    function closeSocialOverlay() { $("#social-root").innerHTML = ""; }
    function overlayHead(title) {
      return '<div class="so-head"><button class="circle-btn" data-so-close type="button" aria-label="Đóng"><svg viewBox="0 0 24 24" fill="none" style="width:21px;height:21px"><path d="M15 18l-6-6 6-6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></button><h3>' + esc(title) + "</h3></div>";
    }
    function bindOverlayClose(scope) {
      $$("[data-so-close]", scope).forEach((b) => b.addEventListener("click", closeSocialOverlay));
    }
    function openSocialSheet(html) {
      const root = $("#sheet-root");
      root.innerHTML = '<div class="sheet-mask"><div class="sheet">' + html + "</div></div>";
      $(".sheet-mask", root).addEventListener("click", (e) => { if (e.target.classList.contains("sheet-mask")) root.innerHTML = ""; });
      return $(".sheet", root);
    }
    function closeSocialSheet() { $("#sheet-root").innerHTML = ""; }

    /* ---------------- thẻ bài viết ---------------- */
    function postMediaHTML(post) {
      const media = Array.isArray(post.media) ? post.media : [];
      if (!media.length) return "";
      const items = media.map((md) => md.type === "video"
        ? '<video src="' + esc(md.url) + '" controls playsinline preload="metadata"></video>'
        : '<img src="' + esc(md.url) + '" alt="Ảnh bài viết" loading="lazy" />').join("");
      const dots = media.length > 1
        ? '<div class="post-dots">' + media.map((_, i) => "<i" + (i === 0 ? ' class="on"' : "") + "></i>").join("") + "</div>"
        : "";
      return '<div class="post-media" data-post-media="' + post.id + '">' + items + "</div>" + dots;
    }
    function postCardHTML(post) {
      const author = profilesById.get(post.author_id) || { display_name: "Người dùng", username: "" };
      const likes = likesByPost.get(post.id) || new Set();
      const liked = likes.has(me.id);
      const cc = commentCountByPost.get(post.id) || 0;
      return '<article class="post-card" data-post-card="' + post.id + '">' +
        '<div class="post-head"><button type="button" style="border:0;background:transparent;padding:0;min-height:0" data-author="' + post.author_id + '">' + avatarHTML(author, 40) + "</button>" +
        '<span class="grow"><span class="name">' + esc(author.display_name) + '</span><span class="time">' + fmtAgo(post.created_at) + "</span></span>" +
        (post.author_id === me.id ? '<button type="button" class="icon-btn" data-del-post="' + post.id + '" aria-label="Xóa bài viết">' + ICON_TRASH + "</button>" : "") +
        "</div>" +
        postMediaHTML(post) +
        '<div class="post-actions">' +
        '<button type="button" class="post-act' + (liked ? " liked" : "") + '" data-like="' + post.id + '" aria-label="Thả tim">' + ICON_HEART + '<span data-like-count>' + (likes.size || "") + "</span></button>" +
        '<button type="button" class="post-act" data-comments="' + post.id + '" aria-label="Bình luận">' + ICON_COMMENT + "<span>" + (cc || "") + "</span></button>" +
        '<button type="button" class="post-act" data-share="' + post.id + '" aria-label="Chia sẻ bài viết">' + ICON_SHARE + "</button>" +
        "</div>" +
        (post.caption ? '<div class="post-caption"><b>' + esc(author.username || author.display_name) + "</b> " + esc(post.caption) + "</div>" : "") +
        (cc ? '<button type="button" class="post-comments-link" data-comments="' + post.id + '">Xem tất cả ' + cc + " bình luận</button>" : "") +
        "</article>";
    }
    function bindPostCards(scope) {
      $$("[data-like]", scope).forEach((b) => b.addEventListener("click", () => toggleLike(Number(b.dataset.like))));
      $$("[data-comments]", scope).forEach((b) => b.addEventListener("click", () => openComments(Number(b.dataset.comments))));
      $$("[data-share]", scope).forEach((b) => b.addEventListener("click", () => openSharePicker(Number(b.dataset.share))));
      $$("[data-del-post]", scope).forEach((b) => b.addEventListener("click", () => deletePost(Number(b.dataset.delPost))));
      $$("[data-author]", scope).forEach((b) => b.addEventListener("click", () => {
        const p = profilesById.get(b.dataset.author);
        if (!p) return;
        if (p.id === me.id) { closeSocialOverlay(); switchTab("me"); }
        else openUserProfile(p);
      }));
      $$("[data-post-media]", scope).forEach((el) => el.addEventListener("scroll", () => {
        const card = el.closest("[data-post-card]");
        const dots = card ? $$(".post-dots i", card) : [];
        if (!dots.length) return;
        const idx = Math.round(el.scrollLeft / Math.max(1, el.clientWidth));
        dots.forEach((d, i) => d.classList.toggle("on", i === idx));
      }, { passive: true }));
    }
    function refreshLikeUI(postId) {
      const set = likesByPost.get(postId) || new Set();
      $$("[data-like]").forEach((b) => {
        if (Number(b.dataset.like) !== postId) return;
        b.classList.toggle("liked", set.has(me.id));
        const c = $("[data-like-count]", b);
        if (c) c.textContent = set.size || "";
      });
    }
    async function toggleLike(postId) {
      let set = likesByPost.get(postId);
      if (!set) { set = new Set(); likesByPost.set(postId, set); }
      const liked = set.has(me.id);
      if (liked) set.delete(me.id); else set.add(me.id);
      refreshLikeUI(postId);
      try {
        if (liked) {
          const { error } = await sb.from("post_likes").delete().eq("post_id", postId).eq("user_id", me.id);
          if (error) throw error;
        } else {
          const { error } = await sb.from("post_likes").insert({ post_id: postId, user_id: me.id });
          if (error) throw error;
        }
      } catch (err) {
        if (liked) set.add(me.id); else set.delete(me.id);
        refreshLikeUI(postId);
        socialFail(err);
      }
    }

    /* ---------------- feed (tab Trang chủ) ---------------- */
    function feedStoriesRowHTML() {
      let html = '<div class="stories-row">';
      const mine = storiesByAuthor.get(me.id) || [];
      html += '<div class="story-item"><button type="button" style="border:0;background:transparent;padding:0;min-height:0" data-my-story>' +
        '<span class="story-ring' + (mine.length ? " hot" : "") + '"><span class="ring-in">' + avatarHTML(myProfile, 60) + '</span>' +
        '<span class="story-plus" data-add-story>+</span></span></button>' +
        '<span class="story-name">Tin của bạn</span></div>';
      const others = Array.from(storiesByAuthor.keys()).filter((id) => id !== me.id);
      others.sort((a, b) => {
        const la = storiesByAuthor.get(a), lb = storiesByAuthor.get(b);
        return lb[lb.length - 1].created_at.localeCompare(la[la.length - 1].created_at);
      });
      html += others.map((id) => {
        const p = profilesById.get(id);
        if (!p) return "";
        return '<div class="story-item"><button type="button" style="border:0;background:transparent;padding:0;min-height:0" data-view-story="' + id + '">' +
          '<span class="story-ring hot"><span class="ring-in">' + avatarHTML(p, 60) + '</span></span></button>' +
          '<span class="story-name">' + esc(p.display_name) + "</span></div>";
      }).join("");
      return html + "</div>";
    }
    function renderFeed() {
      const page = $("#page-feed");
      if (!page) return;
      const head = feedStoriesRowHTML() +
        '<button type="button" class="feed-newpost" id="feed-newpost">' + avatarHTML(myProfile, 40) +
        '<span class="np-text">Đăng bài viết mới…</span><span class="np-plus">+</span></button>';
      if (!socialReady) {
        page.innerHTML = head +
          '<div class="empty-note"><span class="big">📰</span>Đang tải bảng tin…<br />Nếu bảng tin mãi không hiện, có thể máy chủ chưa có các bảng bài viết / story — hãy chạy phần <b>SQL cập nhật mới</b> trong màn hình kết nối của app rồi mở lại.</div>';
        bindFeedBasics(page);
        loadSocialData().then(() => { if (socialReady && currentTab === "feed") renderFeed(); });
        return;
      }
      page.innerHTML = head + (feedPosts.length
        ? feedPosts.map(postCardHTML).join("")
        : '<div class="empty-note"><span class="big">🌱</span>Chưa có bài viết nào.<br />Đăng bài đầu tiên, hoặc kết bạn thêm để xem bài của bạn bè ở đây.</div>');
      bindFeedBasics(page);
      bindPostCards(page);
    }
    function bindFeedBasics(page) {
      const np = $("#feed-newpost", page);
      if (np) np.addEventListener("click", openPostComposer);
      $$("[data-my-story]", page).forEach((b) => b.addEventListener("click", () => {
        const mine = storiesByAuthor.get(me.id) || [];
        if (mine.length) openStoryViewer(me.id);
        else openStoryCreate();
      }));
      $$("[data-add-story]", page).forEach((b) => b.addEventListener("click", (e) => {
        e.stopPropagation();
        openStoryCreate();
      }));
      $$("[data-view-story]", page).forEach((b) => b.addEventListener("click", () => openStoryViewer(b.dataset.viewStory)));
    }

    /* ---------------- soạn & đăng bài ---------------- */
    let composerFiles = [];
    function openPostComposer() {
      composerFiles = [];
      const ov = openSocialOverlay(overlayHead("Bài viết mới") +
        '<div class="so-body">' +
        '<div style="display:flex;gap:10px;align-items:center">' + avatarHTML(myProfile, 42) + "<b>" + esc(myProfile.display_name) + "</b></div>" +
        '<div class="field" style="margin-top:14px"><label for="post-caption">Caption</label>' +
        '<textarea id="post-caption" rows="3" maxlength="500" placeholder="Viết caption cho bài viết…"></textarea></div>' +
        '<div class="picked-media" id="post-picked"></div>' +
        '<button type="button" class="btn ghost block" id="post-add-media">Thêm ảnh / video</button>' +
        '<p class="hint" style="margin-top:8px">Chọn nhiều ảnh, hoặc một video. Ảnh sẽ qua bước cắt (1:1 / 4:5 / tự do) trước khi đăng.</p>' +
        '<button type="button" class="btn block" id="post-submit" style="margin-top:14px">Đăng bài</button>' +
        "</div>");
      bindOverlayClose(ov);
      $("#post-add-media", ov).addEventListener("click", () => $("#file-post-media").click());
      $("#post-submit", ov).addEventListener("click", submitPost);
    }
    function renderPickedMedia() {
      const box = $("#post-picked");
      if (!box) return;
      box.innerHTML = composerFiles.map((it) => it.type === "video"
        ? '<video src="' + it.url + '" muted playsinline></video>'
        : '<img src="' + it.url + '" alt="Ảnh đã chọn" />').join("");
    }
    async function onPostMediaPicked(files) {
      const list = Array.from(files || []);
      if (!list.length) return;
      const wantsVideo = list.some((f) => /^video\//.test(f.type));
      if ((wantsVideo || composerFiles.some((f) => f.type === "video")) && (list.length > 1 || composerFiles.length)) {
        toast("Bài có video thì chỉ đăng 1 video thôi nhé.");
        return;
      }
      for (const f of list) {
        if (/^video\//.test(f.type)) {
          if (f.size > 50 * 1024 * 1024) { toast("Video hơi lớn — chọn video dưới 50MB nhé."); continue; }
          composerFiles.push({ file: f, type: "video", url: URL.createObjectURL(f) });
        } else if (/^image\//.test(f.type)) {
          const cropped = await cropImage(f, {
            title: "Cắt ảnh bài viết", aspect: 1,
            aspects: [{ label: "1:1", value: 1 }, { label: "4:5", value: 0.8 }, { label: "Tự do", value: "free" }]
          });
          if (cropped) composerFiles.push({ file: cropped, type: "photo", url: URL.createObjectURL(cropped) });
        }
      }
      renderPickedMedia();
    }
    async function submitPost() {
      const caption = $("#post-caption").value.trim();
      if (!caption && !composerFiles.length) { toast("Hãy viết caption hoặc thêm ảnh/video."); return; }
      const btn = $("#post-submit");
      btn.disabled = true; btn.textContent = "Đang đăng…";
      try {
        const media = [];
        for (const it of composerFiles) {
          toast("Đang tải media lên…");
          const url = await uploadMediaFile(it.file);
          if (!url) throw new Error("upload-failed");
          media.push({ type: it.type, url });
        }
        const { data, error } = await sb.from("posts").insert({ author_id: me.id, caption, media }).select().single();
        if (error) throw error;
        postsCache.set(data.id, data);
        likesByPost.set(data.id, new Set());
        commentCountByPost.set(data.id, 0);
        feedPosts.unshift(data);
        closeSocialOverlay();
        toast("Đã đăng bài viết");
        if (currentTab === "feed") renderFeed();
        if (currentTab === "me") renderMe();
      } catch (err) {
        btn.disabled = false; btn.textContent = "Đăng bài";
        if (!err || err.message !== "upload-failed") socialFail(err);
      }
    }
    async function deletePost(postId) {
      const sheet = openSocialSheet(
        '<button type="button" class="sheet-item" data-act="del">' + ICON_TRASH + "<span>Xóa bài viết này</span></button>" +
        '<button type="button" class="sheet-item" data-act="cancel"><span>Hủy</span></button>');
      $$("[data-act]", sheet).forEach((b) => b.addEventListener("click", async () => {
        const act = b.dataset.act;
        closeSocialSheet();
        if (act !== "del") return;
        const { error } = await sb.from("posts").delete().eq("id", postId);
        if (error) { socialFail(error); return; }
        feedPosts = feedPosts.filter((p) => p.id !== postId);
        postsCache.delete(postId);
        toast("Đã xóa bài viết");
        if (currentTab === "feed") renderFeed();
        if (currentTab === "me") renderMe();
      }));
    }

    /* ---------------- bình luận / chi tiết bài / chia sẻ ---------------- */
    async function openComments(postId) {
      const ov = openSocialOverlay(overlayHead("Bình luận") +
        '<div class="so-body"><div id="cmt-list"><div class="empty-note">Đang tải bình luận…</div></div>' +
        '<form class="comment-form" id="cmt-form">' + avatarHTML(myProfile, 36) +
        '<input id="cmt-input" type="text" maxlength="300" placeholder="Viết bình luận…" autocomplete="off" />' +
        '<button class="btn small" type="submit">Gửi</button></form></div>');
      bindOverlayClose(ov);
      const load = async () => {
        const { data, error } = await sb.from("post_comments").select("*").eq("post_id", postId).order("created_at", { ascending: true }).limit(200);
        const box = $("#cmt-list");
        if (!box) return;
        if (error) { box.innerHTML = '<div class="empty-note">' + esc(friendlyError(error)) + "</div>"; return; }
        const comments = data || [];
        commentCountByPost.set(postId, comments.length);
        await fetchProfiles(comments.map((c) => c.user_id));
        box.innerHTML = comments.length ? comments.map((c) => {
          const u = profilesById.get(c.user_id) || { display_name: "Người dùng", username: "" };
          return '<div class="comment-row">' + avatarHTML(u, 36) + '<span class="grow"><b>' + esc(u.display_name) + "</b> " + esc(c.body) +
            '<span class="time">' + fmtAgo(c.created_at) + "</span></span>" +
            (c.user_id === me.id ? '<button type="button" class="react-btn" style="opacity:0.55" data-del-cmt="' + c.id + '" aria-label="Xóa bình luận">' + ICON_TRASH + "</button>" : "") + "</div>";
        }).join("") : '<div class="empty-note">Chưa có bình luận nào. Viết bình luận đầu tiên nhé.</div>';
        $$("[data-del-cmt]", box).forEach((b) => b.addEventListener("click", async () => {
          await sb.from("post_comments").delete().eq("id", Number(b.dataset.delCmt));
          load();
          if (currentTab === "feed") renderFeed();
        }));
      };
      load();
      $("#cmt-form", ov).addEventListener("submit", async (e) => {
        e.preventDefault();
        const inp = $("#cmt-input");
        const body = inp.value.trim();
        if (!body) return;
        inp.value = "";
        const { error } = await sb.from("post_comments").insert({ post_id: postId, user_id: me.id, body });
        if (error) { socialFail(error); return; }
        commentCountByPost.set(postId, (commentCountByPost.get(postId) || 0) + 1);
        load();
        if (currentTab === "feed") renderFeed();
      });
    }
    function openPostDetail(postId) {
      (async () => {
        let post = postsCache.get(postId);
        if (!post) {
          const { data, error } = await sb.from("posts").select("*").eq("id", postId).maybeSingle();
          if (error || !data) { toast("Không mở được bài viết — có thể bài đã bị xóa hoặc bạn chưa kết bạn với người đăng."); return; }
          post = data;
          postsCache.set(postId, post);
          await fetchProfiles([post.author_id]);
          if (!likesByPost.has(postId)) {
            const lk = await sb.from("post_likes").select("*").eq("post_id", postId);
            likesByPost.set(postId, new Set(((lk && lk.data) || []).map((l) => l.user_id)));
            const cr = await sb.from("post_comments").select("id", { count: "exact", head: true }).eq("post_id", postId);
            commentCountByPost.set(postId, (cr && cr.count) || 0);
          }
        }
        const ov = openSocialOverlay(overlayHead("Bài viết") + '<div class="so-body" style="padding-top:4px">' + postCardHTML(post) + "</div>");
        bindOverlayClose(ov);
        bindPostCards(ov);
      })();
    }
    function openSharePicker(postId) {
      const friends = friendIds().map((id) => profilesById.get(id)).filter(Boolean);
      const sheet = openSocialSheet('<div style="font-weight:700;font-size:15.5px;padding:6px 6px 4px">Chia sẻ bài viết tới</div>' +
        (friends.length
          ? friends.map((p) => '<button type="button" class="sheet-item" data-share-to="' + p.id + '">' + avatarHTML(p, 34) + "<span>" + esc(p.display_name) + "</span></button>").join("")
          : '<p class="hint" style="padding:6px">Chưa có bạn nào để chia sẻ.</p>') +
        '<button type="button" class="sheet-item" data-act="cancel"><span>Hủy</span></button>');
      $$("[data-share-to]", sheet).forEach((b) => b.addEventListener("click", async () => {
        const peer = profilesById.get(b.dataset.shareTo);
        closeSocialSheet();
        if (!peer) return;
        const { data, error } = await sb.from("messages").insert({ sender_id: me.id, receiver_id: peer.id, body: "[[post:" + postId + "]]" }).select().single();
        if (error) { toast(friendlyError(error)); return; }
        lastMsgByPeer.set(peer.id, data);
        toast("Đã chia sẻ bài viết tới " + peer.display_name);
        if (currentTab === "chats") renderChats();
      }));
      const cancel = $("[data-act='cancel']", sheet);
      if (cancel) cancel.addEventListener("click", closeSocialSheet);
    }

    /* ---------------- story: tạo (màn hình "Thêm vào tin") ---------------- */
    function myRecentMediaCells() {
      const cells = [];
      feedPosts.filter((p) => p.author_id === me.id).forEach((p) => {
        (Array.isArray(p.media) ? p.media : []).forEach((md) => cells.push(md));
      });
      (storiesByAuthor.get(me.id) || []).forEach((s) => cells.push({ type: s.media_type, url: s.media_url }));
      return cells.slice(0, 24);
    }
    function openStoryCreate() {
      const root = $("#social-root");
      const recent = myRecentMediaCells();
      root.innerHTML = '<div class="story-create">' +
        '<div class="sc-head"><button class="sv-close" data-sc-close type="button" aria-label="Đóng"><svg viewBox="0 0 24 24" fill="none"><path d="M18 6 6 18M6 6l12 12" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg></button><h3>Thêm vào tin</h3><span style="width:40px"></span></div>' +
        '<div class="sc-sub">Gần đây</div>' +
        '<div class="sc-grid">' +
        '<button type="button" class="sc-cell cam" data-sc-camera aria-label="Chụp ảnh hoặc quay video">' + ICON_CAM + "</button>" +
        '<button type="button" class="sc-cell cam" data-sc-gallery aria-label="Chọn từ thư viện"><span style="text-align:center">' + ICON_IMG + '<span style="display:block;font-size:13px;font-weight:600;margin-top:6px">Thư viện</span></span></button>' +
        recent.map((md, i) => '<button type="button" class="sc-cell" data-sc-recent="' + i + '">' +
          (md.type === "video"
            ? '<video src="' + esc(md.url) + '" muted playsinline preload="metadata"></video><span class="vid-badge">VIDEO</span>'
            : '<img src="' + esc(md.url) + '" alt="Ảnh gần đây" loading="lazy" />') + "</button>").join("") +
        "</div>" +
        '<p class="hint" style="color:#aaa;padding:0 16px 20px">Chạm vào một ảnh/video gần đây để đăng ngay làm story, hoặc chụp / chọn mới từ thư viện. Story chỉ bạn bè đã kết bạn mới thấy và tự hết sau 24 giờ.</p>' +
        "</div>";
      $("[data-sc-close]", root).addEventListener("click", closeSocialOverlay);
      $("[data-sc-camera]", root).addEventListener("click", () => $("#file-story-camera").click());
      $("[data-sc-gallery]", root).addEventListener("click", () => $("#file-story-gallery").click());
      $$("[data-sc-recent]", root).forEach((b) => b.addEventListener("click", () => {
        const md = recent[Number(b.dataset.scRecent)];
        if (md) createStory(md.type, md.url);
      }));
    }
    async function onStoryFilePicked(file) {
      if (!file) return;
      const isVideo = /^video\//.test(file.type);
      const isImage = /^image\//.test(file.type);
      if (!isVideo && !isImage) { toast("File này không phải ảnh hoặc video."); return; }
      if (file.size > 50 * 1024 * 1024) { toast("File hơi lớn — chọn file dưới 50MB nhé."); return; }
      let upFile = file;
      if (isImage) {
        upFile = await cropImage(file, { title: "Cắt ảnh story", aspect: 9 / 16 });
        if (!upFile) return;
      }
      toast("Đang đăng story…");
      const url = await uploadMediaFile(upFile);
      if (url) createStory(isVideo ? "video" : "photo", url);
    }
    async function createStory(mediaType, mediaUrl) {
      const { data, error } = await sb.from("stories").insert({ author_id: me.id, media_type: mediaType, media_url: mediaUrl }).select().single();
      if (error) { socialFail(error); return; }
      if (!storiesByAuthor.has(me.id)) storiesByAuthor.set(me.id, []);
      storiesByAuthor.get(me.id).push(data);
      closeSocialOverlay();
      toast("Đã đăng story");
      if (currentTab === "feed") renderFeed();
    }

    /* ---------------- story: xem toàn màn hình ---------------- */
    let svState = null;
    function openStoryViewer(authorId, storiesOverride, titleOverride) {
      const stories = storiesOverride || storiesByAuthor.get(authorId) || [];
      if (!stories.length) { toast("Chưa có story nào."); return; }
      const author = profilesById.get(authorId) || myProfile;
      svState = { stories: stories.slice(), idx: 0, author, raf: null, startedAt: 0, title: titleOverride || "" };
      renderStoryViewer();
    }
    function closeStoryViewer() {
      stopStoryTimer();
      svState = null;
      $("#social-root").innerHTML = "";
    }
    function stopStoryTimer() {
      if (svState && svState.raf) cancelAnimationFrame(svState.raf);
      if (svState) svState.raf = null;
    }
    function renderStoryViewer() {
      const sv = svState;
      if (!sv) return;
      const story = sv.stories[sv.idx];
      const author = sv.author;
      const mine = story.author_id === me.id;
      const root = $("#social-root");
      root.innerHTML = '<div class="story-viewer">' +
        '<div class="sv-media">' + (story.media_type === "video"
          ? '<video id="sv-video" src="' + esc(story.media_url) + '" autoplay playsinline></video>'
          : '<img src="' + esc(story.media_url) + '" alt="Story" />') + "</div>" +
        '<button type="button" class="sv-tap prev" data-sv-prev aria-label="Story trước"></button>' +
        '<button type="button" class="sv-tap next" data-sv-next aria-label="Story sau"></button>' +
        '<div class="sv-top"><div class="sv-progress">' + sv.stories.map((_, i) =>
          '<span class="seg' + (i < sv.idx ? " done" : "") + '"><i data-seg="' + i + '"></i></span>').join("") + "</div>" +
        '<div class="sv-user">' + avatarHTML(author, 34) +
        '<span class="grow"><span class="name">' + esc(mine ? "Tin của bạn" : author.display_name) + '</span><span class="time">' + (sv.title ? esc(sv.title) : fmtStoryAgo(story.created_at)) + "</span></span>" +
        '<button type="button" class="sv-close" data-sv-close aria-label="Đóng story"><svg viewBox="0 0 24 24" fill="none"><path d="M18 6 6 18M6 6l12 12" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg></button></div></div>' +
        '<div class="sv-bottom">' +
        (mine ? '<button type="button" class="sv-viewers" data-sv-activity><span class="faces" data-sv-faces></span><span>Hoạt động</span></button>' : "<span></span>") +
        (mine ? '<button type="button" class="sv-act" data-sv-highlight>' + ICON_STAR + "<span>Tin nổi bật</span></button>" : "") +
        '<button type="button" class="sv-act" data-sv-more>' + ICON_DOTS + "<span>Xem thêm</span></button>" +
        "</div></div>";
      $("[data-sv-close]", root).addEventListener("click", closeStoryViewer);
      $("[data-sv-prev]", root).addEventListener("click", () => storyNav(-1));
      $("[data-sv-next]", root).addEventListener("click", () => storyNav(1));
      const more = $("[data-sv-more]", root);
      if (more) more.addEventListener("click", () => openStoryMore(story));
      const hlBtn = $("[data-sv-highlight]", root);
      if (hlBtn) hlBtn.addEventListener("click", () => openHighlightPicker(story));
      const act = $("[data-sv-activity]", root);
      if (act) {
        loadStoryViewersFaces(story);
        act.addEventListener("click", () => openStoryViewers(story));
      }
      if (!mine) recordStoryView(story);
      startStoryTimer(story);
    }
    function startStoryTimer(story) {
      stopStoryTimer();
      const sv = svState;
      if (!sv) return;
      let dur = 5000;
      const vid = $("#sv-video");
      if (vid) {
        const setDur = () => { if (vid.duration && isFinite(vid.duration)) dur = Math.min(vid.duration * 1000, 60000); };
        vid.addEventListener("loadedmetadata", setDur);
        vid.addEventListener("ended", () => storyNav(1));
        setDur();
      }
      sv.startedAt = Date.now();
      const tick = () => {
        if (!svState || svState !== sv) return;
        const el = $("[data-seg='" + sv.idx + "']");
        const pct = Math.min(100, (Date.now() - sv.startedAt) / dur * 100);
        if (el) el.style.width = pct + "%";
        if (pct >= 100 && !vid) { storyNav(1); return; }
        sv.raf = requestAnimationFrame(tick);
      };
      sv.raf = requestAnimationFrame(tick);
    }
    function storyNav(dir) {
      const sv = svState;
      if (!sv) return;
      const next = sv.idx + dir;
      if (next < 0) return;
      if (next >= sv.stories.length) { closeStoryViewer(); return; }
      sv.idx = next;
      renderStoryViewer();
    }
    async function recordStoryView(story) {
      try {
        await sb.from("story_views").upsert({ story_id: story.id, viewer_id: me.id }, { onConflict: "story_id,viewer_id", ignoreDuplicates: true });
      } catch (_) {}
    }
    async function storyViewers(story) {
      try {
        const { data } = await sb.from("story_views").select("*").eq("story_id", story.id).order("created_at", { ascending: true });
        const rows = data || [];
        await fetchProfiles(rows.map((r) => r.viewer_id));
        return rows;
      } catch (_) { return []; }
    }
    async function loadStoryViewersFaces(story) {
      const rows = await storyViewers(story);
      const faces = $("[data-sv-faces]");
      if (!faces) return;
      faces.innerHTML = rows.length
        ? rows.slice(0, 3).map((r) => avatarHTML(profilesById.get(r.viewer_id) || { display_name: "?", username: "?" }, 30)).join("")
        : avatarHTML({ display_name: "?", username: "?" }, 30);
    }
    async function openStoryViewers(story) {
      const rows = await storyViewers(story);
      const sheet = openSocialSheet('<div style="font-weight:700;font-size:15.5px;padding:6px">Hoạt động — người đã xem</div>' +
        (rows.length ? rows.map((r) => {
          const u = profilesById.get(r.viewer_id) || { display_name: "Người dùng", username: "" };
          return '<div class="row-item">' + avatarHTML(u, 40) + '<span class="grow"><span class="name">' + esc(u.display_name) + '</span><span class="sub">' + fmtAgo(r.created_at) + "</span></span></div>";
        }).join("") : '<p class="hint" style="padding:6px">Chưa có ai xem story này.</p>') +
        '<button type="button" class="sheet-item" data-act="cancel"><span>Đóng</span></button>');
      $("[data-act='cancel']", sheet).addEventListener("click", closeSocialSheet);
    }
    function openStoryMore(story) {
      const mine = story.author_id === me.id;
      const sheet = openSocialSheet(
        (mine
          ? '<button type="button" class="sheet-item" data-act="hl">' + ICON_STAR + "<span>Thêm vào tin nổi bật</span></button>" +
            '<button type="button" class="sheet-item" data-act="del">' + ICON_TRASH + "<span>Xóa story này</span></button>"
          : "") +
        '<button type="button" class="sheet-item" data-act="cancel"><span>Đóng</span></button>');
      $$("[data-act]", sheet).forEach((b) => b.addEventListener("click", async () => {
        const act = b.dataset.act;
        closeSocialSheet();
        if (act === "hl") openHighlightPicker(story);
        if (act === "del") {
          const { error } = await sb.from("stories").delete().eq("id", story.id);
          if (error) { socialFail(error); return; }
          const arr = storiesByAuthor.get(me.id) || [];
          storiesByAuthor.set(me.id, arr.filter((s) => s.id !== story.id));
          toast("Đã xóa story");
          closeStoryViewer();
          if (currentTab === "feed") renderFeed();
        }
      }));
    }

    /* ---------------- tin nổi bật ---------------- */
    async function openHighlightPicker(story) {
      await loadMyHighlights();
      const sheet = openSocialSheet('<div style="font-weight:700;font-size:15.5px;padding:6px">Lưu vào tin nổi bật</div>' +
        myHighlights.map((h) => '<button type="button" class="sheet-item" data-hl-pick="' + h.id + '">' +
          '<span class="hl-ring" style="width:44px;height:44px">' + (h.cover_url
            ? '<img src="' + esc(h.cover_url) + '" alt="" style="width:38px;height:38px" />'
            : '<span class="hl-cover-txt" style="width:38px;height:38px;font-size:16px">★</span>') +
          "</span><span>" + esc(h.title) + "</span></button>").join("") +
        '<div style="padding:10px 6px 2px"><div class="field" style="margin-bottom:8px"><label for="hl-new-title">Hoặc tạo bộ mới</label>' +
        '<input id="hl-new-title" type="text" maxlength="30" placeholder="Tên bộ, ví dụ: Kỷ niệm" /></div>' +
        '<button type="button" class="btn block" data-hl-create>Tạo bộ &amp; lưu story này</button></div>' +
        '<button type="button" class="sheet-item" data-act="cancel"><span>Hủy</span></button>');
      $$("[data-hl-pick]", sheet).forEach((b) => b.addEventListener("click", () => addStoryToHighlight(Number(b.dataset.hlPick), story)));
      $("[data-hl-create]", sheet).addEventListener("click", async () => {
        const title = $("#hl-new-title").value.trim();
        if (!title) { toast("Hãy đặt tên cho bộ tin nổi bật."); return; }
        const { data, error } = await sb.from("highlights").insert({ owner_id: me.id, title, cover_url: story.media_url }).select().single();
        if (error) { socialFail(error); return; }
        myHighlights.push(data);
        highlightsByOwner.set(me.id, myHighlights);
        addStoryToHighlight(data.id, story);
      });
      $("[data-act='cancel']", sheet).addEventListener("click", closeSocialSheet);
    }
    async function addStoryToHighlight(hlId, story) {
      const { error } = await sb.from("highlight_items").upsert(
        { highlight_id: hlId, story_id: story.id },
        { onConflict: "highlight_id,story_id", ignoreDuplicates: true });
      if (error) { socialFail(error); return; }
      const hl = myHighlights.find((h) => h.id === hlId);
      if (hl && !hl.cover_url) {
        hl.cover_url = story.media_url;
        sb.from("highlights").update({ cover_url: story.media_url }).eq("id", hlId).then(() => {});
      }
      highlightItemsCache.delete(hlId);
      closeSocialSheet();
      toast("Đã lưu vào tin nổi bật" + (hl ? " “" + hl.title + "”" : ""));
      if (currentTab === "me") renderMe();
    }
    function highlightsRowHTML(ownerId, list, isMine) {
      let html = '<div class="hl-row">';
      if (isMine) {
        html += '<button type="button" class="hl-item" data-hl-new><span class="hl-ring"><span class="hl-plus">+</span></span><span class="hl-name">Mới</span></button>';
      }
      html += list.map((h) => '<button type="button" class="hl-item" data-hl-open="' + h.id + '" data-hl-owner="' + ownerId + '"><span class="hl-ring">' +
        (h.cover_url ? '<img src="' + esc(h.cover_url) + '" alt="Bìa tin nổi bật" loading="lazy" />' : '<span class="hl-cover-txt">★</span>') +
        '</span><span class="hl-name">' + esc(h.title) + "</span></button>").join("");
      return html + "</div>";
    }
    function bindHighlightsRow(scope) {
      $$("[data-hl-open]", scope).forEach((b) => b.addEventListener("click", async () => {
        const hlId = Number(b.dataset.hlOpen);
        const ownerId = b.dataset.hlOwner;
        const list = highlightsByOwner.get(ownerId) || [];
        const hl = list.find((h) => h.id === hlId) || { id: hlId, title: "Tin nổi bật" };
        const stories = await highlightStories(hlId);
        if (!stories.length) { toast("Bộ này chưa có story nào."); return; }
        await fetchProfiles(stories.map((s) => s.author_id));
        openStoryViewer(ownerId, stories, hl.title);
      }));
      $$("[data-hl-new]", scope).forEach((b) => b.addEventListener("click", () => {
        const mine = storiesByAuthor.get(me.id) || [];
        if (!mine.length) {
          toast("Bạn chưa có story nào đang còn — đăng một story trước, rồi lưu vào tin nổi bật từ màn hình xem story.");
          openStoryCreate();
          return;
        }
        openHighlightPicker(mine[mine.length - 1]);
      }));
    }
    function postGridHTML(posts) {
      if (!posts.length) return '<div class="empty-note">Chưa có bài viết nào.</div>';
      return '<div class="post-grid">' + posts.map((p) => {
        const media = Array.isArray(p.media) ? p.media : [];
        const first = media[0];
        return '<button type="button" class="cell" data-grid-post="' + p.id + '">' +
          (first
            ? (first.type === "video"
              ? '<video src="' + esc(first.url) + '" muted playsinline preload="metadata"></video><span class="vid-badge">' + ICON_PLAY_SM + "</span>"
              : '<img src="' + esc(first.url) + '" alt="Ảnh bài viết" loading="lazy" />')
            : '<span class="txt-cell">' + esc(p.caption || "Bài viết") + "</span>") +
          "</button>";
      }).join("") + "</div>";
    }
    function bindPostGrid(scope) {
      $$("[data-grid-post]", scope).forEach((b) => b.addEventListener("click", () => openPostDetail(Number(b.dataset.gridPost))));
    }

    /* ---------------- trang cá nhân: bìa + phần của tôi ---------------- */
    function coverHTML(profile, isMine) {
      return '<div class="ig-cover">' +
        (profile.cover_url
          ? '<img src="' + esc(profile.cover_url) + '" alt="Ảnh bìa trang cá nhân" />'
          : '<div class="cover-empty">Chưa có ảnh bìa</div>') +
        (isMine ? '<button type="button" class="cover-btn" id="cover-change-btn">' + ICON_CAM + "<span>Đổi ảnh bìa</span></button>" : "") +
        "</div>";
    }
    async function fillMeSocial() {
      const statEl = $("#me-stat-posts");
      const hlBox = $("#me-highlights");
      const gridBox = $("#me-post-grid");
      if (!statEl && !hlBox && !gridBox) return;
      if (!socialReady) await loadSocialData();
      const mine = feedPosts.filter((p) => p.author_id === me.id);
      if (statEl) statEl.textContent = String(mine.length);
      if (hlBox) { hlBox.innerHTML = highlightsRowHTML(me.id, myHighlights, true); bindHighlightsRow(hlBox); }
      if (gridBox) { gridBox.innerHTML = postGridHTML(mine); bindPostGrid(gridBox); }
    }
    $("#file-cover").addEventListener("change", async (e) => {
      const file = e.target.files && e.target.files[0];
      e.target.value = "";
      if (!file) return;
      if (!/^image\//.test(file.type)) { toast("Hãy chọn một file ảnh."); return; }
      if (file.size > 8 * 1024 * 1024) { toast("Ảnh hơi nặng — chọn ảnh dưới 8MB nhé."); return; }
      const cropped = await cropImage(file, { title: "Cắt ảnh bìa", aspect: 8 / 3 });
      if (!cropped) return;
      toast("Đang tải ảnh bìa…");
      const url = await uploadMediaFile(cropped);
      if (!url) return;
      const { error } = await sb.from("profiles").update({ cover_url: url }).eq("id", me.id);
      if (error) {
        toast("Chưa lưu được ảnh bìa — có thể máy chủ chưa có cột cover_url. Hãy chạy phần SQL cập nhật mới trong app.");
        return;
      }
      myProfile.cover_url = url;
      profilesById.set(me.id, myProfile);
      toast("Đã đổi ảnh bìa");
      if (currentTab === "me") renderMe();
    });

    /* ---------------- trang cá nhân của người khác ----------------
       Danh sách bạn bè của chủ trang CHỈ hiện khi người xem là chính
       chủ hoặc đã kết bạn với chủ trang (máy chủ cũng chặn bằng RLS:
       policy friendships_select_friends). Chưa kết bạn thì chỉ thấy
       thông báo riêng tư, không thấy danh sách. */
    async function openUserProfile(p) {
      if (!p) return;
      if (p.id === me.id) { closeSocialOverlay(); switchTab("me"); return; }
      const ov = openSocialOverlay(overlayHead("@" + p.username) +
        '<div class="so-body" style="padding-top:0"><div id="up-body"><div class="empty-note">Đang tải trang cá nhân…</div></div></div>');
      bindOverlayClose(ov);
      const box = $("#up-body");
      if (!box) return;
      const isFriend = relWith(p.id).type === "friend";
      let posts = feedPosts.filter((x) => x.author_id === p.id);
      try {
        const { data } = await sb.from("posts").select("*").eq("author_id", p.id).order("created_at", { ascending: false }).limit(60);
        if (data) { posts = data; data.forEach((x) => postsCache.set(x.id, x)); }
      } catch (_) {}
      const hls = isFriend || true ? await loadHighlightsOf(p.id) : [];
      let friendCount = null;
      let friendsHTML = "";
      if (isFriend) {
        try {
          const { data } = await sb.from("friendships").select("*")
            .or("requester_id.eq." + p.id + ",addressee_id.eq." + p.id)
            .eq("status", "accepted");
          const rows = data || [];
          const fids = rows.map((f) => (f.requester_id === p.id ? f.addressee_id : f.requester_id));
          await fetchProfiles(fids);
          const flist = fids.map((id) => profilesById.get(id)).filter(Boolean)
            .sort((a, b) => a.display_name.localeCompare(b.display_name, "vi"));
          friendCount = flist.length;
          friendsHTML = '<div class="section-title" style="margin-left:2px">Bạn bè (' + flist.length + ")</div>" +
            (flist.length
              ? flist.map((f) => '<button type="button" class="row-item" data-up-friend="' + f.id + '">' + avatarHTML(f, 46) +
                  '<span class="grow"><span class="name">' + esc(f.display_name) + '</span><span class="sub">@' + esc(f.username) + "</span></span></button>").join("")
              : '<p class="hint" style="padding:0 2px">Chưa có bạn bè nào.</p>');
        } catch (_) {
          friendsHTML = '<div class="section-title" style="margin-left:2px">Bạn bè</div><div class="friend-lock-note"><span>Không tải được danh sách bạn bè.</span></div>';
        }
      } else {
        friendsHTML = '<div class="section-title" style="margin-left:2px">Bạn bè</div>' +
          '<div class="friend-lock-note"><span aria-hidden="true">🔒</span><span>Danh sách bạn bè của ' + esc(p.display_name) + " chỉ hiển thị với bạn bè của họ. Kết bạn để xem danh sách này nhé.</span></div>";
      }
      box.innerHTML = coverHTML(p, false) +
        '<div class="ig-head">' + avatarHTML(p, 84) +
        '<div class="ig-stats"><div><span class="n">' + posts.length + '</span><span class="l">bài viết</span></div>' +
        '<div><span class="n">' + (friendCount == null ? "—" : friendCount) + '</span><span class="l">bạn bè</span></div></div></div>' +
        '<div class="ig-name"><b>' + esc(p.display_name) + '</b> <span class="u">@' + esc(p.username) + "</span></div>" +
        '<div style="padding:12px 4px 0"><button type="button" class="btn block" id="up-chat">Nhắn tin</button></div>' +
        highlightsRowHTML(p.id, hls, false) +
        postGridHTML(posts) +
        friendsHTML;
      bindHighlightsRow(box);
      bindPostGrid(box);
      $("#up-chat", box).addEventListener("click", () => { closeSocialOverlay(); openChat(p); });
      $$("[data-up-friend]", box).forEach((b) => b.addEventListener("click", () => {
        const f = profilesById.get(b.dataset.upFriend);
        if (f) openUserProfile(f);
      }));
    }

    /* ---------------- realtime mảng xã hội ---------------- */
    let socialRefreshTimer = null;
    function scheduleSocialRefresh() {
      clearTimeout(socialRefreshTimer);
      socialRefreshTimer = setTimeout(async () => {
        await loadSocialData();
        if (currentTab === "feed") renderFeed();
        if (currentTab === "me") fillMeSocial();
      }, 700);
    }
    function subscribeSocial() {
      const ch = sb.channel("social-all")
        .on("postgres_changes", { event: "*", schema: "public", table: "posts" }, scheduleSocialRefresh)
        .on("postgres_changes", { event: "*", schema: "public", table: "post_likes" }, scheduleSocialRefresh)
        .on("postgres_changes", { event: "*", schema: "public", table: "post_comments" }, scheduleSocialRefresh)
        .on("postgres_changes", { event: "INSERT", schema: "public", table: "stories" }, scheduleSocialRefresh)
        .subscribe();
      rtChannels.push(ch);
    }

    /* ---------------- đầu vào file cho mảng xã hội ---------------- */
    $("#file-story-gallery").addEventListener("change", (e) => {
      const f = e.target.files && e.target.files[0];
      e.target.value = "";
      if (f) onStoryFilePicked(f);
    });
    $("#file-story-camera").addEventListener("change", (e) => {
      const f = e.target.files && e.target.files[0];
      e.target.value = "";
      if (f) onStoryFilePicked(f);
    });
    $("#file-post-media").addEventListener("change", (e) => {
      const files = e.target.files;
      e.target.value = "";
      if (files && files.length) onPostMediaPicked(files);
    });

    /* ================================================================
       TRÌNH CẮT ẢNH — dùng cho MỌI chỗ chọn ảnh trong app (ảnh đại
       diện, ảnh bìa, ảnh bài viết, story, ảnh gửi trong chat, ảnh
       nền đoạn chat). Kéo để dời vị trí, trượt thanh / chụm 2 ngón /
       lăn chuột để phóng to thu nhỏ; bấm "Xong" mới cắt bằng canvas
       và trả về File đã cắt. Video bỏ qua bước này.
       ================================================================ */
    function cropImage(file, opts) {
      opts = opts || {};
      return new Promise((resolve) => {
        const url = URL.createObjectURL(file);
        const img = new Image();
        img.onload = () => {
          const aspects = opts.aspects || null;
          let aspect = opts.aspect == null ? "free" : opts.aspect;
          const effAspect = () => (aspect === "free" ? img.naturalWidth / img.naturalHeight : aspect);
          const root = document.createElement("div");
          root.className = "crop-overlay";
          root.innerHTML =
            '<div class="crop-head"><button type="button" data-crop-cancel>Hủy</button><h3>' + esc(opts.title || "Chỉnh sửa ảnh") + '</h3><button type="button" class="go" data-crop-ok>Xong</button></div>' +
            '<div class="crop-mid"><div class="crop-stage"><img alt="" /><div class="crop-frame"></div></div></div>' +
            '<div class="crop-bar">' +
            (aspects
              ? '<div class="crop-aspects">' + aspects.map((a, i) => '<button type="button" data-crop-aspect="' + i + '"' + (i === 0 ? ' class="on"' : "") + ">" + esc(a.label) + "</button>").join("") + "</div>"
              : "") +
            '<div class="zoom-row"><span>−</span><input type="range" min="1" max="3" step="0.01" value="1" data-crop-zoom aria-label="Phóng to thu nhỏ" /><span>+</span></div>' +
            '<div class="crop-hint">Kéo ảnh để chọn vùng cắt · trượt thanh hoặc chụm 2 ngón để phóng to / thu nhỏ</div>' +
            "</div>";
          document.body.appendChild(root);
          const stage = $(".crop-stage", root);
          const imgEl = $("img", root);
          imgEl.src = url;
          const zoomInput = $("[data-crop-zoom]", root);
          let W = 0, H = 0, s0 = 1, z = 1, ox = 0, oy = 0;
          function dispW() { return img.naturalWidth * s0 * z; }
          function dispH() { return img.naturalHeight * s0 * z; }
          function clamp() {
            const mx = Math.max(0, (dispW() - W) / 2);
            const my = Math.max(0, (dispH() - H) / 2);
            ox = Math.min(mx, Math.max(-mx, ox));
            oy = Math.min(my, Math.max(-my, oy));
          }
          function draw() {
            imgEl.style.width = dispW() + "px";
            imgEl.style.height = dispH() + "px";
            imgEl.style.transform = "translate(calc(-50% + " + ox + "px), calc(-50% + " + oy + "px))";
          }
          function layout() {
            const maxW = Math.min(window.innerWidth - 24, 430);
            const a = effAspect();
            W = maxW;
            H = Math.round(W / a);
            const maxH = Math.round(window.innerHeight * 0.52);
            if (H > maxH) { H = maxH; W = Math.round(H * a); }
            stage.style.width = W + "px";
            stage.style.height = H + "px";
            s0 = Math.max(W / img.naturalWidth, H / img.naturalHeight);
            clamp();
            draw();
          }
          layout();
          zoomInput.addEventListener("input", () => { z = Number(zoomInput.value); clamp(); draw(); });
          stage.addEventListener("wheel", (e) => {
            e.preventDefault();
            z = Math.min(3, Math.max(1, z - Math.sign(e.deltaY) * 0.08));
            zoomInput.value = String(z);
            clamp(); draw();
          }, { passive: false });
          const pointers = new Map();
          let pinchDist = 0;
          stage.addEventListener("pointerdown", (e) => {
            try { stage.setPointerCapture(e.pointerId); } catch (_) {}
            pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
            if (pointers.size === 2) {
              const pts = Array.from(pointers.values());
              pinchDist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
            }
          });
          stage.addEventListener("pointermove", (e) => {
            if (!pointers.has(e.pointerId)) return;
            const prev = pointers.get(e.pointerId);
            const dx = e.clientX - prev.x, dy = e.clientY - prev.y;
            pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
            if (pointers.size === 2) {
              const pts = Array.from(pointers.values());
              const d = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
              if (pinchDist > 0) {
                z = Math.min(3, Math.max(1, z * (d / pinchDist)));
                zoomInput.value = String(z);
              }
              pinchDist = d;
            } else {
              ox += dx; oy += dy;
            }
            clamp(); draw();
          });
          const endPointer = (e) => { pointers.delete(e.pointerId); if (pointers.size < 2) pinchDist = 0; };
          stage.addEventListener("pointerup", endPointer);
          stage.addEventListener("pointercancel", endPointer);
          if (aspects) {
            $$("[data-crop-aspect]", root).forEach((b) => b.addEventListener("click", () => {
              $$("[data-crop-aspect]", root).forEach((x) => x.classList.remove("on"));
              b.classList.add("on");
              aspect = aspects[Number(b.dataset.cropAspect)].value;
              z = 1; ox = 0; oy = 0; zoomInput.value = "1";
              layout();
            }));
          }
          function cleanup() { URL.revokeObjectURL(url); root.remove(); }
          $("[data-crop-cancel]", root).addEventListener("click", () => { cleanup(); resolve(null); });
          $("[data-crop-ok]", root).addEventListener("click", () => {
            const scale = s0 * z;
            const w = W / scale, h = H / scale;
            const x0 = (img.naturalWidth - w) / 2 - ox / scale;
            const y0 = (img.naturalHeight - h) / 2 - oy / scale;
            const k = Math.min(1, 1600 / Math.max(w, h));
            const canvas = document.createElement("canvas");
            canvas.width = Math.max(1, Math.round(w * k));
            canvas.height = Math.max(1, Math.round(h * k));
            const ctx = canvas.getContext("2d");
            ctx.drawImage(img, x0, y0, w, h, 0, 0, canvas.width, canvas.height);
            canvas.toBlob((blob) => {
              cleanup();
              if (!blob) { resolve(null); return; }
              resolve(new File([blob], "crop-" + Date.now() + ".jpg", { type: "image/jpeg" }));
            }, "image/jpeg", 0.9);
          });
        };
        img.onerror = () => {
          URL.revokeObjectURL(url);
          toast("Không đọc được ảnh này.");
          resolve(null);
        };
        img.src = url;
      });
    }

    /* ---------------- vào app ---------------- */
    async function enterApp() {
      showView("#view-app");
      $("#head-username").textContent = myProfile.username;
      try {
        await loadFriendships();
        await loadHiddenMessages();
        await loadConversations();
        await loadCustomStickers();
        await loadSocialData();
      } catch (err) {
        toast(friendlyError(err));
      }
      buildNav($("#bottom-nav"));
      switchTab("feed");
      updateBadges();
      subscribeRealtime();
      subscribeReactions();
      subscribeCallSignal();
      subscribeSocial();
      /* Xin quyền thông báo: thử ngay sau đăng nhập, và chắc chắn xin lại
         ở lần chạm đầu tiên (trình duyệt yêu cầu thao tác của người dùng) */
      requestNotifyPermission();
      document.addEventListener("pointerdown", function askNotifyOnce() {
        document.removeEventListener("pointerdown", askNotifyOnce);
        requestNotifyPermission();
      });
    }

    /* ---------------- khởi động ---------------- */
    (function init() {
      applyTheme();
      $("#sql-box").textContent = $("#sql-setup").textContent.trim();
      if (CONFIG.SUPABASE_URL && CONFIG.SUPABASE_ANON_KEY) {
        /* Hiện ngay màn hình kết nối kèm trạng thái đang tải, để người dùng
           thấy app đang làm việc thay vì tưởng app treo khi CDN chậm. */
        showView("#view-setup");
        setSetupLoading("Đang tải thư viện kết nối…");
        autoConnect();
      } else {
        showView("#view-setup");
      }
    })();
    </script>
  </body>
</html>
