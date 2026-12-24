// ===== Lớp dữ liệu web thật: đăng nhập + đọc/ghi Google Sheet qua Apps Script =====
// Giáo viên / trợ giảng chỉ nhận dữ liệu lớp của chính mình (Apps Script lọc trước khi trả).
const API = window.LGD_API || "";
const SKEY = "lgd_ses";
// Chế độ trong Sổ tay: "embed" = khung lịch nằm trong trang Sổ tay (GV dùng luôn đăng nhập Sổ tay); "site" = trang /lich/ riêng cho TG + điều tiết
const MODE = window.LGD_SOTAY ? (new URLSearchParams(location.search).has("sotay") ? "embed" : "site") : "plain";
function stGet(k) { for (const st of [sessionStorage, localStorage]) { try { const v = st.getItem(k); if (v) return v; } catch (e) {} } return null; }
function sotayWho() { if (!stGet("sk")) return null; try { const w = JSON.parse(stGet("who") || "{}"); return w.n && w.m ? w : null; } catch (e) { return null; } }
const wkey = w => w ? w.n.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase().replace(/\s+/g, " ").trim() + "|" + w.m.trim().toLowerCase() : "";
let SES = null; try { SES = JSON.parse(localStorage.getItem(SKEY) || "null"); } catch (e) {}
let TGN = [];          // tên trợ giảng (cho ô gõ tìm)
let LAST = {};         // ảnh chụp dữ liệu đã lưu, để biết phần nào thay đổi
let saving = null, saveTimer = null, booting = true;

async function api(action, payload) {
  if (!API) throw new Error("Chưa cấu hình link Apps Script (config.js).");
  const r = await fetch(API, { method: "POST", body: JSON.stringify(Object.assign({ action }, payload || {})) });
  const tx = await r.text(); let j = null; try { j = JSON.parse(tx); } catch (e) {}
  if (!j || (j.ok === false && !j.err && !j.need)) throw new Error("Lịch giảng dạy đang được cập nhật, Thầy/Cô quay lại sau ít phút");
  return j;
}
function esc(x) { return String(x == null ? "" : x).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])); }
function okDate(s) { return /^\d{1,2}\/\d{1,2}\/\d{4}$/.test(String(s).trim()); }
function setObj(o, n) { Object.keys(o).forEach(k => delete o[k]); Object.assign(o, n || {}); }
let BAD = [], BADROWS = [];
function applyData(d) {
  BAD = []; BADROWS = [];
  const rows = (d.classes || []).map(r => r.slice(0, 9).map(x => String(x || "").normalize("NFC").trim())).filter(r => r[0]);
  const good = rows.filter(r => { const ok = r[3] === "VIP" ? okDate(r[4]) && (d.vip || {})[r[0]] && d.vip[r[0]].length : okDate(r[4]) && (LT[r[2]] || []).length && /^[2-7CN]+$/.test(r[3]) && /\d+:\d+\s*-\s*\d+:\d+/.test(r[5]); if (!ok) { BAD.push(r[0]); BADROWS.push(r); } return ok; });
  CLASSES.splice(0, CLASSES.length, ...good);
  setObj(VIPS, normVip(d.vip)); setObj(SUBS, d.subs); setObj(CHANGES, d.changes); setObj(CLASS_OFF, d.off); setObj(MAKEUP, d.makeup); setObj(LEAVE, d.leave);
  if (window.LGD_HOLIDAYS) Object.assign(HOLIDAYS, d.holidays || {});
  Object.assign(HOLIDAYS, window.LGD_CENTER_OFF || {});   // 24/12: nghỉ toàn trung tâm (config.js), luôn tính   // 11/12 Thầy: tạm chưa tính ngày lễ, lịch dàn đều (bật lại: window.LGD_HOLIDAYS=true trong config.js)
  FEEDBACK = (d.fb || []).slice().reverse();
  const w = d.win || {}; CONG_WIN.from = +w.from || 1; CONG_WIN.to = +w.to || 5; CONG_WIN.extra = w.extra || {};
  CLASSES.forEach(c => { if (!SITE_COLOR[c[1]]) SITE_COLOR[c[1]] = "#5b6b63"; if (!REGION[c[1]]) REGION[c[1]] = /onl/i.test(c[1]) ? "ONL" : /hà nội|hn|cầu giấy|đống đa/i.test(c[1]) ? "HN" : "HCM"; });
  GVS = (d.gvs || []).filter(x => x[0]);
  rebuild(); LAST = snaps();
}
// Danh sách GV (trang "Danh sách GV" của Sổ tay) cho điều tiết chọn khi thêm lớp / xếp dạy thay
let GVS = [];
const _allGV = allGV;
allGV = function () { return GVS.length ? [...new Set(GVS.map(x => x[0]).concat(_allGV()))].sort((a, b) => a.localeCompare(b, "vi")) : _allGV(); };
// ----- ảnh chụp từng phần để chỉ gửi phần thay đổi -----
// 22/12: buổi thật "@..." đọc từ trang "Lịch - Buổi thật" (theo Sheet lịch), KHÔNG ghi ngược vào "Lịch - Buổi VIP"
function vipOwn() { const o = {}; for (const [k, l] of Object.entries(VIPS)) { const a = (l || []).filter(v => !/^@/.test(v && v.l || "")); if (a.length) o[k] = a; } return o; }
function snaps() {
  return {
    classes: JSON.stringify(CLASSES), vip: JSON.stringify(vipOwn()), subs: JSON.stringify(SUBS), changes: JSON.stringify(CHANGES),
    off: JSON.stringify([CLASS_OFF, MAKEUP]), fbDone: JSON.stringify(FEEDBACK.filter(f => f.done && f.id).map(f => f.id).sort()), win: JSON.stringify(CONG_WIN),
    leave: JSON.stringify(SES && SES.role === "gv" ? Object.entries(LEAVE).filter(([k, v]) => v.gv === SES.name).sort() : [])
  };
}
function status(t, cls) { let el = document.getElementById("lvst"); if (!el) { el = document.createElement("div"); el.id = "lvst"; document.body.appendChild(el); } el.className = cls || ""; el.textContent = t; el.style.display = t ? "" : "none"; }
function queueSave() { clearTimeout(saveTimer); saveTimer = setTimeout(doSave, 700); }
async function doSave() {
  if (!SES || saving) { if (saving) queueSave(); return; }
  const now = snaps(), r = SES.role;
  try {
    if (r === "admin") {
      const d = {}; let any = false;
      for (const k of ["classes", "vip", "subs", "changes", "off", "fbDone", "win"]) if (now[k] !== LAST[k]) { any = true; d[k] = k === "classes" ? CLASSES.concat(BADROWS) : k === "vip" ? vipOwn() : k === "subs" ? SUBS : k === "changes" ? CHANGES : k === "off" ? CLASS_OFF : k === "win" ? CONG_WIN : FEEDBACK.filter(f => f.done && f.id).map(f => f.id); }
      if (d.off) d.makeup = MAKEUP;
      if (!any) return;
      status("Đang lưu…", "busy"); saving = api("adminSave", { t: SES.t, d }); const res = await saving;
      if (!res.ok) throw new Error(res.err); LAST = now; status("Đã lưu vào Google Sheet ✓", "ok");
    } else if (r === "gv") {
      if (now.leave === LAST.leave) return;
      const list = Object.entries(LEAVE).filter(([k, v]) => v.gv === SES.name).map(([k, v]) => { const [code, date] = k.split("|"); return { code, date, reason: v.reason, at: v.at }; });
      status("Đang gửi…", "busy"); saving = api("gvLeave", { t: SES.t, list }); const res = await saving;
      if (!res.ok) throw new Error(res.err); LAST = now; status("Đã gửi cho điều tiết ✓", "ok");
    } else if (r === "tg") {
      const fresh = FEEDBACK.filter(f => !f.id && !f.sent);
      if (!fresh.length) return;
      status("Đang gửi…", "busy");
      for (const f of fresh) { f.sent = true; saving = api("tgFeedback", { t: SES.t, fb: { type: f.type, code: f.code, gv: f.gv, text: f.text, from: f.from } }); const res = await saving; if (!res.ok) { f.sent = false; throw new Error(res.err); } }
      status("Đã gửi cho điều tiết ✓", "ok");
    }
    setTimeout(() => status(""), 2500);
  } catch (e) {
    if (String(e.message) === "auth") return logout("Phiên đăng nhập đã hết hạn, Thầy/Cô đăng nhập lại giúp em.");
    status("Chưa lưu được: " + e.message + " · bấm để thử lại", "err"); document.getElementById("lvst").onclick = () => doSave();
  } finally { saving = null; }
}
// ----- bọc render: sau mỗi lần vẽ, nếu dữ liệu đổi thì tự lưu -----
const _render = render;
render = function () {
  _render();
  if (!SES || booting) return;
  if (SES.role === "admin") adminExtras(); else if (SES.role === "tg" && state.role === "admin") roView();
  const now = snaps();
  const changed = SES.role === "admin" ? ["classes", "vip", "subs", "changes", "off", "fbDone", "win"].some(k => now[k] !== LAST[k]) : SES.role === "gv" ? now.leave !== LAST.leave : FEEDBACK.some(f => !f.id && !f.sent);
  if (changed) queueSave();
};
demoBar = function () {};
go = function (r, n) { if (r === "login") return logout(); state.role = r; state.name = n; state.mineTab = state.mineTab || "lich"; render(); window.scrollTo(0, 0); };
function logout(msg) { if (MODE === "embed") { SES = null; localStorage.removeItem(SKEY); return embedMsg(msg || "Phiên đã hết hạn, Thầy/Cô tải lại trang giúp em."); }
  if (MODE === "site" && SES && SES.src === "sotay") { localStorage.removeItem(SKEY); location.href = "../"; return; }
  return logout0(msg); }
function logout0(msg) { SES = null; localStorage.removeItem(SKEY); CLASSES.splice(0); [SUBS, CHANGES, CLASS_OFF, MAKEUP, LEAVE].forEach(o => setObj(o, {})); FEEDBACK = []; rebuild(); state.role = "login"; state.mineTab = "lich"; renderLogin2(); if (msg) { const e = document.getElementById("lerr"); if (e) e.textContent = msg; } }
// ----- trợ giảng: xem lịch tổng, chỉ xem (Thầy yêu cầu 11/12) -----
function roView() {
  const hd = document.querySelector("header .brand p");
  if (hd) hd.textContent = "Trợ giảng · " + SES.name + " · Lịch toàn hệ thống (chỉ xem)";
  document.querySelectorAll('[data-v="pay"],[data-v="fb"],header .add').forEach(e => e.remove());
  document.querySelectorAll(".stats>div").forEach(e => { if (/xin nghỉ/.test(e.textContent)) e.remove(); });
  document.querySelectorAll(".card[data-k],td.ss[data-k]").forEach(e => { e.onclick = null; e.style.cursor = "default"; e.removeAttribute("title"); });
}
// ----- điều tiết: thêm lớp thật, gợi ý tên, cảnh báo dòng lỗi -----
function adminExtras() {
  document.querySelectorAll("td.offc[data-off]").forEach(e => e.onclick = () => openOff(e.dataset.off));
  const lp = leavePanel(); if (lp && !document.querySelector(".lvpanel")) { const fl = document.querySelector(".stats") || document.querySelector(".filters"); if (fl) { fl.insertAdjacentHTML(fl.classList.contains("stats") ? "beforebegin" : "afterend", lp); document.querySelectorAll(".lvgo").forEach(b => b.onclick = () => openSub(b.dataset.k)); } }
  const hd = document.querySelector("header .brand p"); if (hd && SES) hd.innerHTML = `Điều tiết · ${esc(SES.name)} · ${state.region ? REGIONS.find(r => r[0] === state.region)[1] : "Tất cả khu vực"}`;
  if (BAD.length && !document.getElementById("badw")) document.querySelector("header").insertAdjacentHTML("afterend", `<div id="badw" class="note" style="margin:10px 24px;background:#fdecea;color:#9c1c13;padding:10px 14px;border-radius:8px">Có ${BAD.length} dòng lớp trong Sheet sai định dạng nên chưa hiện lên lịch: <b>${BAD.map(esc).join(", ")}</b>. Kiểm tra cột Khoá, Lịch, Ngày KG (dd/mm/yyyy), Giờ (vd 18:00 - 20:00) ở trang "Lop".</div>`);
}
function fillLists() {
  const gv = allGV(), tg = [...new Set(CLASSES.map(c => c[7]))].sort();
  let dl = document.getElementById("gvl"); if (!dl) { dl = document.createElement("datalist"); dl.id = "gvl"; document.body.appendChild(dl); }
  dl.innerHTML = gv.map(n => `<option value="${esc(n)}">`).join("");
  let dt = document.getElementById("tgl"); if (!dt) { dt = document.createElement("datalist"); dt.id = "tgl"; document.body.appendChild(dt); }
  dt.innerHTML = tg.map(n => `<option value="${esc(n)}">`).join("");
}
(function () {
  // 11/12 (Thầy mô tả): Thêm lớp = Thông tin lớp, Khu vực + Cơ sở, Ca dạy (theo khu vực), Thời gian, Giáo viên. Lịch tự dàn đều theo Lộ trình Sổ tay.
  const f = document.getElementById("frm");
  const SITES = { HCM: ["Quận 3", "Quận 7", "Quận 10", "Bình Thạnh", "Gò Vấp"], HN: ["Cầu Giấy", "Mỏ - Địa chất", "Láng", "Từ Liêm", "Thái Hà", "Bách Kinh Xây", "Hà Đông"], ONL: ["Online"], VIP: ["Lớp VIP"], DN: ["Lớp doanh nghiệp"] };
  const CAS = { HCM: [["246", "18:00 - 20:00"], ["246", "20:00 - 22:00"], ["357", "18:30 - 20:30"], ["357", "18:00 - 20:00"], ["246", "18:30 - 20:30"], ["246", "9:00 - 11:00"]],
    HN: [["246", "18:00 - 20:00"], ["246", "20:00 - 22:00"], ["35CN", "19:00 - 21:00"]],
    ONL: [["246", "19:00 - 21:00"], ["246", "20:00 - 22:00"], ["35CN", "19:00 - 21:00"], ["246", "9:00 - 11:00"]] };
  CAS.VIP = CAS.DN = CAS.ONL;
  const PATL = { "246": "Thứ 2, 4, 6", "357": "Thứ 3, 5, 7", "35CN": "Thứ 3, 5, CN" };
  const COURSES = [["N.HSK1-3", "NEW HSK 1 – 3 (HSK 3.0)"], ["N.HSK4", "NEW HSK 4 (HSK 3.0)"], ["HSK4 (cũ)", "HSK 4 (HSK 2.0)"], ["HSK5", "HSK 5 (HSK 2.0)"], ["HSK6", "HSK 6 (HSK 2.0)"]];
  const kg0 = (() => { const d = new Date(TODAY); d.setDate(d.getDate() + ((8 - d.getDay()) % 7 || 7)); return key(d); })();
  f.innerHTML = `<h2>Thêm lớp mới</h2>
  <div class="fsec">1. Thông tin lớp</div>
  <label>Mã lớp<input name="code" placeholder="Nhập mã lớp" autocomplete="off"></label>
  <label>Khoá học<select name="course">${COURSES.filter(([k]) => (LT[k] || []).length).map(([k, l]) => `<option value="${k}">${l}</option>`).join("")}</select></label>
  <label>Số buổi (theo lộ trình)<input id="nb" disabled></label>
  <div class="fsec">2. Khu vực và cơ sở</div>
  <label>Khu vực<select name="reg">${REGIONS.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>
  <label>Cơ sở<select name="site"></select></label>
  <div class="fsec">3. Ca dạy</div>
  <label class="wide">Ca dạy<select name="ca"></select></label>
  <input type="hidden" name="pat" value="246"><div class="cx wide dws"><span>Ngày học trong tuần (chọn bao nhiêu ngày cũng được)</span>${["2","3","4","5","6","7","CN"].map(d => `<label class="dw"><input type="checkbox" value="${d}">${d === "CN" ? "CN" : "T" + d}</label>`).join("")}</div>
  <input type="hidden" name="time"><label class="cx">Giờ bắt đầu<select name="t1">${Array.from({length: 33}, (_, i) => 6 * 60 + i * 30).map(m => `<option value="${m}">${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")}</option>`).join("")}</select></label><label class="cx">Giờ kết thúc (mỗi buổi 120 phút)<input id="t2" disabled></label>
  <div class="fsec">4. Thời gian</div>
  <label>Ngày khai giảng<input type="date" name="kg" value="${kg0}"></label>
  <label>Ngày kết thúc (tự tính)<input id="kt" disabled></label>
  <div class="fsec">5. Giáo viên</div>
  <label>Giáo viên<select name="gv"></select></label>
  <label>Trợ giảng (không bắt buộc)<select name="tg"></select></label>
  <div id="fmsg" class="noc wide" style="margin:6px 0"></div>
  <div class="btns"><button type="button" id="close">Huỷ</button><button class="save">Lưu lớp</button></div>`;
  const st = document.createElement("style");
  st.textContent = "#frm .fsec{grid-column:1/-1;font-weight:700;color:#0f3a22;border-top:1px solid #e3ece6;padding-top:8px;margin-top:2px;font-size:13px;text-transform:uppercase;letter-spacing:.03em}#frm .fsec:first-of-type{border-top:0}#frm .wide{grid-column:1/-1}#frm input:disabled{background:#f2f7f3;color:#0f3a22;font-weight:600}#frm .cx[hidden]{display:none!important}#frm .dws{display:flex;flex-wrap:wrap;gap:6px;align-items:center}#frm .dws span{width:100%;font-size:13px;color:#4c5d53}#frm label.dw{display:inline-flex!important;align-items:center;gap:5px;border:1px solid #cfe0d4;border-radius:999px;padding:5px 11px;cursor:pointer;color:#0f3a22}#frm label.dw input{width:auto;margin:0;accent-color:#0f3a22}#frm label.dw:has(input:checked){background:#0f3a22;color:#fff}#modal{padding:12px;overflow:auto}#modal.show{align-items:center}#modal .box{width:min(1080px,96vw);max-height:calc(100vh - 24px);grid-template-columns:minmax(0,1.55fr) minmax(0,1fr)}#modal .box form{overflow:auto;max-height:calc(100vh - 24px);padding:14px 18px 12px;gap:5px 12px;grid-template-columns:repeat(4,minmax(0,1fr));align-content:start}#frm>label{grid-column:span 2;gap:2px}#frm>label:has([name=code]),#frm>label:has(#nb){grid-column:span 1}#frm>label.wide{grid-column:1/-1}#frm>label.cx{grid-column:span 2}#frm h2{font-size:17px;margin:0}#frm .fsec{padding-top:6px;margin-top:2px;font-size:12px}#frm input,#frm select{padding:6px 8px;min-height:32px}#frm .btns{grid-column:1/-1;margin-top:4px}#frm #fmsg{grid-column:1/-1;margin:2px 0!important}#modal #pv{overflow:auto;max-height:calc(100vh - 24px);padding:16px}#modal #pv ol{line-height:1.55}@media(max-width:760px){#modal .box{grid-template-columns:1fr}#modal .box form{grid-template-columns:1fr 1fr;max-height:none}#modal .box{overflow:auto}#frm>label:has([name=code]),#frm>label:has(#nb){grid-column:span 2}#modal #pv{max-height:none}}";
  document.head.appendChild(st);
  const msg = f.querySelector("#fmsg"), sv = f.querySelector(".save");
  const tnorm = t => { const m = String(t).match(/(\d{1,2})[:h](\d{2})?\s*-\s*(\d{1,2})[:h](\d{2})?/); return m ? `${+m[1]}:${m[2] || "00"} - ${+m[3]}:${m[4] || "00"}` : ""; };
  const fillReg = () => { const r = f.reg.value; f.site.innerHTML = SITES[r].map(x => `<option>${x}</option>`).join("");
    f.ca.innerHTML = CAS[r].map(([p, t], i) => `<option value="${i}">${PATL[p]} · ${t}</option>`).join("") + `<option value="x">Ca khác (tự nhập lịch và giờ)</option>`; setCa(); };
  const setCa = () => { const r = f.reg.value, v = f.ca.value, cx = v === "x"; f.querySelectorAll(".cx").forEach(e => e.hidden = !cx);
    if (!cx) { const [p, t] = CAS[r][+v]; f.pat.value = p; f.time.value = t; } else { readDw(); readT(); } };
  const readDw = () => { f.pat.value = [...f.querySelectorAll(".dw input:checked")].map(i => i.value).join(""); };
  const patLabel = p => PATL[p] || (p ? "Thứ " + p.replace("CN", "").split("").join(", ") + (p.includes("CN") ? (p.length > 2 ? ", CN" : "CN") : "") : "");
  const fillPeople = () => { const g = f.gv.value, t = f.tg.value; f.gv.innerHTML = `<option value="">– Chọn giáo viên –</option>` + allGV().map(n => `<option>${esc(n)}</option>`).join(""); f.gv.value = g;
    f.tg.innerHTML = `<option value="">(Không có trợ giảng)</option>` + [...new Set(CLASSES.map(c => c[7]).filter(Boolean).concat(TGN))].sort().map(n => `<option>${esc(n)}</option>`).join(""); f.tg.value = t; };
  const readT = () => { const a = +f.t1.value, b = a + 120, hm = m => Math.floor(m / 60) + ":" + String(m % 60).padStart(2, "0"); f.querySelector("#t2").value = hm(b); f.time.value = hm(a) + " - " + hm(b); };
  const nextCode = () => { const same = CLASSES.filter(c => c[1] === f.site.value && LT[c[2]] === LT[f.course.value]).map(c => c[0]); let best = null, n = 0; same.forEach(c => { const m = c.match(/^(.*\/)(\d+)$/); if (m && +m[2] >= n) { n = +m[2]; best = m[1]; } }); return best ? best + (n + 1) : ""; };
  const hint = () => {};
  const sessFor = () => { const t = tnorm(f.time.value), kg = f.kg.value; if (!t || !kg || !f.pat.value) return []; return buildSessions([f.code.value || "__new__", f.site.value, f.course.value, f.pat.value, kg.split("-").reverse().join("/"), t, f.gv.value.trim(), f.tg.value.trim(), nbCustom()]).filter(x => !x.off); };
  const nbCustom = () => { const v = +f.querySelector("#nb").value; return f.ca.value === "x" && v > 0 && v !== (LT[f.course.value] || []).length ? String(v) : ""; };
  const clashes = () => { const gv = f.gv.value.trim(); if (!gv) return []; const out = []; for (const x of sessFor()) { const b = busy(gv, key(x.date), x.time, f.code.value || "__new__"); if (b) out.push([x, b]); } return out; };
  previewForm = function () { const pv = document.getElementById("pv"); if (!pv) return; const nbEl = f.querySelector("#nb"), nbx = f.ca.value === "x"; nbEl.disabled = !nbx; nbEl.type = nbx ? "number" : "text"; nbEl.min = 1; nbEl.max = 200; if (!nbx || !(+nbEl.value > 0)) nbEl.value = nbx ? (LT[f.course.value] || []).length : (LT[f.course.value] || []).length + " buổi"; nbEl.closest("label").firstChild.nodeValue = nbx ? "Số buổi (theo học viên)" : "Số buổi (theo lộ trình)";
    const t = tnorm(f.time.value); if (!t) { pv.innerHTML = '<p class="noc">Giờ học chưa đúng dạng, vd: 18:00 - 20:00.</p>'; f.querySelector("#kt").value = ""; return; }
    const ss = sessFor(); if (!ss.length) { pv.innerHTML = ""; return; } const L = ss[ss.length - 1].date; f.querySelector("#kt").value = fmt(L) + "/" + L.getFullYear();
    const byM = {}; ss.forEach(x => { const k = (x.date.getMonth() + 1) + "/" + x.date.getFullYear(); byM[k] = (byM[k] || 0) + 1; });
    let h = `<p>Web tự dàn <b>${ss.length} buổi</b> ${patLabel(f.pat.value)}, ${t}, từ <b>${fmt(ss[0].date)}/${ss[0].date.getFullYear()}</b> đến <b>${fmt(L)}/${L.getFullYear()}</b>.</p><p class="muted" style="font-size:13px">Số buổi theo tháng: ${Object.entries(byM).map(([m, n]) => `T${m}: ${n}`).join(" · ")}</p><ol>` + ss.slice(0, 6).map(x => `<li>${DN[(x.date.getDay() + 6) % 7]} ${fmt(x.date)} · Buổi ${x.n}: ${esc(x.lesson)}</li>`).join("") + `<li class="more">… và ${ss.length - 6} buổi tiếp theo</li></ol>`;
    const cl = clashes(); if (cl.length) h += `<p class="noc">⚠ ${esc(f.gv.value)} bị trùng giờ ${cl.length} buổi, vd: ${cl.slice(0, 3).map(([x, b]) => `${fmt(x.date)} (lớp ${esc(b.code)} ${b.time})`).join(", ")}.</p>`;
    else if (f.gv.value.trim()) h += `<p class="okc">✓ ${esc(f.gv.value)} rảnh tất cả các buổi của lớp này.</p>`;
    pv.innerHTML = h; };
  f.reg.onchange = () => { fillReg(); hint(); previewForm(); };
  f.ca.onchange = () => { setCa(); previewForm(); };
  f.t1.value = String(18 * 60); f.t1.onchange = () => { readT(); previewForm(); };
  f.querySelectorAll(".dw input").forEach(i => i.onchange = () => { readDw(); previewForm(); });
  f.site.onchange = f.course.onchange = () => { hint(); previewForm(); };
  f.oninput = previewForm; f.onchange = previewForm;
  fillReg(); hint();
  f.querySelector("#close").onclick = () => document.getElementById("modal").classList.remove("show");
  let warned = "";
  sv.onclick = () => {
    const code = f.code.value.trim(), kg = f.kg.value, gv = f.gv.value.trim(), tg = f.tg.value.trim(), t = tnorm(f.time.value);
    if (!code || !kg || !gv) { msg.textContent = "Điền đủ mã lớp, ngày khai giảng và giáo viên."; return; }
    if (!t) { msg.textContent = "Giờ học chưa đúng dạng, vd: 18:00 - 20:00."; return; }
    if (!f.pat.value) { msg.textContent = "Chọn ít nhất một ngày học trong tuần."; return; }
    if (CLASSES.some(c => c[0].toLowerCase() === code.toLowerCase())) { msg.textContent = "Mã lớp này đã có trong lịch."; return; }
    const cl = clashes(), sig = code + gv + kg + t + f.pat.value;
    if (cl.length && warned !== sig) { warned = sig; msg.textContent = `GV ${gv} bị trùng giờ ${cl.length} buổi (xem bên phải). Bấm "Lưu lớp" lần nữa nếu vẫn muốn lưu.`; return; }
    CLASSES.push([code, f.site.value, f.course.value, f.pat.value, kg.split("-").reverse().join("/"), t, gv, tg, nbCustom()]);
    rebuild(); msg.textContent = ""; warned = ""; f.code.value = ""; f.gv.value = ""; f.tg.value = ""; document.getElementById("modal").classList.remove("show");
    state.view = "list"; fillLists(); render();
  };
  document.querySelector("#modal").addEventListener("click", e => { if (e.target.id === "modal") e.currentTarget.classList.remove("show"); });
  document.addEventListener("click", e => { if (e.target.closest && e.target.closest("header .add")) { document.getElementById("modal").classList.add("show"); fillPeople(); previewForm(); } });  // 11/12: mở được cả khi đang ở tab Chấm công / Phản hồi TG
})();
// ----- đăng nhập 3 vai trò qua Apps Script -----
renderLogin2 = function () {
  if (MODE === "site") state.lr = "tg";   // 22/12 (Thầy): trang lịch mở riêng CHỈ cho trợ giảng; GV và điều tiết đăng nhập ở trang Sổ tay
  state.lr = state.lr || "gv"; const r = state.lr, onlyTg = MODE === "site";
  document.getElementById("app").innerHTML = `<div class="login"><div class="lbox"><img class="lfull" src="img/logo-full.webp" alt="CTI HSK Việt Nam"><h2>Lịch giảng dạy</h2><p>${onlyTg ? "Dành cho Trợ giảng" : r === "admin" ? "Đăng nhập tài khoản điều tiết" : "Đăng nhập để xem lịch của Thầy/Cô"}</p>
 ${onlyTg ? "" : `<div class="role"><button data-lr="gv" class="${r === "gv" ? "on" : ""}">Giáo viên</button><button data-lr="tg" class="${r === "tg" ? "on" : ""}">Trợ giảng</button><button data-lr="admin" class="${r === "admin" ? "on" : ""}">Điều tiết</button></div>`}
 ${r === "admin" ? `<label>Tài khoản<input id="l1" autocomplete="username" placeholder="Tài khoản điều tiết"></label><label>Mật khẩu<input id="l2" type="password" autocomplete="current-password" placeholder="Mật khẩu"></label>`
   : r === "gv" && MODE === "site" ? `<a class="go stgo" href="../#lich-giang-day">Mở Sổ tay giáo viên</a>`
   : r === "gv" ? `<label>Họ và tên<input id="l1" autocomplete="name" placeholder="Họ tên như trong Sổ tay giáo viên"></label><label>Email<input id="l2" type="email" autocomplete="email" placeholder="Email đã đăng nhập Sổ tay"></label>`
   : `<label>Namecode<input id="l1" autocomplete="username" autocapitalize="none" spellcheck="false" placeholder="Nhập đúng namecode của mình"></label><label>Mật khẩu<input id="l2" type="password" autocomplete="current-password" placeholder="Mật khẩu riêng của bạn"></label>`}
 <button class="go">${r === "admin" ? "Vào lịch tổng" : r === "tg" ? "Xem lịch giảng dạy" : "Xem lịch của tôi"}</button><small id="lerr" class="noc"></small>
 ${r === "gv" ? `<small>Họ tên và email được đối chiếu với Danh sách GV của Sổ tay giáo viên. Thầy/Cô chỉ thấy lịch và công của chính mình.</small>` : ""}
 <small class="muted">Phòng Đào tạo · CTI HSK Việt Nam</small></div></div>`;
  document.querySelectorAll("[data-lr]").forEach(b => b.onclick = () => { state.lr = b.dataset.lr; renderLogin2(); });
  if (r === "gv" && MODE === "site") return;
  const go1 = document.querySelector(".go"), err = document.getElementById("lerr");
  document.querySelectorAll(".lbox input").forEach(i => i.onkeydown = e => { if (e.key === "Enter") go1.click(); });
  go1.onclick = async () => {
    const v1 = document.getElementById("l1").value.trim(), e2 = document.getElementById("l2"), v2 = e2 ? e2.value : "";
    if (!v1 || (e2 && !v2.trim())) { err.textContent = r === "admin" ? "Nhập tài khoản và mật khẩu." : r === "tg" ? "Nhập Namecode và mật khẩu." : "Nhập đủ họ tên và email."; return; }
    if (r === "gv" && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v2.trim())) { err.textContent = "Email chưa đúng, Thầy/Cô kiểm tra lại giúp em."; return; }
    go1.disabled = true; go1.textContent = "Đang kiểm tra…"; err.textContent = "";
    try {
      const res = r === "admin" ? await api("adminLogin", { u: v1, p: v2 }) : r === "gv" ? await api("gvLogin", { n: v1, m: v2.trim() }) : await api("tgLogin", { n: v1, p: v2 });
      if (r === "tg" && res.need === "change") return tgChangePass(v1, v2);   // 22/12: lần đầu đăng nhập phải đổi mật khẩu
      if (!res.ok) throw new Error(res.err);
      SES = { t: res.t, role: res.role, name: res.name, info: res.info || null }; localStorage.setItem(SKEY, JSON.stringify(SES));
      await loadMe();
    } catch (e) { err.textContent = e.message; go1.disabled = false; go1.textContent = r === "admin" ? "Vào lịch tổng" : r === "tg" ? "Xem lịch giảng dạy" : "Xem lịch của tôi"; }
  };
};
// 22/12 (Thầy): trợ giảng đăng nhập bằng Namecode + mật khẩu riêng; lần đầu phải đổi mật khẩu
function tgChangePass(n, old) {
  const box = document.querySelector(".lbox");
  box.innerHTML = `<img class="lfull" src="img/logo-full.webp" alt="CTI HSK Việt Nam"><h2>Đặt mật khẩu mới</h2><p>Đây là lần đầu bạn đăng nhập (hoặc mật khẩu vừa được đặt lại về mật khẩu chung). Bạn đặt mật khẩu riêng, chỉ mình bạn biết.</p>
 <label>Mật khẩu mới<input id="n1" type="password" autocomplete="new-password" placeholder="Ít nhất 8 ký tự, có cả chữ và số"></label>
 <label>Nhập lại mật khẩu mới<input id="n2" type="password" autocomplete="new-password"></label>
 <button class="go">Lưu mật khẩu và vào lịch</button><small id="lerr" class="noc"></small><small class="muted">Phòng Đào tạo · CTI HSK Việt Nam</small>`;
  const go = box.querySelector(".go"), err = document.getElementById("lerr");
  box.querySelectorAll("input").forEach(i => i.onkeydown = e => { if (e.key === "Enter") go.click(); });
  go.onclick = async () => {
    const a = document.getElementById("n1").value, b = document.getElementById("n2").value;
    if (a.length < 8 || !/[A-Za-z]/.test(a) || !/[0-9]/.test(a)) { err.textContent = "Mật khẩu cần ít nhất 8 ký tự, có cả chữ và số."; return; }
    if (a !== b) { err.textContent = "Hai lần nhập chưa giống nhau."; return; }
    if (a === old) { err.textContent = "Mật khẩu mới phải khác mật khẩu khởi tạo chung."; return; }
    go.disabled = true; go.textContent = "Đang lưu…"; err.textContent = "";
    try {
      const res = await api("tgSetPass", { n, p: old, np: a });
      if (!res.ok) throw new Error(res.err);
      SES = { t: res.t, role: res.role, name: res.name, info: null }; localStorage.setItem(SKEY, JSON.stringify(SES));
      await loadMe();
    } catch (e) { err.textContent = e.message; go.disabled = false; go.textContent = "Lưu mật khẩu và vào lịch"; }
  };
}
function embedMsg(t) { document.getElementById("app").innerHTML = `<div class="login"><div class="lbox"><img class="lfull" src="img/logo-full.webp" alt="CTI HSK"><h2>Lịch giảng dạy</h2><p>${t}</p></div></div>`; }
async function bootEmbed() {
  if (new URLSearchParams(location.search).has("admin")) {
    if (SES && SES.role === "admin" && SES.src === "sotay") { try { return await loadMe(); } catch (e) { return embedMsg("Chưa tải được lịch tổng: " + esc(e.message)); } }
    return embedMsg("Phiên xem lịch tổng đã hết hạn. Thầy/Cô bấm Đăng xuất rồi đăng nhập lại bằng tài khoản quản lý.");
  }
  const w = sotayWho();
  if (!w) { SES = null; return embedMsg("Thầy/Cô đăng nhập Sổ tay giáo viên (có họ tên và email) để xem lịch giảng dạy của mình."); }
  const k = wkey(w);
  if (SES && SES.role === "gv" && SES.k === k) { try { return await loadMe(); } catch (e) {} }
  SES = null;
  try {
    const res = await api("gvLogin", { n: w.n, m: w.m });
    if (!res.ok) return embedMsg(esc(res.err || "Chưa tìm thấy Thầy/Cô trong danh sách giáo viên."));
    SES = { t: res.t, role: "gv", name: res.name, info: res.info || null, k }; localStorage.setItem(SKEY, JSON.stringify(SES));
    await loadMe();
  } catch (e) { embedMsg("Chưa tải được lịch: " + esc(e.message) + ". Thầy/Cô tải lại trang giúp em."); }
}
async function loadMe() {
  booting = true;
  const res = await api("me", { t: SES.t });
  if (!res.ok) { if (res.err === "auth" && MODE === "embed") { const adm = SES && SES.role === "admin"; SES = null; localStorage.removeItem(SKEY); if (adm) return embedMsg("Phiên xem lịch tổng đã hết hạn. Thầy/Cô bấm Đăng xuất rồi đăng nhập lại bằng tài khoản quản lý."); return bootEmbed(); } if (res.err === "auth") return logout("Phiên đăng nhập đã hết hạn, Thầy/Cô đăng nhập lại giúp em."); throw new Error(res.err); }
  applyData(res.data); fillLists();
  state.gvInfo = SES.role === "gv" ? { code: "", site: (SES.info && SES.info.site) || "" } : null;
  state.role = SES.role === "tg" ? "admin" : SES.role; state.name = SES.name; if (SES.role === "tg") state.view = "week"; state.mineTab = (MODE === "embed" && new URLSearchParams(location.search).get("tab")) || "lich";
  booting = false; render();
}
window.lgdTab = t => { if (state.role === "gv") { state.mineTab = t || "lich"; render(); window.scrollTo(0, 0); } };
// ===== 21/12: LỚP VIP – lộ trình riêng, điều tiết nhập từng buổi (ngày, giờ, nội dung, GV) =====
// Dữ liệu: trang Sheet "Lịch - Buổi VIP" (Mã lớp | Ngày yyyy-mm-dd | Giờ | Nội dung | GV, trống = GV chính). Dòng lớp ở "Lịch - Lớp" có Lịch = VIP.
var VIPS = {};
function normVip(v) { const o = {}; Object.entries(v || {}).forEach(([c, a]) => { o[c] = (a || []).filter(x => x && x.d).map(x => ({ d: String(x.d), t: String(x.t || ""), l: String(x.l || ""), g: String(x.g || "") })).sort((x, y) => (x.d + x.t).localeCompare(y.d + y.t)); }); return o; }
const vipMin = t => { const m = String(t).match(/(\d{1,2}):(\d{2})\s*-\s*(\d{1,2}):(\d{2})/); return m ? (+m[3] * 60 + +m[4]) - (+m[1] * 60 + +m[2]) : 0; };
const _bsVip = buildSessions;
buildSessions = function (c) {
  if (c[3] !== "VIP") return _bsVip(c);
  const [code, site, course, pat, kg, time, gv, tg] = c, list = VIPS[code] || [];
  return list.map((v, i) => { const [y, m, d] = v.d.split("-").map(Number); return applyEx({ date: new Date(y, m - 1, d), n: i + 1, lesson: v.l || "Buổi VIP", code, site, time: v.t || time, gv: v.g || gv, tg, course, total: list.length, vip: true }); });
};
rebuild();
// công: lớp VIP ghi thêm số giờ để đối chiếu
const _congVip = cong;
cong = function (gv, y, m) { const r = _congVip(gv, y, m), h = {};
  r.detail.forEach(({ s, t }) => { if (s.vip && t !== "away") h[s.code] = (h[s.code] || 0) + vipMin(s.time); });
  Object.keys(h).forEach(k => { const b = r.byClass[k]; if (!b) return; delete r.byClass[k]; r.byClass[k + " (" + (Math.round(h[k] / 6) / 10) + " giờ)"] = b; });
  return r; };
(function () {
  const st = document.createElement("style");
  st.textContent = ".pill.lvip{background:#fff3d6;color:#8a5a00;border:1px solid #f0c96a}.pill.vipt{background:#b8860b!important;font-size:11px}td.c1[data-vip]{cursor:pointer}td.c1[data-vip] b{border-bottom:1px dashed #b8860b}small.vtm{color:#8a5a00;font-weight:600}"
  + "#vipm{position:fixed;inset:0;background:rgba(10,30,18,.45);display:none;align-items:center;justify-content:center;z-index:60;padding:12px}#vipm.show{display:flex}#vipm .vb{background:#fff;border-radius:14px;width:min(980px,97vw);max-height:calc(100vh - 24px);overflow:auto;padding:16px 20px;color:#0f3a22;box-shadow:0 10px 40px rgba(0,0,0,.25)}"
  + "#vipm h2{margin:0 0 2px;font-size:18px}#vipm .sub{color:#4c5d53;font-size:13px;margin-bottom:10px}#vipm .vsec{font-weight:700;font-size:12px;text-transform:uppercase;letter-spacing:.03em;margin:12px 0 6px;border-top:1px solid #e3ece6;padding-top:8px}"
  + "#vipm .row{display:flex;flex-wrap:wrap;gap:8px;align-items:center}#vipm input,#vipm select{padding:5px 8px;border:1px solid #cfd6e4;border-radius:6px;font:inherit;font-size:13px;color:#0f3a22;min-height:30px}#vipm label.dw{display:inline-flex;align-items:center;gap:4px;border:1px solid #cfe0d4;border-radius:999px;padding:4px 10px;cursor:pointer;font-size:13px}#vipm label.dw input{min-height:0;width:auto;margin:0;padding:0;accent-color:#0f3a22}#vipm label.dw{flex-direction:row!important;width:auto!important;margin:0}#vipm .row>span{font-size:13px;color:#4c5d53}#vipm label.dw:has(input:checked){background:#0f3a22;color:#fff}"
  + "#vipm button{border:0;border-radius:7px;padding:6px 13px;font:inherit;font-size:13px;cursor:pointer;background:#e6efe9;color:#0f3a22}#vipm button.dk{background:#0f3a22;color:#fff;font-weight:600}#vipm table{width:100%;border-collapse:collapse;font-size:13px}#vipm th{background:#eef4f0;text-align:left;padding:6px;font-size:12px}#vipm td{border-top:1px solid #edf1ee;padding:4px 6px}#vipm td input.vl{width:100%}#vipm td .x{background:transparent;color:#9c1c13;padding:2px 8px}#vipm .warn{color:#b3261e;font-size:12px}#vipm .foot{display:flex;justify-content:space-between;align-items:center;margin-top:12px;gap:10px;flex-wrap:wrap}#vipm .tot b{font-size:15px}#vipm .msg{color:#b3261e;font-size:13px}";
  document.head.appendChild(st);
  const box = document.createElement("div"); box.id = "vipm"; document.body.appendChild(box);
  const DUR = [60, 90, 120, 150, 180], TIMES = Array.from({ length: 31 }, (_, i) => 7 * 60 + i * 30);
  const hm = m => Math.floor(m / 60) + ":" + String(m % 60).padStart(2, "0");
  const tOpts = (sel) => TIMES.map(m => `<option value="${m}" ${m === sel ? "selected" : ""}>${hm(m)}</option>`).join("");
  const dOpts = (sel) => DUR.map(m => `<option value="${m}" ${m === sel ? "selected" : ""}>${m % 60 ? (m / 60).toString().replace(".", ",") : m / 60} giờ</option>`).join("");
  const DW = [["1", "T2"], ["2", "T3"], ["3", "T4"], ["4", "T5"], ["5", "T6"], ["6", "T7"], ["0", "CN"]];
  let cur = null;   // {row:[...8 cột], list:[...], isNew}
  const dfmt2 = k => { const [y, m, d] = k.split("-"); return `${DN[(new Date(+y, m - 1, +d).getDay() + 6) % 7]} ${d}/${m}/${y}`; };
  function draw(msg) {
    const r = cur.row, L = cur.list, mins = L.reduce((t, v) => t + vipMin(v.t), 0), gvs = allGV();
    const tomorrow = (() => { const d = new Date(TODAY); d.setDate(d.getDate() + 1); return key(d); })();
    box.innerHTML = `<div class="vb"><h2>Buổi học lớp VIP · ${esc(r[0])}</h2><div class="sub">${esc(r[1])} · GV chính: <b>${esc(r[6])}</b>${r[7] ? " · TG: " + esc(r[7]) : ""} · Lộ trình riêng theo yêu cầu học viên</div>
     <div class="vsec">Thêm nhanh nhiều buổi (lịch lặp lại)</div>
     <div class="row">${DW.map(([v, l]) => `<label class="dw"><input type="checkbox" class="rw" value="${v}">${l}</label>`).join("")}
      <span>Giờ</span><select id="rt1">${tOpts(19 * 60)}</select><select id="rdu">${dOpts(90)}</select>
      <span>Từ ngày</span><input type="date" id="rfr" value="${L.length ? L[L.length - 1].d : tomorrow}"><span>Số buổi</span><input type="number" id="rn" min="1" max="100" value="8" style="width:64px">
      <button id="radd" class="dk">Thêm các buổi</button></div>
     <div class="vsec">Thêm 1 buổi</div>
     <div class="row"><input type="date" id="o1" value="${tomorrow}"><select id="ot1">${tOpts(19 * 60)}</select><select id="odu">${dOpts(90)}</select><input id="ol" placeholder="Nội dung buổi học (vd HSK4 – Bài 3, luyện phỏng vấn)" style="flex:1;min-width:220px"><button id="oadd" class="dk">Thêm</button></div>
     <div class="vsec">Danh sách buổi (${L.length})</div>
     ${L.length ? `<table><thead><tr><th>Buổi</th><th>Ngày</th><th>Giờ</th><th style="width:40%">Nội dung</th><th>Giáo viên</th><th></th></tr></thead><tbody>${L.map((v, i) => { const g = v.g || r[6], b = busy(g, v.d, v.t, r[0]);
        const vo = CLASS_OFF[r[0] + "|" + v.d]; return `<tr${vo ? ' class="voff" title="Buổi nghỉ: ' + esc(vo) + '"' : ""}><td>${vo ? "NGHỈ" : (+r[8] || 0) + i + 1 - L.slice(0, i).filter(x => CLASS_OFF[r[0] + "|" + x.d]).length}</td><td>${dfmt2(v.d)}</td><td>${esc(v.t)}</td><td><input class="vl" data-i="${i}" value="${esc(v.l)}" placeholder="Nội dung buổi ${i + 1}"></td><td><select class="vg" data-i="${i}"><option value="">GV chính (${esc(r[6])})</option>${gvs.filter(n => n !== r[6]).map(n => `<option ${n === v.g ? "selected" : ""}>${esc(n)}</option>`).join("")}</select>${b ? `<div class="warn">⚠ Trùng giờ lớp ${esc(b.code)} (${esc(b.time)})</div>` : ""}</td><td><button class="x" data-i="${i}" title="Xoá buổi">✕</button></td></tr>`; }).join("")}</tbody></table>` : `<p class="sub">Chưa có buổi nào. Thêm buổi ở trên.</p>`}
     <div class="foot"><div class="tot">Tổng: <b>${L.length} buổi</b> · ${Math.round(mins / 6) / 10} giờ${L.length ? ` · từ ${dfmt2(L[0].d)} đến ${dfmt2(L[L.length - 1].d)}` : ""}</div><div class="msg">${msg || ""}</div>
     <div><button id="vcl">Huỷ</button> <button id="vsv" class="dk">${cur.isNew ? "Lưu lớp VIP" : "Lưu thay đổi"}</button></div></div></div>`;
    const g = id => box.querySelector("#" + id);
    const sortL = () => L.sort((x, y) => (x.d + x.t).localeCompare(y.d + y.t));
    const tt = (a, du) => hm(a) + " - " + hm(a + du);
    g("radd").onclick = () => { const ds = [...box.querySelectorAll(".rw:checked")].map(i => +i.value), n = +g("rn").value || 0, fr = g("rfr").value;
      if (!ds.length || !n || !fr) return draw("Chọn ngày trong tuần, ngày bắt đầu và số buổi."); const t = tt(+g("rt1").value, +g("rdu").value);
      const [y, m, d] = fr.split("-").map(Number); const x = new Date(y, m - 1, d); let k = 0, guard = 0; const have = new Set(L.map(v => v.d + "|" + v.t));
      while (k < n && guard++ < 800) { if (ds.includes(x.getDay())) { const kk = key(x); if (!have.has(kk + "|" + t)) { L.push({ d: kk, t, l: "", g: "" }); k++; } } x.setDate(x.getDate() + 1); }
      sortL(); draw(); };
    g("oadd").onclick = () => { const d = g("o1").value; if (!d) return draw("Chọn ngày học."); L.push({ d, t: tt(+g("ot1").value, +g("odu").value), l: g("ol").value.trim(), g: "" }); sortL(); draw(); };
    box.querySelectorAll(".vl").forEach(e => e.oninput = () => { L[+e.dataset.i].l = e.value; });
    box.querySelectorAll(".vg").forEach(e => e.onchange = () => { L[+e.dataset.i].g = e.value; draw(); });
    box.querySelectorAll(".x").forEach(e => e.onclick = () => { L.splice(+e.dataset.i, 1); draw(); });
    g("vcl").onclick = () => { box.classList.remove("show"); cur = null; };
    g("vsv").onclick = () => {
      if (!L.length) return draw("Lớp VIP cần ít nhất 1 buổi.");
      const [y, m, d] = L[0].d.split("-"); r[4] = `${d}/${m}/${y}`; r[5] = L[0].t;
      if (cur.isNew) CLASSES.push(r);
      VIPS[r[0]] = L.map(v => ({ d: v.d, t: v.t, l: v.l.trim(), g: v.g }));
      rebuild(); box.classList.remove("show"); cur = null; fillLists(); render(); };
  }
  window.openVip = function (code, newRow) {
    const row = newRow || CLASSES.find(c => c[0] === code); if (!row) return;
    cur = { row, isNew: !!newRow, list: (VIPS[row[0]] || []).map(v => Object.assign({}, v)) }; draw(); box.classList.add("show");
  };
  box.addEventListener("click", e => { if (e.target === box) { box.classList.remove("show"); cur = null; } });
  // bấm mã lớp VIP trên lịch tổng / danh sách lớp để sửa buổi (chỉ điều tiết)
  const _aeVip = adminExtras;
  adminExtras = function () { _aeVip(); document.querySelectorAll("[data-vip]").forEach(e => e.onclick = ev => { ev.stopPropagation(); openVip(e.dataset.vip); }); };
  // form Thêm lớp: khoá "Lớp VIP" = không dàn lịch tự động, lưu xong mở bảng nhập từng buổi
  const f = document.getElementById("frm"); if (!f || !f.course) return;
  f.course.insertAdjacentHTML("beforeend", `<option value="VIP">Lớp VIP (lộ trình riêng, nhập từng buổi)</option>`);
  const secs = [...f.querySelectorAll(".fsec")];
  const mark = []; let on = false;
  [...f.children].forEach(el => { if (el.classList.contains("fsec")) on = /^(3|4)\./.test(el.textContent.trim()); if (on) mark.push(el); });
  mark.push(f.querySelector("#nb").closest("label"));
  const st2 = document.createElement("style"); st2.textContent = "#frm.isvip .novip{display:none!important}#frm .viph{grid-column:1/-1;background:#fff8e6;border:1px solid #f0d28a;border-radius:8px;padding:8px 10px;font-size:13px;color:#6b4a00}"; document.head.appendChild(st2);
  mark.forEach(e => e && e.classList.add("novip"));
  const note = document.createElement("div"); note.className = "viph"; note.hidden = true; note.innerHTML = "Lớp VIP không dàn lịch theo Lộ trình. Bấm <b>Tiếp tục: nhập buổi học</b> để chọn ngày, giờ và nội dung từng buổi theo yêu cầu học viên."; secs[2] && secs[2].before(note);
  const sv = f.querySelector(".save"), orig = sv.onclick, msg = f.querySelector("#fmsg");
  const isV = () => f.course.value === "VIP" || /^(VIP|DN)$/.test(f.reg.value);
  // 21/12: chọn khoá VIP thì tự về mục "Lớp VIP"; khu vực Lớp VIP thì khoá là VIP; Lớp doanh nghiệp giữ khoá đã chọn, nhập từng buổi
  const syncV = () => { if (f.course.value === "VIP" && f.reg.value !== "VIP") { f.reg.value = "VIP"; f.reg.onchange(); } else if (f.reg.value === "VIP" && f.course.value !== "VIP") f.course.value = "VIP"; else if (f.reg.value === "DN" && f.course.value === "VIP") f.course.selectedIndex = 0; };
  const _pfVip = previewForm;
  previewForm = function () { syncV(); const v = isV(), dn = f.reg.value === "DN"; f.classList.toggle("isvip", v); note.hidden = !v; note.innerHTML = (dn ? "Lớp doanh nghiệp" : "Lớp VIP") + " không dàn lịch theo Lộ trình. Bấm <b>Tiếp tục: nhập buổi học</b> để chọn ngày, giờ và nội dung từng buổi."; sv.textContent = v ? "Tiếp tục: nhập buổi học" : "Lưu lớp";
    if (!v) return _pfVip(); const pv = document.getElementById("pv"); if (pv) pv.innerHTML = `<p><b>${dn ? "Lớp doanh nghiệp" : "Lớp VIP"}</b>: lịch học theo yêu cầu ${dn ? "doanh nghiệp" : "học viên"}.</p><ol><li>Điền mã lớp, cơ sở, giáo viên.</li><li>Bấm <b>Tiếp tục: nhập buổi học</b>.</li><li>Thêm buổi: chọn lặp lại theo thứ (vd T2, T6 · 19:00 · 8 buổi) hoặc thêm từng buổi lẻ, ghi nội dung từng buổi.</li><li>Web cảnh báo nếu GV trùng giờ lớp khác.</li></ol>`; };
  f.oninput = f.onchange = () => previewForm();
  sv.onclick = e => { if (!isV()) return orig.call(sv, e); e && e.preventDefault && e.preventDefault();
    const code = f.code.value.trim(), gv = f.gv.value.trim();
    if (!code || !gv) { msg.textContent = "Điền mã lớp và giáo viên."; return; }
    if (CLASSES.some(c => c[0].toLowerCase() === code.toLowerCase())) { msg.textContent = "Mã lớp này đã có trong lịch."; return; }
    msg.textContent = ""; document.getElementById("modal").classList.remove("show");
    openVip(code, [code, f.site.value, f.reg.value === "DN" ? f.course.value : "VIP", "VIP", "", "", gv, f.tg.value.trim()]); };
})();
// ===== 21/12 (Thầy): lớp VIP 1 GV phụ trách, không dạy thay. GV xin nghỉ trên web hoặc học viên báo nghỉ (điều tiết nhập)
// -> điều tiết bấm "Nghỉ + lùi lịch": buổi đó NGHỈ (ghi ở "Lịch - Lớp nghỉ"), nội dung các buổi sau lùi 1 buổi, thêm 1 buổi cuối theo đúng thứ/giờ đang học.
(function () {
  const isVipCode = code => { const c = CLASSES.find(x => x[0] === code); return !!(c && c[3] === "VIP"); };
  // dựng buổi VIP có tính buổi nghỉ
  const _bsV2 = buildSessions;
  buildSessions = function (c) {
    if (c[3] !== "VIP") return _bsV2(c);
    const [code, site, course, pat, kg, time, gv, tg] = c, list = VIPS[code] || [];
    // 22/12: lớp VIP cột I = số buổi đã học trước buổi đầu tiên ghi trên web (để đánh số Buổi đúng như Sheet cũ)
    const o0 = +c[8] > 0 ? +c[8] : 0, total = o0 + list.filter(v => !CLASS_OFF[code + "|" + v.d]).length; let n = o0;
    return list.map(v => { const [y, m, d] = v.d.split("-").map(Number), date = new Date(y, m - 1, d), ok = code + "|" + v.d;
      if (CLASS_OFF[ok]) return { date, off: CLASS_OFF[ok], code, site, time: v.t || time, gv: v.g || gv, tg, course, offKey: ok, vip: true };
      n++; return applyEx({ date, n, lesson: v.l || "", code, site, time: v.t || time, gv: v.g || gv, tg, course, total, vip: true }); });
  };
  rebuild();
  // ngày buổi bù: theo các thứ + giờ lớp đang học (lấy từ các buổi gần nhất)
  function nextSlot(list, code) {
    const live = list.filter(v => !CLASS_OFF[code + "|" + v.d]).slice(-8), byDow = {};
    live.forEach(v => { const [y, m, d] = v.d.split("-").map(Number); byDow[new Date(y, m - 1, d).getDay()] = v.t; });
    const last = list[list.length - 1], [y, m, d] = last.d.split("-").map(Number), x = new Date(y, m - 1, d);
    const dows = Object.keys(byDow).map(Number);
    for (let i = 1; i <= 14; i++) { x.setDate(x.getDate() + 1); if (!dows.length ? i === 7 : dows.includes(x.getDay())) return { d: key(x), t: byDow[x.getDay()] || last.t }; }
    return { d: key(x), t: last.t };
  }
  function vipOff(code, date, reason) {
    const L = VIPS[code] || [], i = L.findIndex(v => v.d === date); if (i < 0) return;
    CLASS_OFF[code + "|" + date] = reason;
    // lùi nội dung: buổi nghỉ chuyển nội dung sang buổi học kế tiếp
    const idx = L.map((v, j) => j).filter(j => j >= i && !CLASS_OFF[code + "|" + L[j].d]);
    const tail = L[L.length - 1], ns = nextSlot(L, code), add = { d: ns.d, t: ns.t, l: "", g: "", a: 1 };
    let carry = L[i].l; for (const j of idx) { const t = L[j].l; L[j].l = carry; carry = t; } add.l = carry; L.push(add);
    L[i].l = L[i].l; // giữ nội dung gốc ở dòng nghỉ để còn huỷ
    VIPS[code] = L; delete LEAVE[code + "|" + date];
  }
  function vipUnoff(code, date) {
    const L = VIPS[code] || [], i = L.findIndex(v => v.d === date); if (i < 0 || !CLASS_OFF[code + "|" + date]) return;
    delete CLASS_OFF[code + "|" + date]; delete MAKEUP[code + "|" + date];
    const idx = L.map((v, j) => j).filter(j => j > i && !CLASS_OFF[code + "|" + L[j].d]);
    // kéo nội dung về lại 1 buổi, bỏ buổi cuối vừa thêm
    for (let k = 0; k < idx.length - 1; k++) L[idx[k]].l = L[idx[k + 1]].l;
    const last = idx[idx.length - 1]; if (last != null) L.splice(last, 1);
    VIPS[code] = L;
  }
  const box = document.getElementById("vipm");
  function dayBox(code, date) {
    const c = CLASSES.find(x => x[0] === code), L = VIPS[code] || [], v = L.find(x => x.d === date); if (!c || !v) return;
    const k = code + "|" + date, lv = LEAVE[k], off = CLASS_OFF[k], [y, m, d] = date.split("-");
    const dn = DN[(new Date(+y, m - 1, +d).getDay() + 6) % 7];
    box.innerHTML = `<div class="vb" style="width:min(620px,96vw)"><h2>${esc(code)} · ${dn} ${d}/${m}/${y}</h2>
      <div class="sub">Lớp VIP · GV ${esc(v.g || c[6])} · ${esc(v.t)} · ${esc(v.l || "Buổi VIP")}</div>
      ${off ? `<p><b style="color:#b3261e">Buổi này đang NGHỈ</b> (${esc(off)}). Lịch đã lùi 1 buổi.</p><div class="foot"><span></span><div><button id="vcl">Đóng</button> <button id="vun" class="dk">Huỷ nghỉ, trả lịch về như cũ</button></div></div>`
      : `${lv ? `<p style="background:#fff8e6;border:1px solid #f0d28a;border-radius:8px;padding:8px 10px">GV xin nghỉ trên web: <b>${esc(lv.reason || "")}</b></p>` : ""}
      <div class="vsec">Báo nghỉ buổi này</div>
      <div class="row"><label class="dw"><input type="radio" name="vr" value="GV báo nghỉ" ${lv ? "checked" : ""}>GV báo nghỉ</label><label class="dw"><input type="radio" name="vr" value="Học viên báo nghỉ" ${lv ? "" : "checked"}>Học viên báo nghỉ</label>
      <input id="vrn" placeholder="Ghi chú (không bắt buộc)" style="flex:1;min-width:180px" value="${lv ? esc(lv.reason || "") : ""}"></div>
      <p class="sub" style="margin-top:8px">Lớp VIP không xếp GV dạy thay. Bấm nút dưới, buổi này thành <b>NGHỈ</b>, nội dung các buổi sau lùi 1 buổi, web thêm 1 buổi cuối theo đúng thứ và giờ lớp đang học.</p>
      <div class="foot"><button id="ved">Sửa danh sách buổi</button><div><button id="vcl">Huỷ</button> <button id="vok" class="dk" style="background:#b3261e">Nghỉ + lùi lịch</button></div></div>`}</div>`;
    const g = id => box.querySelector("#" + id), close = () => box.classList.remove("show");
    g("vcl").onclick = close;
    if (g("vun")) g("vun").onclick = () => { vipUnoff(code, date); rebuild(); close(); render(); };
    if (g("ved")) g("ved").onclick = () => openVip(code);
    if (g("vok")) g("vok").onclick = () => { const r = box.querySelector("input[name=vr]:checked").value, nt = g("vrn").value.trim(); vipOff(code, date, r + (nt ? ": " + nt : "")); rebuild(); close(); render(); };
    box.classList.add("show");
  }
  window.openVipDay = dayBox;
  const _aeV2 = adminExtras;
  adminExtras = function () { _aeV2();
    document.querySelectorAll("td.ss[data-k],.card[data-k]").forEach(e => { const k = e.dataset.k, i = k.lastIndexOf("|"), code = k.slice(0, i); if (isVipCode(code)) { e.title = "Lớp VIP · bấm để báo nghỉ buổi này"; e.onclick = ev => { ev.stopPropagation(); dayBox(code, k.slice(i + 1)); }; } });
    document.querySelectorAll("td.offc[data-off]").forEach(e => { const k = e.dataset.off, i = k.lastIndexOf("|"), code = k.slice(0, i); if (isVipCode(code)) e.onclick = ev => { ev.stopPropagation(); dayBox(code, k.slice(i + 1)); }; });
    document.querySelectorAll(".lvgo,.lvstop").forEach(b => { const k = b.dataset.k, i = k.lastIndexOf("|"), code = k.slice(0, i); if (!isVipCode(code)) return;
      if (b.classList.contains("lvstop")) { b.remove(); return; } b.textContent = "Nghỉ + lùi lịch (VIP)"; b.onclick = ev => { ev.stopPropagation(); dayBox(code, k.slice(i + 1)); }; });
  };
  // bảng nhập buổi: dòng nghỉ ghi rõ
  const st = document.createElement("style"); st.textContent = "#vipm tr.voff td{color:#b3261e;background:#fdecea}"; document.head.appendChild(st);
})();
// ----- 21/12 (Thầy): ô chọn GV/TG phía điều tiết vừa là danh sách vừa gõ tên để lọc -----
(function () {
  const SEL = 'select:not(#dgv):not(#dtg):not([multiple])';   // 23/12 (Thầy): MỌI ô lọc/ô chọn đều vừa chọn vừa gõ để tìm   // 22/12: thêm 2 ô lọc GV/TG của lịch tổng
  const nd = x => (x || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase();
  const st = document.createElement("style");
  st.textContent = `.cbx{position:relative;display:block}.cbx input{width:100%;box-sizing:border-box;color:#0f3a22}
.cbx .cbl{position:fixed;z-index:9999;max-height:260px;overflow:auto;background:#fff;border:1px solid #9bb8a3;border-radius:6px;box-shadow:0 6px 18px rgba(0,0,0,.15);margin-top:2px}
.cbx .cbl div{padding:6px 10px;cursor:pointer;color:#0f3a22;font-size:14px}.cbx .cbl div.g{cursor:default;font-weight:600;color:#7a5b00;background:#fff8e1;font-size:12.5px}
.cbx .cbl div.on,.cbx .cbl div:not(.g):hover{background:#328043;color:#fff}.cbx .cbl .no{color:#888;cursor:default}
.bar2 .nav .cbx{display:inline-block;width:170px;vertical-align:middle}.bar2 .nav .cbx input{padding:5px 8px;border:1px solid #cfd6e4;border-radius:6px;font-weight:600}`;
  document.head.appendChild(st);
  function combo(sel) {
    if (sel.dataset.cbx) return; sel.dataset.cbx = 1;
    const w = document.createElement("span"); w.className = "cbx";
    const inp = document.createElement("input"); inp.type = "text"; inp.autocomplete = "off";
    inp.placeholder = "Gõ để tìm hoặc bấm để chọn";
    const ls = document.createElement("div"); ls.className = "cbl"; ls.hidden = true;
    sel.parentNode.insertBefore(w, sel); w.append(inp, ls, sel); sel.style.display = "none";
    let items = [], hi = -1;
    const txt = () => { const o = sel.options[sel.selectedIndex]; inp.value = o && o.value !== "" ? o.text : ""; if (o && o.value === "") inp.placeholder = o.text + " (gõ để tìm)"; };
    const opts = () => [...sel.querySelectorAll("option")].map(o => ({ v: o.value, t: o.text, g: o.parentNode.tagName === "OPTGROUP" ? o.parentNode.label : "" }));
    const draw = q => {
      const n = nd(q.trim()); let g0 = null, h = ""; items = [];
      opts().forEach(o => { if (n && !nd(o.t).includes(n)) return; if (o.g !== g0) { g0 = o.g; if (o.g) h += `<div class="g">${esc(o.g)}</div>`; } h += `<div data-i="${items.length}">${esc(o.t)}</div>`; items.push(o); });
      ls.innerHTML = h || '<div class="no">Không có mục phù hợp</div>'; hi = n && items.length ? 0 : -1; ls.hidden = false; place(); mark();
    };
    const place = () => { const r = inp.getBoundingClientRect(), dn = innerHeight - r.bottom - 8, up = r.top - 8, mh = Math.min(260, Math.max(dn, up));
      ls.style.left = r.left + "px"; ls.style.width = r.width + "px"; ls.style.maxHeight = mh + "px";
      if (dn >= Math.min(260, ls.scrollHeight) || dn >= up) { ls.style.top = r.bottom + 2 + "px"; ls.style.bottom = ""; } else { ls.style.top = ""; ls.style.bottom = innerHeight - r.top + 2 + "px"; } };
    addEventListener("scroll", () => { if (!ls.hidden) place(); }, true); addEventListener("resize", () => { if (!ls.hidden) place(); });
    const mark = () => ls.querySelectorAll("[data-i]").forEach(d => { const on = +d.dataset.i === hi; d.classList.toggle("on", on); if (on) d.scrollIntoView({ block: "nearest" }); });
    const pick = o => { sel.value = o.v; ls.hidden = true; txt(); sel.dispatchEvent(new Event("change", { bubbles: true })); sel.dispatchEvent(new Event("input", { bubbles: true })); };
    inp.addEventListener("focus", () => { inp.select(); draw(""); });
    inp.addEventListener("input", () => draw(inp.value));
    inp.addEventListener("keydown", e => {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); if (ls.hidden) draw(""); hi = Math.max(0, Math.min(items.length - 1, hi + (e.key === "ArrowDown" ? 1 : -1))); mark(); }
      else if (e.key === "Enter") { e.preventDefault(); if (!ls.hidden && items[hi]) pick(items[hi]); }
      else if (e.key === "Escape") { ls.hidden = true; txt(); }
    });
    ls.addEventListener("mousedown", e => { e.preventDefault(); const d = e.target.closest("[data-i]"); if (d) pick(items[+d.dataset.i]); });
    inp.addEventListener("blur", () => setTimeout(() => { ls.hidden = true; txt(); }, 120));
    new MutationObserver(txt).observe(sel, { childList: true, subtree: true });
    sel.addEventListener("change", txt);
    const d = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, "value");
    Object.defineProperty(sel, "value", { get() { return d.get.call(this); }, set(v) { d.set.call(this, v); txt(); } });
    txt();
  }
  const scan = r => (r.querySelectorAll ? r.querySelectorAll(SEL) : []).forEach(combo);
  new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(n => { if (n.nodeType === 1) { if (n.matches && n.matches(SEL)) combo(n); scan(n); } }))).observe(document.documentElement, { childList: true, subtree: true });
  scan(document);
})();

// ----- 22/12 (Thầy): lịch mẫu giữ lại để hướng dẫn nhưng không tính công / xuất công -----
(function () {
  const _cong = cong;
  cong = function (gv, y, m) {
    const save = ALL;
    ALL = save.filter(a => !isSampleCode(a.c[0])).map(a => ({ c: a.c, s: a.s.map(x => isSample(x) && x.subFor ? Object.assign({}, x, { gv: x.subFor, subFor: undefined, reason: undefined }) : x) }));
    try { return _cong(gv, y, m); } finally { ALL = save; }
  };
})();

// ----- 23/12 (Thầy): lớp đã tạo chưa có trợ giảng -> điều tiết bổ sung / đổi trợ giảng sau -----
(function () {
  const st = document.createElement("style");
  st.textContent = ".lgd td.c1[data-tgc],.tbl td[data-tgc]{cursor:pointer}.lgd td.c1[data-tgc]:hover,.tbl td[data-tgc]:hover{background:#e8f3ea}.tgnone{color:#b26a00;font-weight:600}";
  document.head.appendChild(st);
  const isAdm = () => SES && SES.role === "admin" && state.role === "admin";
  function openTG(code) {
    const c = CLASSES.find(x => x[0] === code); if (!c) return;
    const m = document.getElementById("smodal"), names = [...new Set(CLASSES.map(x => x[7]).filter(Boolean).concat(TGN))].sort((a, b) => a.localeCompare(b, "vi"));
    m.innerHTML = `<div class="sbox"><h2>Trợ giảng phụ trách lớp</h2>
  <div class="sinfo"><b>${esc(c[0])}</b> · ${esc(c[1])}<br>${esc(c[2])} · Lịch ${esc(c[3])} · ${esc(c[5] || "")}<br>GV: <b>${esc(c[6] || "(chưa có)")}</b><br>Trợ giảng hiện tại: <b>${c[7] ? esc(c[7]) : '<span class="tgnone">chưa phân công</span>'}</b></div>
  <label class="f">Trợ giảng (gõ Namecode để tìm)<select name="tg"><option value="">(Chưa có trợ giảng)</option>${names.map(n => `<option ${n === c[7] ? "selected" : ""}>${esc(n)}</option>`).join("")}</select></label>
  <p style="font-size:12.5px;color:#555;margin:6px 0 0">Trợ giảng mới thấy lớp này ngay trong "lớp mình phụ trách" và gửi được phản hồi cho lớp.</p>
  <div class="btns"><button type="button" id="tgcl">Đóng</button><button class="save" id="tgsv">Lưu trợ giảng</button></div></div>`;
    m.classList.add("show");
    document.getElementById("tgcl").onclick = () => m.classList.remove("show");
    document.getElementById("tgsv").onclick = () => { c[7] = m.querySelector("select[name=tg]").value.trim(); rebuild(); m.classList.remove("show"); render(); };
  }
  document.addEventListener("mouseover", e => { if (!isAdm() || !e.target.closest) return; const td = e.target.closest(".lgd td.c1:not([data-vip])"); if (td && !td.dataset.tgc) { td.dataset.tgc = 1; td.title = "Bấm để bổ sung / đổi trợ giảng"; } }, true);
  document.addEventListener("click", e => {
    if (!isAdm() || !e.target.closest) return;
    const td = e.target.closest(".lgd td.c1:not([data-vip]),.tbl td.tgc"); if (!td) return;
    let code = td.dataset.code;
    if (!code) { const b = td.querySelector("b"); const t = b ? b.textContent.trim() : ""; const c = CLASSES.find(x => x[0] === t || x[0].split(" - ")[0] === t); code = c && c[0]; }
    if (code) { e.stopPropagation(); openTG(code); }
  }, true);
  // bảng Danh sách lớp: ô TG bấm được, lớp chưa có TG ghi rõ
  const _rl = renderList;
  renderList = function () {
    let h = _rl(); if (!isAdm()) return h;
    const rows = ALL.filter(a => { const c = a.c; return filt({ site: c[1], gv: c[6], tg: c[7] }) && a.s.length; });
    let i = 0;
    return h.replace(/<tr><td[^>]*><b>[\s\S]*?<\/tr>/g, (row) => {
      const a = rows[i++]; if (!a) return row; const c = a.c;
      const cells = row.split("</td>"); if (cells.length < 8) return row;
      cells[6] = cells[6].replace(/<td>[\s\S]*$/, `<td class="tgc" data-code="${esc(c[0])}" title="Bấm để bổ sung / đổi trợ giảng">${c[7] ? esc(c[7]) : '<span class="tgnone">+ Thêm TG</span>'}`);
      return cells.join("</td>");
    });
  };
})();

// ----- khởi động -----
// ===== 22/12 (Thầy chốt): 2 Sheet lịch HCM/HN là nguồn chính. Buổi THẬT đọc từ Sheet được lưu ở trang "Lịch - Buổi VIP"
// cho cả lớp thường, nội dung bắt đầu "@": "@12" = Buổi 12, "@X Nghỉ lễ" = buổi nghỉ; cột GV trống = GV chính (theo Đổi GV).
// Lớp thường có buổi thật: trong khoảng có buổi thật dùng đúng ngày/buổi/GV như Sheet; sau buổi thật cuối, lịch tự sinh tiếp số buổi.
(function () {
  const _bsAct = buildSessions, k2d = k => { const [y, m, d] = k.split("-").map(Number); return new Date(y, m - 1, d); };
  window.isActEntry = v => v && /^@/.test(v.l || "");
  buildSessions = function (c) {
    const gen = _bsAct(c); if (c[3] === "VIP") return gen;
    const A = (VIPS[c[0]] || []).filter(isActEntry); if (!A.some(v => /^@\d/.test(v.l))) return gen;
    const [code, site, course, pat, kg, time, gv, tg] = c, first = A[0].d, last = A[A.length - 1].d;
    const total = gen.filter(s => !s.off).reduce((m, s) => Math.max(m, s.total || 0), 0) || (LT[course] || []).length;
    const mainAt = d => { let g = gv; for (const ch of (CHANGES[code] || [])) if (d >= ch.from) g = ch.gv; return g; };
    const res = gen.filter(s => key(s.date) < first);
    let lastN = 0;
    A.forEach(v => {
      const date = k2d(v.d), ok = code + "|" + v.d;
      if (/^@X/.test(v.l)) { res.push({ date, off: v.l.slice(2).trim() || "Nghỉ", code, site, time, gv: mainAt(v.d), tg, course, offKey: ok, act: true }); return; }
      const n = +v.l.slice(1) || lastN + 1; lastN = n; const ma = mainAt(v.d);
      // "Tên*" = GV chính theo thứ (lớp chia GV theo ngày trong tuần), không tính là dạy thay
      let g = String(v.g || "").normalize("NFC").trim(); const co = /\*$/.test(g); g = g.replace(/\*$/, "").trim();
      const s = { date, n, lesson: (LT[course] || [])[n - 1] || "", code, site, time, gv: g || ma, tg, course, total: Math.max(total, n), act: true };
      if (g && g !== ma && !co) s.subFor = ma;
      if (SUBS[ok]) { s.subFor = s.subFor || ma; s.gv = SUBS[ok].gv; s.reason = SUBS[ok].reason; if (s.gv === ma) delete s.subFor; }
      if (LEAVE[ok] && !SUBS[ok] && s.gv === LEAVE[ok].gv) s.leave = LEAVE[ok];
      if (CLASS_OFF[ok]) { res.push({ date, off: CLASS_OFF[ok], code, site, time, gv: s.gv, tg, course, offKey: ok }); return; }
      res.push(s);
    });
    let n = lastN; const tot = Math.max(total, lastN);
    gen.filter(s => key(s.date) > last).forEach(s => { if (s.off) { res.push(s); return; } if (n >= tot) return; n++; res.push(Object.assign({}, s, { n, lesson: (LT[course] || [])[n - 1] || s.lesson, total: tot })); });
    return res;
  };
  rebuild();
})();
(async function boot() {
  const st = document.createElement("style");
  st.textContent = "#lvst{position:fixed;right:16px;bottom:16px;padding:9px 14px;border-radius:8px;background:#0f3a22;color:#fff;font-size:13px;z-index:99;box-shadow:0 4px 14px rgba(0,0,0,.18);cursor:default}#lvst.busy{background:#b8730a}#lvst.err{background:#9c1c13;cursor:pointer}.lbox .muted{display:block;margin-top:6px;color:#7a8a80}.stnote{background:#eef6f0;border-radius:10px;padding:12px 14px;margin:6px 0 12px;color:#0f3a22;line-height:1.5}.stgo{display:block;text-align:center;text-decoration:none}" + (MODE === "embed" ? "#out,#aout{display:none!important}body{background:transparent}" : "");
  document.head.appendChild(st);
  document.getElementById("app").innerHTML = '<div class="login"><div class="lbox"><img class="lfull" src="img/logo-full.webp" alt="CTI HSK"><p>Đang tải…</p></div></div>';
  if (!API) { state.role = "login"; renderLogin2(); document.getElementById("lerr").textContent = "Web chưa nối Google Sheet: cần dán link Apps Script vào config.js."; return; }
  if (MODE === "embed") return bootEmbed();
  if (MODE === "site" && !state.lr) state.lr = "tg";
  if (SES && SES.t) { try { await loadMe(); return; } catch (e) { status("Không tải được dữ liệu: " + e.message, "err"); } }
  booting = false; state.role = "login"; renderLogin2();
})();
