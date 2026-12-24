const range=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
const LT={};
LT["HSK1-3"]=["H1 - KG + Ngữ âm",...range(1,15).map(i=>"H1 - Bài "+i),...range(1,15).map(i=>"H2 - Bài "+i),"H2 - Ôn tập + TEST",...range(1,17).map(i=>"H3 - Bài "+i),"H3 - Ôn tập + TEST"];
LT["N.HSK1-3"]=["H1 - KG + Ngữ âm 1","H1 - KG + Ngữ âm 2",...range(1,15).map(i=>"H1 - Bài "+i),"H1 - Ôn tập",...range(1,15).map(i=>"H2 - Bài "+i),"H2 - Ôn tập","H2 - TEST",...range(1,18).map(i=>"H3 - Bài "+i),"H3 - Ôn tập","H3 - TEST"];
LT["HSK4"]=["H4 - KG + Bài 1 (I)","H4 - Bài 1 (II)","H4 - Bài 2 (I)","H4 - Bài 2 (II)","H4 - Bài 3 (I)","H4 - Bài 3 (II)","H4 - Bài 4 (I)","H4 - Bài 4 (II)","H4 - Bài 5 (I)","H4 - Bài 5 (II)","H4 - Ôn tập (1)","H4 - Bài 6 (I)","H4 - Bài 6 (II)","H4 - Bài 7 (I)","H4 - Bài 7 (II)","H4 - Bài 8 (I)","H4 - Bài 8 (II)","H4 - Bài 9 (I)","H4 - Bài 9 (II)","H4 - Bài 10 (I)","H4 - Bài 10 (II)","H4 - HSKK Trung cấp","H4 - Bài 11 (I)","H4 - Bài 11 (II)","H4 - Bài 12 (I)","H4 - Bài 12 (II)","H4 - Bài 13 (I)","H4 - Bài 13 (II)","H4 - Bài 14 (I)","H4 - Bài 14 (II)","H4 - Bài 15 (I)","H4 - Bài 15 (II)","H4 - Ôn tập (2)","H4 - Bài 16 (I)","H4 - Bài 16 (II)","H4 - Bài 17 (I)","H4 - Bài 17 (II)","H4 - Bài 18 (I)","H4 - Bài 18 (II)","H4 - Bài 19 (I)","H4 - Bài 19 (II)","H4 - Bài 20 (I)","H4 - Bài 20 (II)","H4 - Hướng dẫn làm bài HSK 4","H4 - Kiểm tra cuối khoá"];
LT["N.HSK4"]=["H4 - KG + Bài 1 (I)","H4 - Bài 1 (II)","H4 - Bài 2 (I)","H4 - Bài 2 (II)","H4 - Bài 3 (I)","H4 - Bài 3 (II)","H4 - Bài 4 (I)","H4 - Bài 4 (II)","H4 - Bài 5 (I)","H4 - Bài 5 (II)","H4 - Ôn tập (1)","H4 - Bài 6 (I)","H4 - Bài 6 (II)","H4 - Bài 7 (I)","H4 - Bài 7 (II)","H4 - Bài 8 (I)","H4 - Bài 8 (II)","H4 - Bài 9 (I)","H4 - Bài 9 (II)","H4 - Bài 10 (I)","H4 - Bài 10 (II)","H4 - Ôn tập (2)","H4 - Kiểm tra giữa khoá","H4 - Bài 11 (I)","H4 - Bài 11 (II)","H4 - Bài 12 (I)","H4 - Bài 12 (II)","H4 - Bài 13 (I)","H4 - Bài 13 (II)","H4 - Bài 14 (I)","H4 - Bài 14 (II)","H4 - Bài 15 (I)","H4 - Bài 15 (II)","H4 - Ôn tập (3)","H4 - Bài 16 (I)","H4 - Bài 16 (II)","H4 - Bài 17 (I)","H4 - Bài 17 (II)","H4 - Bài 18 (I)","H4 - Bài 18 (II)","H4 - Bài 19 (I)","H4 - Bài 19 (II)","H4 - Bài 20 (I)","H4 - Bài 20 (II)","H4 - Ôn tập (4)","H4 - HSKK Trung cấp","H4 - Hướng dẫn làm bài HSK 4","H4 - Kiểm tra cuối khoá"];
LT["HSK5"]=["KG + Bài 1 (I)","Bài 1 (II) + Bài 2 (I)","Bài 2 (II)","Bài 3 (I)","Bài 3 (II) + Bài 4 (I)","Bài 4 (II)","Bài 5 (I)","Bài 5 (II) + Bài 6 (I)","Bài 6 (II)","Bài 7 (I)","Bài 7 (II) + Bài 8 (I)","Bài 8 (II)","Ôn tập","Bài 9 (I)","Bài 9 (II) + Bài 10 (I)","Bài 10 (II)","Bài 11 (I)","Bài 11 (II) + Bài 12 (I)","Bài 12 (II)","Bài 13 (I)","Bài 13 (II) + Bài 14 (I)","Bài 14 (II)","Bài 15 (I)","Bài 15 (II) + Bài 16 (I)","Bài 16 (II)","HSKK Cao cấp","Bài 17 (I)","Bài 17 (II) + Bài 18 (I)","Bài 18 (II)","Bài 19 (I)","Bài 19 (II) + Bài 20 (I)","Bài 20 (II)","Bài 21 (I)","Bài 21 (II) + Bài 22 (I)","Bài 22 (II)","Bài 23 (I)","Bài 23 (II) + Bài 24 (I)","Bài 24 (II)","Bài 25 (I)","Bài 25 (II) + Bài 26 (I)","Bài 26 (II)","Bài 27 (I)","Bài 27 (II) + Bài 28 (I)","Bài 28 (II)","Bài 29 (I)","Bài 29 (II) + Bài 30 (I)","Bài 30 (II)","Bài 31 (I)","Bài 31 (II) + Bài 32 (I)","Bài 32 (II)","Hướng dẫn làm bài HSK 5","Kiểm tra cuối khoá"];
// Ngày nghỉ chung (mẫu – phòng Đào tạo sẽ tự nhập)
const HOLIDAYS={"2026-09-02":"Quốc khánh","2027-01-01":"Tết Dương lịch"};
for(let d=1;d<=14;d++)HOLIDAYS["2027-02-"+String(d).padStart(2,"0")]="Nghỉ Tết Nguyên đán";
// Lộ trình mặc định theo khoá (HSK 3.0): HSK1-3 = 55 buổi, HSK4 = 48 buổi
LT["HSK1-3 (cũ)"]=LT["HSK1-3"];LT["HSK1-3"]=LT["N.HSK1-3"];LT["HSK4 (cũ)"]=LT["HSK4"];LT["HSK4"]=LT["N.HSK4"];
const DAYMAP={"2":1,"3":2,"4":3,"5":4,"6":5,"7":6,"CN":0};
const parsePattern=p=>{const out=[];let s=p.replace("CN","");if(p.includes("CN"))out.push(0);for(const ch of s)out.push(DAYMAP[ch]);return out;};
const pd=s=>{const[d,m,y]=s.split("/").map(Number);return new Date(y,m-1,d)};
const key=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
const fmt=d=>String(d.getDate()).padStart(2,"0")+"/"+String(d.getMonth()+1).padStart(2,"0");
const REGION={"Quận 3":"HCM","Quận 7":"HCM","Quận 10":"HCM","Bình Thạnh":"HCM","Gò Vấp":"HCM"};const REGIONS=[["HCM","Hồ Chí Minh"],["HN","Hà Nội"],["ONL","Online"]];
const SITE_COLOR={"Quận 3":"#2467a3","Quận 7":"#328043","Quận 10":"#b8730a","Bình Thạnh":"#8e44ad","Gò Vấp":"#e040fb"};
// Ngoại lệ do điều tiết nhập (sau này lưu ở Sheet "Ngoại lệ")
const SUBS={};



const CHANGES={}; // đổi hẳn GV từ 1 ngày: CHANGES[code]=[{from:"2026-12-14",gv:"..."}]
const CLASS_OFF={};
let FEEDBACK=[]; // phản hồi của TG
// GV xin nghỉ: "mã lớp|ngày" -> {gv, reason, at}. Chưa có GV thay thì ô tô đỏ ở lịch điều tiết.
const LEAVE={};
const CONG_WIN={from:1,to:5,extra:{}};
function applyEx(s){const k=s.code+"|"+key(s.date);
  for(const ch of (CHANGES[s.code]||[]))if(key(s.date)>=ch.from){s.gv=ch.gv;s.changed=true}
  if(SUBS[k]){s.subFor=s.gv;s.gv=SUBS[k].gv;s.reason=SUBS[k].reason}
  if(LEAVE[k]&&!SUBS[k]&&s.gv===LEAVE[k].gv)s.leave=LEAVE[k];return s}
function buildSessions(c){
  const [code,site,course,pat,kg,time,gv,tg]=c;const lt=LT[course]||[];const days=parsePattern(pat);
  const res=[];let d=pd(kg);let n=0;let guard=0;
  while(n<lt.length&&guard<800){guard++;
    if(days.includes(d.getDay())){const k=key(d);
      const off=HOLIDAYS[k]||CLASS_OFF[code+"|"+k];if(off)res.push({date:new Date(d),off,code,site,time,gv,tg,course});
      else{n++;res.push(applyEx({date:new Date(d),n,lesson:lt[n-1],code,site,time,gv,tg,course,total:lt.length}));}}
    d.setDate(d.getDate()+1);}
  return res;}
let ALL=[];function rebuild(){ALL=CLASSES.map(c=>({c,s:buildSessions(c)}))}rebuild();
let TODAY=(()=>{const d=new Date();d.setHours(0,0,0,0);return d})();
let state={view:"week",weekStart:monday(TODAY),region:"",site:"",gv:"",tg:""};
function monday(d){const x=new Date(d);const w=(x.getDay()+6)%7;x.setDate(x.getDate()-w);x.setHours(0,0,0,0);return x}
function filt(s){return(!state.region||REGION[s.site]===state.region)&&(!state.site||s.site===state.site)&&(!state.gv||s.gv===state.gv)&&(!state.tg||s.tg===state.tg)}
const DN=["Thứ 2","Thứ 3","Thứ 4","Thứ 5","Thứ 6","Thứ 7","Chủ nhật"];
function sessionsOn(k){const r=[];for(const a of ALL)for(const s of a.s)if(key(s.date)===k&&filt(s))r.push(s);return r}
// 22/12 (Thầy): lịch mẫu (lớp có ".MẪU." trong mã, buổi dạy thay ghi lý do "Mẫu…") để hướng dẫn, KHÔNG tính vào số liệu lịch thật
const isSampleCode=c=>/\.MẪU\./i.test(c||"");const isSample=s=>isSampleCode(s.code)||/^mẫu/i.test(s.reason||"");
function conflicts(){const m={};for(const a of ALL)for(const s of a.s){if(s.off||isSampleCode(s.code))continue;const k=(isSample(s)&&s.subFor?s.subFor:s.gv)+"|"+key(s.date)+"|"+s.time;(m[k]=m[k]||[]).push(s)}return Object.values(m).filter(v=>v.length>1)}
const SLOT_COLOR={"9:00 - 11:00":"#2e7d32","18:00 - 20:00":"#1b5e20","18:30 - 20:30":"#7cb342","20:00 - 22:00":"#4a2c82"};
function sdt(v){const m=String(v||"").match(/^(\d{1,2})\/(\d{1,2})\/(\d{2,4})$/);return m?`${+m[1]}/${+m[2]}/${m[3].slice(-2)}`:v}
function renderSheet(MD){
  const days=MD||range(0,6).map(i=>{const d=new Date(state.weekStart);d.setDate(d.getDate()+i);return d});const wd=d=>(d.getDay()+6)%7;
  const sites=[...new Set(CLASSES.map(c=>c[1]))].sort((x,y)=>(x==="Lớp VIP"?1:x==="Lớp doanh nghiệp"?2:0)-(y==="Lớp VIP"?1:y==="Lớp doanh nghiệp"?2:0)).filter(s=>(!state.site||s===state.site)&&(!state.region||REGION[s]===state.region));
  let h='<div class="sh"><table class="lgd'+(MD?' lgdm':'')+'"><thead><tr><th class="c0">STT</th><th class="c1">Lớp</th><th>Khoá học</th><th>Lịch học</th><th>Ngày KG</th><th>Ngày KT</th><th>Thời gian</th>'+days.map((d,i)=>`<th class="dh ${wd(d)===6?"cn":""} ${key(d)===key(TODAY)?"td":""}">${MD?["T2","T3","T4","T5","T6","T7","CN"][wd(d)]:DN[wd(d)]}<br><small>${d.getDate()}/${d.getMonth()+1}</small></th>`).join("")+'</tr></thead><tbody>';
  for(const site of sites){
    const rows=ALL.filter(a=>a.c[1]===site&&a.s.some(s=>filt(s)));
    if(!rows.length)continue;
    h+=`<tr class="grp"><td class="gk" colspan="7">${site.toUpperCase()}</td><td colspan="${days.length}"></td></tr>`;
    rows.forEach((a,i)=>{const c=a.c,last=a.s[a.s.length-1].date,ended=last<TODAY;
      h+=`<tr><td class="c0">${i+1}</td><td class="c1" ${c[3]==="VIP"?`data-vip="${c[0]}" title="Bấm để sửa các buổi của lớp VIP"`:""}><b>${c[0].split(" - ")[0]}</b>${c[0].includes(" - ")?`<br><small class="hvn">${c[0].split(" - ").slice(1).join(" - ")}</small>`:""}</td><td><span class="pill kh">${c[2]}</span></td><td><span class="pill lh ${c[3]==="357"?"l357":c[3]==="246"?"l246":c[3]==="VIP"?"lvip":"lcn"}">${c[3]==="VIP"&&c[1]==="Lớp doanh nghiệp"?"DN":c[3]}</span></td><td>${sdt(c[4])}</td><td class="${ended?"":"ktd"}">${last.getDate()}/${last.getMonth()+1}/${String(last.getFullYear()).slice(2)}<br><small>dự kiến</small></td><td>${c[3]==="VIP"?`<span class="pill tmp vipt">Theo<br>buổi</span>`:`<span class="pill tmp" style="background:${SLOT_COLOR[c[5]]||"#2e7d32"}">${c[5].replace(" - ","<br>")}</span>`}</td>`;
      days.forEach((d,j)=>{const s=a.s.find(x=>key(x.date)===key(d));
        if(!s||!filt(s)){h+=`<td class="${wd(d)===6?"cnc":""}"></td>`;return}
        if(s.off){h+=`<td class="offc" ${s.offKey&&!HOLIDAYS[key(d)]?`data-off="${s.offKey}"`:""}>NGHỈ<br><small>${s.off}</small></td>`;return}
        const red=/Ôn tập|TEST|Kiểm tra/.test(s.lesson);
        h+=`<td class="ss ${s.subFor?"subc":""} ${s.leave?"leavec":""} ${key(d)===key(TODAY)?"tdc":""}" data-k="${s.code}|${key(d)}" title="${s.leave?"GV xin nghỉ: "+s.leave.reason+" · bấm để xếp dạy thay":"Bấm để đổi GV / dạy thay"}">Buổi ${s.n}${s.vip?`<br><small class="vtm">${s.time}</small>`:""}<br><span class="${red?"rd":""}">${s.lesson}</span><br><span class="gvn">${s.gv}</span>${s.subFor?`<br><small>thay ${s.subFor}</small>`:""}${s.leave?`<br><small class="lvt">XIN NGHỈ · chưa có GV thay</small>`:""}${s.makeup?`<br><small class="mkt">DẠY BÙ</small>`:""}</td>`});
      h+='</tr>'});
  }
  return h+'</tbody></table></div>'}
function renderWeek(){
  const slots=["9:00 - 11:00","18:00 - 20:00","18:30 - 20:30","20:00 - 22:00"];
  const days=range(0,6).map(i=>{const d=new Date(state.weekStart);d.setDate(d.getDate()+i);return d});
  let h='<div class="grid"><div class="gh corner">Ca học</div>';
  days.forEach((d,i)=>{const t=key(d)===key(TODAY);h+=`<div class="gh ${t?"today":""}">${DN[i]}<b>${fmt(d)}</b></div>`});
  for(const sl of slots){h+=`<div class="slot">${sl.replace(" - ","<br>–<br>")}</div>`;
    for(const d of days){const list=sessionsOn(key(d)).filter(s=>s.time===sl);
      h+=`<div class="cell ${key(d)===key(TODAY)?"tcol":""}">`+list.map(card).join("")+"</div>";}}
  return h+"</div>";}
function card(s){
  if(s.off)return `<div class="card off"><div class="cc">${s.code}</div><div class="les">NGHỈ · ${s.off}</div></div>`;
  const last=s.n===s.total,first=s.n===1,test=/TEST|Kiểm tra/.test(s.lesson);
  return `<div class="card ${s.subFor?"hassub":""} ${s.leave?"hasleave":""}" data-k="${s.code}|${key(s.date)}" style="--c:${SITE_COLOR[s.site]}"><div class="cc">${s.code}${first?'<span class="tag kg">Khai giảng</span>':""}${last?'<span class="tag kt">Buổi cuối</span>':""}${test&&!last?'<span class="tag ts">Test</span>':""}${s.subFor?'<span class="tag sb">Dạy thay</span>':""}${s.leave?'<span class="tag lv">GV xin nghỉ</span>':""}</div><div class="les"><b>Buổi ${s.n}/${s.total}</b> · ${s.lesson}</div>${s.subFor?`<div class="who sub">🔁 ${s.gv} <small>dạy thay ${s.subFor}</small></div>`:`<div class="who">👩‍🏫 ${s.gv}</div>`}<div class="who tg">🤝 ${s.tg}</div></div>`}
function emptyRegion(){const l=REGIONS.find(r=>r[0]===state.region)[1];return `<div class="empty"><b>Chưa có lớp nào ở khu vực ${l}</b><p>Giai đoạn 1 làm cho Hồ Chí Minh trước. Khi mở rộng, điều tiết ${l} nhập lớp như HCM là lịch tự hiện ở đây.</p></div>`}
function renderList(){
  let h='<table class="tbl"><thead><tr><th>Mã lớp</th><th>Cơ sở</th><th>Khoá</th><th>Lịch</th><th>Giờ</th><th>Giáo viên</th><th>TG</th><th>Khai giảng</th><th>Tiến độ (đến hôm nay)</th><th>Dự kiến kết thúc</th></tr></thead><tbody>';
  for(const a of ALL){const c=a.c;const st={site:c[1],gv:c[6],tg:c[7]};if(!filt(st))continue;
    const vo0=c[3]==="VIP"?(+c[8]||0):0;const done=vo0+a.s.filter(s=>!s.off&&s.date<TODAY).length;const tot=c[3]==="VIP"?vo0+a.s.filter(s=>!s.off).length:(+c[8]||(LT[c[2]]||[]).length);if(!a.s.length)continue;const end=a.s[a.s.length-1].date;
    const pct=Math.round(done/tot*100);
    h+=`<tr><td ${c[3]==="VIP"?`data-vip="${c[0]}" style="cursor:pointer"`:""}><b>${c[0]}</b>${c[3]==="VIP"?` <span class="pill lh lvip">${c[1]==="Lớp doanh nghiệp"?"DN":"VIP"}</span>`:""}</td><td><span class="dot" style="background:${SITE_COLOR[c[1]]}"></span>${c[1]}</td><td>${c[2]}</td><td>${c[3]}</td><td>${c[3]==="VIP"?"Theo buổi":c[5]}</td><td>${c[6]}</td><td>${c[7]}</td><td>${c[4]}</td><td><div class="bar"><i style="width:${pct}%"></i></div><small>${done}/${tot} buổi</small></td><td>${fmt(end)}/${end.getFullYear()}</td></tr>`}
  return h+"</tbody></table>"}
function opts(arr,cur,label){return `<option value="">${label}</option>`+[...new Set(arr.filter(v=>v!=null&&String(v).trim()!==""))].sort((a,b)=>a.localeCompare(b,"vi")).map(v=>`<option ${v===cur?"selected":""}>${v}</option>`).join("")}
function render(){if(state.role&&state.role!=="admin"){return state.role==="login"?renderLogin2():renderMine2(state.name,state.role)}
  const we=new Date(state.weekStart);we.setDate(we.getDate()+6);
  const MV=state.layout==="month";if(MV&&!state.mon)state.mon=[state.weekStart.getFullYear(),state.weekStart.getMonth()];
  const rs=MV?new Date(state.mon[0],state.mon[1],1):state.weekStart,re=MV?new Date(state.mon[0],state.mon[1]+1,0):we,nd=Math.round((re-rs)/864e5)+1;
  const cf=conflicts().filter(v=>v[0].date>=rs&&v[0].date<=re);
  let total=0,kg=0,kt=0;for(let i=0;i<nd;i++){const d=new Date(rs);d.setDate(d.getDate()+i);for(const s of sessionsOn(key(d))){if(s.off||isSampleCode(s.code))continue;total++;if(s.n===1)kg++;if(s.n===s.total)kt++;}}
  document.getElementById("app").innerHTML=`
  <header><div class="brand"><div class="logo"><img src="img/logo-mark.png" alt="CTI HSK"></div><div><h1>Lịch giảng dạy</h1><p>Tài khoản điều tiết · ${state.region?REGIONS.find(r=>r[0]===state.region)[1]:"Tất cả khu vực"}</p></div></div>
  <div class="tabs"><button class="${state.view==="week"?"on":""}" data-v="week">Lịch tuần</button><button class="${state.view==="list"?"on":""}" data-v="list">Danh sách lớp</button><button class="${state.view==="pay"?"on":""}" data-v="pay">Chấm công</button><button class="${state.view==="fb"?"on":""}" data-v="fb">Phản hồi TG${FEEDBACK.filter(f=>!f.done).length?` <span class="bdg">${FEEDBACK.filter(f=>!f.done).length}</span>`:""}</button><button class="add">＋ Thêm lớp</button><button id="aout">Đăng xuất</button></div></header>
  ${state.view==="pay"?renderPay():state.view==="fb"?renderFb():`<div class="bar2"><div class="nav">${state.view==="week"?`<button id="prev">‹</button><span>${MV?`Tháng ${state.mon[1]+1}/${state.mon[0]}`:`Tuần ${fmt(state.weekStart)} – ${fmt(we)}/${we.getFullYear()}`}</span><button id="next">›</button><button id="tod" class="ghost">Hôm nay</button><span class="seg"><button id="lyS" class="${state.layout!=="card"&&!MV?"on":""}">Dạng bảng</button><button id="lyC" class="${state.layout==="card"?"on":""}">Dạng thẻ</button><button id="lyM" class="${MV?"on":""}">Theo tháng</button></span>`:`<span>${ALL.length} lớp đang chạy</span>`}</div>
  <div class="filters"><select id="fr"><option value="">Tất cả khu vực</option>${REGIONS.map(([v,l])=>`<option value="${v}" ${state.region===v?"selected":""}>${l}</option>`).join("")}</select><select id="fs">${opts(CLASSES.map(c=>c[1]).filter(x=>!state.region||REGION[x]===state.region),state.site,"Tất cả cơ sở")}</select><select id="fg">${opts(gvsIn(),state.gv,"Tất cả giáo viên")}</select><select id="ft">${opts(CLASSES.filter(c=>(!state.region||REGION[c[1]]===state.region)&&(!state.site||c[1]===state.site)).map(c=>c[7]),state.tg,"Tất cả trợ giảng")}</select></div></div>
  ${state.view==="week"?`<div class="stats"><div><b>${total}</b>buổi dạy trong ${MV?"tháng":"tuần"}</div><div><b>${kg}</b>lớp khai giảng</div><div><b>${kt}</b>lớp kết thúc</div><div class="${cf.length?"warn":"ok"}"><b>${cf.length}</b>${cf.length?"GV bị trùng giờ":"GV bị trùng giờ"}</div>${(()=>{const p=pendingLeaves();return `<div class="${p.length?"lvst":"ok"}" ${p.length?`id="golv" title="Bấm để tới tuần có buổi xin nghỉ gần nhất"`:""}><b>${p.length}</b>${p.length?"buổi GV xin nghỉ chờ xếp dạy thay":"đơn xin nghỉ chờ xử lý"}</div>`})()}<div class="legend">${Object.entries(SITE_COLOR).map(([k,v])=>`<span><i style="background:${v}"></i>${k}</span>`).join("")}</div></div>`+(state.region&&!CLASSES.some(c=>REGION[c[1]]===state.region)?emptyRegion():(state.layout==="card"?renderWeek():MV?renderSheet((()=>{const[y,m]=state.mon,n=new Date(y,m+1,0).getDate();return range(1,n).map(i=>new Date(y,m,i))})()):renderSheet())):(state.region&&!CLASSES.some(c=>REGION[c[1]]===state.region)?emptyRegion():renderList())}`}`;
  document.querySelectorAll("[data-v]").forEach(b=>b.onclick=()=>{state.view=b.dataset.v;render()});
  const g=id=>document.getElementById(id);g("aout").onclick=()=>go("login");
  if(state.view==="pay")return bindPay();if(state.view==="fb")return bindFb();
  if(g("prev")){const mv=k=>{if(state.layout==="month"){const d=new Date(state.mon[0],state.mon[1]+k,1);state.mon=[d.getFullYear(),d.getMonth()];state.weekStart=monday(d.getMonth()===TODAY.getMonth()&&d.getFullYear()===TODAY.getFullYear()?TODAY:d)}else state.weekStart.setDate(state.weekStart.getDate()+7*k);render()};
   g("prev").onclick=()=>mv(-1);g("next").onclick=()=>mv(1);g("tod").onclick=()=>{state.weekStart=monday(TODAY);state.mon=[TODAY.getFullYear(),TODAY.getMonth()];render()};g("lyS").onclick=()=>{state.layout="sheet";render()};g("lyC").onclick=()=>{state.layout="card";render()};g("lyM").onclick=()=>{state.layout="month";state.mon=[state.weekStart.getFullYear(),state.weekStart.getMonth()];render()}}
  document.querySelectorAll(".mcal [data-wk]").forEach(b=>b.onclick=()=>{const [y,m,d]=b.dataset.wk.split("-").map(Number);state.weekStart=monday(new Date(y,m-1,d));state.layout="sheet";render();window.scrollTo(0,0)});
  if(g("golv"))g("golv").onclick=()=>{const p=pendingLeaves();if(p.length){state.weekStart=monday(p[0].date);state.view="week";render()}};
  const keepGT=()=>{const L=CLASSES.filter(c=>(!state.region||REGION[c[1]]===state.region)&&(!state.site||c[1]===state.site));if(state.gv&&!gvsIn().includes(state.gv))state.gv="";if(state.tg&&!L.some(c=>c[7]===state.tg))state.tg=""};g("fr").onchange=e=>{state.region=e.target.value;state.site="";keepGT();render()};g("fs").onchange=e=>{state.site=e.target.value;keepGT();render()};g("fg").onchange=e=>{state.gv=e.target.value;render()};g("ft").onchange=e=>{state.tg=e.target.value;render()};
  document.querySelectorAll(".card[data-k],td.ss[data-k]").forEach(el=>el.onclick=()=>openSub(el.dataset.k));
  document.querySelector(".add").onclick=()=>document.getElementById("modal").classList.add("show");
}

// Form thêm lớp: xem trước lịch tự sinh
function previewForm(){const f=document.getElementById("frm");const c=[f.code.value||"Mã lớp",f.site.value,f.course.value,f.pat.value,f.kg.value.split("-").reverse().join("/"),f.time.value,f.gv.value||"(chưa chọn)",f.tg.value||"(chưa chọn)"];
  if(!f.kg.value)return;document.getElementById("nb").value=(LT[f.course.value]||[]).length+" buổi (tự lấy từ Lộ trình)";const s=buildSessions(c).filter(x=>!x.off);
  document.getElementById("pv").innerHTML=`<p>Web tự tạo <b>${s.length} buổi</b>, dự kiến kết thúc <b>${fmt(s[s.length-1].date)}/${s[s.length-1].date.getFullYear()}</b>.</p><ol>`+s.slice(0,6).map(x=>`<li>${DN[(x.date.getDay()+6)%7]} ${fmt(x.date)} · Buổi ${x.n}: ${x.lesson}</li>`).join("")+`<li class="more">… và ${s.length-6} buổi tiếp theo</li></ol>`}
document.getElementById("frm").oninput=previewForm;previewForm();
document.getElementById("close").onclick=()=>document.getElementById("modal").classList.remove("show");
// ===== Trang GV/TG: đăng nhập + Lịch của tôi =====
var renderLogin=function(){document.getElementById("app").innerHTML=`<div class="login"><div class="lbox"><img class="lfull" src="img/logo-full.webp" alt="CTI HSK Việt Nam"><h2>Lịch giảng dạy</h2><p>Chọn tên để xem lịch của Thầy/Cô</p>
<div class="role"><button class="on">Giáo viên</button><button>Trợ giảng</button></div>
<label>Gõ để tìm tên<input id="lq" list="lnames" placeholder="vd: Khưu Minh Tiến" autocomplete="off"><datalist id="lnames"></datalist></label>
<button class="go">Xem lịch của tôi</button><small id="lerr"></small><small>Chuyên viên điều tiết đăng nhập bằng tài khoản quản trị để nhập lớp.</small></div></div>`}
var renderMine=function(name,role){
  const mine=[];for(const a of ALL)for(const s of a.s){if(s.date<TODAY)continue;if((role==="gv"?s.gv:s.tg)===name)mine.push(s);else if(role==="gv"&&s.subFor===name)mine.push({...s,givenAway:true})}
  mine.sort((a,b)=>a.date-b.date||parseInt(a.time)-parseInt(b.time));
  const end=new Date(TODAY);end.setDate(end.getDate()+13);
  const next=mine.filter(s=>s.date<=end);const byDay={};next.forEach(s=>(byDay[key(s.date)]=byDay[key(s.date)]||[]).push(s));
  const classes=ALL.filter(a=>(role==="gv"?a.c[6]:a.c[7])===name||(role==="gv"&&(()=>{const L=CHANGES[a.c[0]]||[];return L.length&&L[L.length-1].gv===name})()));
  const nx=next.find(s=>!s.off&&!s.givenAway&&!s.leave);
  document.getElementById("app").innerHTML=`
  <header><div class="brand"><div class="logo"><img src="img/logo-mark.png" alt="CTI HSK"></div><div><h1>Lịch của tôi</h1><p>${role==="gv"?"Giáo viên":"Trợ giảng"} · ${name}</p></div></div><div class="tabs"><button class="on">2 tuần tới</button><button>Cả khoá</button><button>Đăng xuất</button></div></header>
  <div class="mine">
   <div class="side">
    ${nx?`<div class="nextc"><small>BUỔI ${role==="gv"?"DẠY":"HỌC"} TIẾP THEO</small><h3>${DN[(nx.date.getDay()+6)%7]}, ${fmt(nx.date)}</h3><div class="big2">${nx.time}</div><div><b>${nx.code}</b> · ${nx.site}</div><div>Buổi ${nx.n}/${nx.total} · ${nx.lesson}</div><div class="muted">${role==="gv"?"Trợ giảng: "+nx.tg:"Giáo viên: "+nx.gv}</div></div>`:""}
    <h4>Lớp đang phụ trách (${classes.length})</h4>
    ${classes.map(a=>{const done=a.s.filter(s=>!s.off&&s.date<TODAY).length,tot=a.s.filter(s=>!s.off).length;return `<div class="cl" style="--c:${SITE_COLOR[a.c[1]]}"><b>${a.c[0]}</b><span>${a.c[1]} · ${a.c[3]==="VIP"?"Lớp VIP · lịch theo buổi":a.c[3].replace("CN",",CN").split("").join("-").replace("-,-C-N",",CN")+" · "+a.c[5]}</span><div class="bar"><i style="width:${Math.round(done/tot*100)}%"></i></div>${role==="gv"&&a.c[7]?`<span>Trợ giảng phụ trách: <b>${a.c[7]}</b></span>`:""}<small>Đã dạy ${done}/${tot} buổi · KT dự kiến ${fmt(a.s[a.s.length-1].date)}/${a.s[a.s.length-1].date.getFullYear()}</small></div>`}).join("")}
   </div>
   <div class="agenda"><h4>Lịch 2 tuần tới (${fmt(TODAY)} – ${fmt(end)})</h4>
    ${Object.entries(byDay).map(([k,list])=>{const d=list[0].date;const t=k===key(TODAY);return `<div class="day ${t?"t":""}"><div class="dl"><b>${fmt(d)}</b>${DN[(d.getDay()+6)%7]}${t?"<em>Hôm nay</em>":""}</div><div class="dr">${list.map(s=>`<div class="row ${s.givenAway?"away":""} ${role==="gv"?(s.off?"stopr":s.givenAway?"awr":s.leave?"pendr":""):""}" style="--c:${SITE_COLOR[s.site]}"><div class="tm">${s.time}</div><div><b>${s.code}</b> · ${s.site}<br>${role==="gv"&&s.off?`<span class="stopt">NGHỈ · ${HOLIDAYS[key(s.date)]||"Ngừng vận hành"}</span>`:role==="gv"&&s.givenAway?`<span class="awt">Thầy/Cô nghỉ · lớp vẫn học bình thường (có GV dạy thay)</span>`:role==="gv"&&s.leave?`<span class="pendt">ĐÃ XIN NGHỈ · chờ điều tiết duyệt</span>`:s.off?"NGHỈ · "+s.off:`Buổi ${s.n}/${s.total} · <span class="ls">${s.lesson}</span>`}${role==="gv"&&(s.off||s.givenAway||s.leave)?"":s.subFor?`<div class="tsub">Dạy thay cho ${s.subFor}</div>`:""}</div><div class="muted">${role==="gv"?"TG: "+s.tg:"GV: "+s.gv}</div></div>`).join("")}</div></div>`}).join("")}
   </div></div>`}

// ===== Dạy thay / đổi GV / lớp nghỉ =====
const tmin=t=>{const[h,m]=t.trim().split(":").map(Number);return h*60+(m||0)};
const overlap=(a,b)=>{const[a1,a2]=a.split("-").map(tmin),[b1,b2]=b.split("-").map(tmin);return a1<b2&&b1<a2};
function busy(gv,date,time,exceptCode){for(const a of ALL)for(const s of a.s)if(!s.off&&s.gv===gv&&key(s.date)===date&&s.code!==exceptCode&&overlap(s.time,time))return s;return null}
function findS(k){const[code,d]=k.split("|");for(const a of ALL)for(const s of a.s)if(s.code===code&&key(s.date)===d)return s}
function openSub(k){const s=findS(k);if(!s||s.off)return;const orig=s.subFor||s.gv;const d=key(s.date);
  const gvs=allGV().filter(g=>g!==orig).sort((a,b)=>a.localeCompare(b,"vi"));
  const free=gvs.filter(g=>!busy(g,d,s.time,s.code)),bz=gvs.filter(g=>busy(g,d,s.time,s.code));
  const m=document.getElementById("smodal");
  m.innerHTML=`<div class="sbox"><h2>Đổi giáo viên buổi học</h2>
  <div class="sinfo"><b>${s.code}</b> · ${s.site}<br>${DN[(s.date.getDay()+6)%7]}, ${fmt(s.date)}/${s.date.getFullYear()} · ${s.time}<br>Buổi ${s.n}/${s.total} · ${s.lesson}<br>GV phụ trách: <b>${orig}</b>${s.leave?`<div class="lvinfo">GV đã xin nghỉ lúc ${s.leave.at} · Lý do: ${s.leave.reason}</div>`:""}</div>
  <div class="opt"><label><input type="radio" name="kind" value="sub" checked> GV xin nghỉ, có GV <b>dạy thay buổi này</b></label>
  <label><input type="radio" name="kind" value="change"> <b>Đổi hẳn GV</b> từ buổi này đến hết khoá</label>
  <label><input type="radio" name="kind" value="off"> <b>Lớp nghỉ</b> buổi này (các buổi sau tự lùi 1 buổi)</label></div>
  <label class="f">Giáo viên dạy thay<select id="sgv">${free.map(g=>`<option ${SUBS[k]&&SUBS[k].gv===g?"selected":""}>${g}</option>`).join("")}<optgroup label="Đang có lớp trùng giờ">${bz.map(g=>`<option disabled>${g} – bận ${busy(g,d,s.time,s.code).code}</option>`).join("")}</optgroup></select><small>Web chỉ cho chọn GV đang rảnh ca ${s.time} ngày ${fmt(s.date)} (${free.length} GV rảnh, ${bz.length} GV bận).</small></label>
  <label class="f">Lý do<input id="srs" value="${SUBS[k]?SUBS[k].reason:s.leave?"GV xin nghỉ: "+s.leave.reason:"GV xin nghỉ phép"}"></label>
  <div class="btns">${SUBS[k]?'<button type="button" id="sdel">Huỷ dạy thay</button>':""}<button type="button" id="scl">Đóng</button><button class="save" id="ssv">Lưu thay đổi</button></div></div>`;
  m.classList.add("show");
  m.querySelectorAll("[name=kind]").forEach(r=>r.onchange=()=>{const off=m.querySelector("[name=kind]:checked").value==="off";m.querySelectorAll(".f").forEach(x=>x.style.display=off?"none":"")});
  document.getElementById("scl").onclick=()=>m.classList.remove("show");
  if(document.getElementById("sdel"))document.getElementById("sdel").onclick=()=>{delete SUBS[k];rebuild();m.classList.remove("show");render()};
  document.getElementById("ssv").onclick=()=>{const kind=m.querySelector("[name=kind]:checked").value,g=document.getElementById("sgv").value,r=document.getElementById("srs").value;
    if(kind==="sub")SUBS[k]={gv:g,reason:r};else if(kind==="change")(CHANGES[s.code]=CHANGES[s.code]||[]).push({from:d,gv:g});else CLASS_OFF[k]=r||"Lớp nghỉ";
    rebuild();m.classList.remove("show");render()};}

// ===== Thanh chuyển vai trò (chỉ có ở bản xem trước) =====
function demoBar(){const gvs=[...new Set(CLASSES.map(c=>c[6]))].sort((a,b)=>a.localeCompare(b,"vi")),tgs=[...new Set(CLASSES.map(c=>c[7]))].sort();
 const b=document.getElementById("demo");b.innerHTML=`<span><b>Bản xem trước</b> · dữ liệu 48 lớp HCM + lớp mẫu · GV mẫu: Nguyễn Văn A · Xem với vai trò:</span>
 <button data-r="admin" class="${state.role==="admin"?"on":""}">Điều tiết (xem + sửa)</button>
 <select id="dgv" class="${state.role==="gv"?"on":""}"><option value="">Chọn tên giáo viên để xem lịch…</option>${gvs.map(g=>`<option ${state.role==="gv"&&state.name===g?"selected":""}>${g}</option>`).join("")}</select>
 <select id="dtg" class="${state.role==="tg"?"on":""}"><option value="">Chọn tên trợ giảng để xem lịch…</option>${tgs.map(g=>`<option ${state.role==="tg"&&state.name===g?"selected":""}>${g}</option>`).join("")}</select>
 <button data-r="login" class="${state.role==="login"?"on":""}">Trang đăng nhập</button>`;
 b.querySelectorAll("[data-r]").forEach(x=>x.onclick=()=>go(x.dataset.r));
 b.querySelector("#dgv").onchange=e=>e.target.value&&go("gv",e.target.value);b.querySelector("#dtg").onchange=e=>e.target.value&&go("tg",e.target.value);}
function go(r,n){state.role=r;state.name=n;state.mineTab='lich';render();demoBar();window.scrollTo(0,0)}

// ===== Công (buổi chính + dạy thay) =====
const MONTHS=(()=>{const r=[];for(let i=2;i>=0;i--){const d=new Date(TODAY.getFullYear(),TODAY.getMonth()-i,1);r.push([d.getFullYear(),d.getMonth()+1])}return r})();
const mlabel=(y,m)=>`Tháng ${m}/${y}`;
function cong(gv,y,m){const r={main:0,sub:0,away:0,byClass:{},detail:[]};
  for(const a of ALL)for(const s of a.s){if(s.off||s.date.getFullYear()!==y||s.date.getMonth()+1!==m||s.date>TODAY)continue;
    if(s.gv===gv){const t=s.subFor?"sub":"main";r[t]++;const b=r.byClass[s.code]=r.byClass[s.code]||{main:0,sub:0};b[t]++;r.detail.push({s,t})}
    else if(s.subFor===gv){r.away++;r.detail.push({s,t:"away"})}}
  r.detail.sort((x,y)=>x.s.date-y.s.date||parseInt(x.s.time)-parseInt(y.s.time));return r}
function congOpen(y,m){if(CONG_WIN.extra[y+"-"+m])return true;const ny=m===12?y+1:y,nm=m===12?1:m+1;const f=new Date(ny,nm-1,CONG_WIN.from),t=new Date(ny,nm-1,CONG_WIN.to,23,59);return TODAY>=f&&TODAY<=t}
function winPast(y,m){const ny=m===12?y+1:y,nm=m===12?1:m+1;return TODAY>new Date(ny,nm-1,CONG_WIN.to,23,59)}
function winText(y,m){const ny=m===12?y+1:y,nm=m===12?1:m+1;return `${String(CONG_WIN.from).padStart(2,"0")}/${String(nm).padStart(2,"0")} – ${String(CONG_WIN.to).padStart(2,"0")}/${String(nm).padStart(2,"0")}/${ny}`}
let allGV=()=>[...new Set(CLASSES.map(c=>c[6]).concat(Object.values(SUBS).map(x=>x.gv)))].sort((a,b)=>a.localeCompare(b,"vi"));
state.payM=state.payM||(()=>{const d=new Date(TODAY.getFullYear(),TODAY.getMonth()-1,1);return d.getFullYear()+"-"+(d.getMonth()+1)})();
// 22/12 (Thầy): chấm công thêm cột Khu vực (Hồ Chí Minh / Hà Nội / Online). GV dạy nhiều khu vực trong tháng -> mỗi khu vực 1 dòng, lọc theo khu vực vẫn cộng đúng. Lớp VIP/DN: khu vực theo mã lớp (O. = Online, có HN = Hà Nội, còn lại Hồ Chí Minh).
const KV_LABEL={HCM:"Hồ Chí Minh",HN:"Hà Nội",ONL:"Online"};
function kvOf(code){const k=String(code||"").replace(/ \([^()]*giờ\)$/,"");const c=CLASSES.find(x=>x[0]===k);const r=c?REGION[c[1]]:"";if(r==="HCM"||r==="HN"||r==="ONL")return r;if(/^O\./i.test(k))return "ONL";if(/(^|[-.\s])HN([-.\s]|$)/i.test(k))return "HN";return "HCM"}
function siteOf(code){const k=String(code||"").replace(/ \([^()]*giờ\)$/,"");const c=CLASSES.find(x=>x[0]===k);return c?c[1]:""}
function payRows(){const[y,m]=state.payM.split("-").map(Number);const out=[];allGV().forEach(g=>{const c=cong(g,y,m);if(c.main+c.sub+c.away<=0)return;
 const kvs=[...new Set(c.detail.map(d=>kvOf(d.s.code)))].sort((a,b)=>["HCM","HN","ONL"].indexOf(a)-["HCM","HN","ONL"].indexOf(b));
 kvs.forEach(kv=>{const det=c.detail.filter(d=>kvOf(d.s.code)===kv);const cc={main:det.filter(d=>d.t==="main").length,sub:det.filter(d=>d.t==="sub").length,away:det.filter(d=>d.t==="away").length,detail:det,byClass:{}};
  Object.keys(c.byClass).forEach(k=>{if(kvOf(k)===kv)cc.byClass[k]=c.byClass[k]});
  const site=[...new Set(det.map(d=>siteOf(d.s.code)).filter(Boolean))].join(", ");
  out.push({g,kv,kvl:KV_LABEL[kv],site,c:cc})})});
 return out.filter(r=>!state.region||(KV_LABEL[state.region]?r.kv===state.region:r.c.detail.some(d=>REGION[siteOf(d.s.code)]===state.region)))}
function renderPay(){const[y,m]=state.payM.split("-").map(Number);const rows=payRows();const partial=y===TODAY.getFullYear()&&m===TODAY.getMonth()+1;
 const tot=rows.reduce((t,r)=>[t[0]+r.c.main,t[1]+r.c.sub,t[2]+r.c.away],[0,0,0]);
 return `<div class="bar2"><div class="nav"><span>Bảng chấm công giáo viên</span><select id="pm">${MONTHS.map(([yy,mm])=>`<option value="${yy}-${mm}" ${state.payM===yy+"-"+mm?"selected":""}>${mlabel(yy,mm)}</option>`).join("")}</select>${partial?'<span class="muted">tạm tính đến hôm nay</span>':""}</div>
 <div class="filters"><button id="cp" class="pbtn">Sao chép bảng</button><button id="xs" class="pbtn dk">Xuất ra trang tính</button></div></div>
 <div class="paywrap"><div class="psum"><div><b>${rows.length}</b>giáo viên có công</div><div><b>${tot[0]}</b>buổi dạy chính</div><div><b>${tot[1]}</b>buổi dạy thay</div><div><b>${tot[0]+tot[1]}</b>tổng buổi</div><div><b class="${tot[2]?"noc":""}">${tot[2]}</b>buổi GV nghỉ (có GV dạy thay)</div>
 <div class="win"><b>Mở cho GV xem công</b>Công tháng trước mở từ ngày <input id="wf" type="number" min="1" max="28" value="${CONG_WIN.from}"> đến ngày <input id="wt" type="number" min="1" max="28" value="${CONG_WIN.to}"> hằng tháng.<br>${mlabel(y,m)}: GV xem được ${winText(y,m)} · <label class="ck"><input type="checkbox" id="wx" ${CONG_WIN.extra[y+"-"+m]?"checked":""}> mở thêm ngay</label> · hiện <b class="${congOpen(y,m)?"okc":"noc"}">${congOpen(y,m)?"ĐANG MỞ":"ĐANG ĐÓNG"}</b></div></div>
 <div id="xsmsg"></div>
 <table class="tbl pay"><thead><tr><th>STT</th><th>Giáo viên</th><th>Khu vực</th><th>Cơ sở</th><th class="r">Buổi dạy chính</th><th class="r">Buổi dạy thay</th><th class="r">Buổi nghỉ<small>(có GV thay)</small></th><th class="r">Tổng buổi</th><th>Chi tiết theo lớp</th></tr></thead><tbody>
 ${rows.map((r,i)=>`<tr><td>${i+1}</td><td><b>${r.g}</b></td><td>${r.kvl}</td><td>${r.site||"—"}</td><td class="r">${r.c.main}</td><td class="r">${r.c.sub?`<span class="subn">${r.c.sub}</span>`:0}</td><td class="r">${r.c.away?`<b class="noc">${r.c.away}</b>`:0}</td><td class="r"><b>${r.c.main+r.c.sub}</b></td><td class="dt">${payDetail(r.c,"\u0001").split("\u0001").map(x=>`<span class="nwi">${x}</span>`).join(" · ")}</td></tr>`).join("")}
 </tbody></table></div>`}
// 21/12: chi tiết theo lớp kèm buổi GV nghỉ có người thay
function payDetail(c,sep){const nghi={};c.detail.forEach(({s,t})=>{if(t==="away")nghi[s.code]=(nghi[s.code]||0)+1});const ks=[...new Set(Object.keys(c.byClass).concat(Object.keys(nghi)))];
 return ks.map(k=>{const v=c.byClass[k]||{main:0,sub:0},code=k.replace(/ \(.*giờ\)$/,"");return `${k}: ${[v.main?`${v.main}`:"",v.sub?`${v.sub} thay`:""].filter(Boolean).join(" + ")||"0"}${nghi[k]||nghi[code]?` · nghỉ ${nghi[k]||nghi[code]}`:""}`}).filter((x,i,a)=>a.indexOf(x)===i).join(sep)}
function payTSV(){const[y,m]=state.payM.split("-").map(Number);return [["STT","Giáo viên","Khu vực","Cơ sở","Buổi dạy chính","Buổi dạy thay","Buổi nghỉ (có GV thay)","Tổng buổi","Chi tiết theo lớp"].join("\t")].concat(payRows().map((r,i)=>[i+1,r.g,r.kvl,r.site,r.c.main,r.c.sub,r.c.away,r.c.main+r.c.sub,payDetail(r.c,"; ")].join("\t"))).join("\n")}
function bindPay(){const g=id=>document.getElementById(id);
 g("pm").onchange=e=>{state.payM=e.target.value;render()};
 g("wf").onchange=e=>{CONG_WIN.from=+e.target.value||1;render()};g("wt").onchange=e=>{CONG_WIN.to=+e.target.value||5;render()};
 g("wx").onchange=e=>{CONG_WIN.extra[state.payM]=e.target.checked;render()};
 g("cp").onclick=async()=>{try{await navigator.clipboard.writeText(payTSV());g("cp").textContent="Đã sao chép ✓ – dán vào Google Sheet"}catch(e){g("cp").textContent="Trình duyệt chặn sao chép"}};
 g("xs").onclick=()=>congExport();}
// 19/12: ghi công tháng vào Sheet nhật ký (trang "Công T<m>-<y>") để có trong bản sao lưu Excel
function congRowsForSheet(){const[y,m]=state.payM.split("-").map(Number);const rows=payRows();const DNV=["CN","T2","T3","T4","T5","T6","T7"];
 const site=code=>{const c=CLASSES.find(x=>x[0]===code);return c?c[1]:""};
 const sum=rows.map((r,i)=>[i+1,r.g,r.site,r.c.main,r.c.sub,r.c.main+r.c.sub,payDetail(r.c,"; "),r.c.away,r.kvl]);
 const det=[];rows.forEach(r=>r.c.detail.forEach(({s,t})=>{const d=s.date;det.push([`${String(d.getDate()).padStart(2,"0")}/${String(d.getMonth()+1).padStart(2,"0")}/${d.getFullYear()}`,DNV[d.getDay()],r.g,s.code,site(s.code),s.time||"",s.n||"",s.lesson||"",t==="away"?"Nghỉ (có GV thay)":t==="sub"?"Dạy thay":"Dạy chính",t==="away"?"GV dạy thay: "+s.gv:t==="sub"&&s.subFor?"Thay cho "+s.subFor:"",r.kvl])}));
 det.sort((a,b)=>{const p=x=>x[0].split("/").reverse().join("");return p(a).localeCompare(p(b))||a[2].localeCompare(b[2],"vi")||String(a[5]).localeCompare(String(b[5]))});
 return {y,m,sum,det,v:2}}
async function congExport(){const g=id=>document.getElementById(id),box=g("xsmsg"),btn=g("xs");const x=congRowsForSheet();
 if(typeof api!=="function"||typeof SES==="undefined"||!SES||SES.role!=="admin"){box.innerHTML=`<div class="note">Bản xem trước: trên web thật, nút này ghi trang tính <b>"Công T${x.m}-${x.y}"</b> vào Google Sheet nhật ký (${x.sum.length} giáo viên, ${x.det.length} buổi chi tiết).</div>`;return}
 btn.disabled=true;btn.textContent="Đang ghi vào Sheet…";
 try{const r=await api("congExport",{t:SES.t,x});if(!r.ok)throw new Error(r.err==="action"?"Apps Script chưa có chức năng xuất công (cần dán mã mới + Phiên bản mới)":r.err||"lỗi");
  box.innerHTML=`<div class="note okn">Đã ghi trang <b>"${r.sheet}"</b> trong Google Sheet nhật ký: ${x.sum.length} giáo viên, ${x.det.length} buổi. Bản sao lưu Excel đêm nay sẽ có trang này.</div>`;btn.textContent="Đã xuất ✓ (bấm lại để cập nhật)"}
 catch(e){box.innerHTML=`<div class="note" style="background:#fdecea;color:#9c1c13">Chưa ghi được: ${String(e.message||e).replace(/</g,"&lt;")}</div>`;btn.textContent="Xuất ra trang tính"}
 finally{btn.disabled=false}}
// ===== Phản hồi của TG =====
function renderFb(){return `<div class="paywrap"><h3 class="ttl">Phản hồi từ trợ giảng</h3>${FEEDBACK.length?FEEDBACK.map((f,i)=>`<div class="fb ${f.done?"done":""}"><div class="fbh"><span class="ftag ${f.type==="stop"?"stop":"gv"}">${f.type==="stop"?"Lớp ngừng vận hành":"Phản hồi về giáo viên"}</span><b>${f.code}</b>${f.gv?` · GV ${f.gv}`:""} · gửi bởi TG ${f.tg} · ${f.at}</div><div class="fbb">${f.text.replace(/</g,"&lt;")}</div>${f.type==="stop"&&f.from?`<div class="muted">Ngừng từ ngày ${f.from}</div>`:""}<div class="fba">${f.done?`<span class="okc">Đã xử lý</span>`:`<button data-i="${i}" class="pbtn dk fdone">Đánh dấu đã xử lý</button>`}${f.type==="stop"&&!f.done?`<button data-i="${i}" class="pbtn fstop">Dừng lớp từ ngày này</button>`:""}</div></div>`).join(""):`<div class="empty"><b>Chưa có phản hồi nào</b><p>Khi trợ giảng gửi phản hồi về giáo viên hoặc báo lớp ngừng vận hành, phản hồi sẽ hiện ở đây.</p></div>`}</div>`}
function bindFb(){document.querySelectorAll(".fdone").forEach(b=>b.onclick=()=>{FEEDBACK[b.dataset.i].done=true;render()});
 document.querySelectorAll(".fstop").forEach(b=>b.onclick=()=>{const f=FEEDBACK[b.dataset.i];const c=CLASSES.find(x=>x[0]===f.code);if(c){const fr=f.fromKey;for(const a of ALL)if(a.c===c)for(const s of a.s)if(key(s.date)>=fr)CLASS_OFF[c[0]+"|"+key(s.date)]="Lớp ngừng vận hành";}f.done=true;rebuild();render()})}
// ===== Trang GV / TG =====
function renderMine2(name,role){state.mineTab=state.mineTab||"lich";
 renderMine(name,role);
 if(role==="gv"&&state.gvInfo){const p=document.querySelector("header .brand p");if(p)p.innerHTML+=` · ${state.gvInfo.site||""}`}
 if(!document.querySelector(".mine .cl")&&!document.querySelector(".mine .row")){const sd=document.querySelector(".mine .side");if(sd)sd.insertAdjacentHTML("beforeend",'<div class="nolop">Thầy/Cô có trong Danh sách GV của Sổ tay nhưng hiện chưa được xếp lớp nào trong lịch. Khi điều tiết xếp lớp hoặc dạy thay, lịch sẽ tự hiện ở đây.</div>')}
 const tabs=document.querySelector("header .tabs");
 tabs.innerHTML=`<button data-t="lich" class="${state.mineTab==="lich"?"on":""}">Lịch của tôi</button>${role==="gv"?`<button data-t="nghi" class="${state.mineTab==="nghi"?"on":""}">Xin nghỉ${myLeaves(name).filter(x=>x.pending).length?` <span class="bdg">${myLeaves(name).filter(x=>x.pending).length}</span>`:""}</button>`:""}<button data-t="${role==="gv"?"cong":"fb"}" class="${state.mineTab===(role==="gv"?"cong":"fb")?"on":""}">${role==="gv"?"Công của tôi":"Gửi phản hồi"}</button><button id="out">Đăng xuất</button>`;
 tabs.querySelectorAll("[data-t]").forEach(b=>b.onclick=()=>{state.mineTab=b.dataset.t;render()});document.getElementById("out").onclick=()=>go("login");
 if(state.mineTab==="cong")document.querySelector(".mine").outerHTML=renderMyCong(name);
 if(state.mineTab==="nghi"){document.querySelector(".mine").outerHTML=renderLeave(name);bindLeave(name)}
 if(state.mineTab==="fb"){document.querySelector(".mine").outerHTML=renderTgFb(name);bindTgFb(name)}}
function renderMyCong(gv){return `<div class="paywrap"><h3 class="ttl">Công của tôi</h3><p class="muted">Công tháng trước được mở xem từ ngày ${CONG_WIN.from} đến ngày ${CONG_WIN.to} hằng tháng. Ngoài khung này, công được ẩn.</p>
 ${MONTHS.map(([y,m])=>{const open=congOpen(y,m);if(!open)return `<div class="cmon lock"><b>${mlabel(y,m)}</b><span>🔒 ${winPast(y,m)?`Đã hết thời gian xem (mở ${winText(y,m)}). Cần xem lại, Thầy/Cô liên hệ điều tiết.`:`Chưa đến thời gian xem. Mở từ ${winText(y,m)}.`}</span></div>`;
  const c=cong(gv,y,m);return `<div class="cmon"><div class="cmh"><b>${mlabel(y,m)}</b><span class="okc">Đang mở xem</span></div><div class="psum"><div><b>${c.main}</b>buổi dạy chính</div><div><b>${c.sub}</b>buổi dạy thay</div><div><b>${c.main+c.sub}</b>tổng buổi tính công</div><div><b>${c.away}</b>buổi nghỉ</div><div><b>${new Set(c.detail.filter(d=>d.t==="away").map(d=>key(d.s.date))).size}</b>ngày nghỉ</div></div>
  <table class="tbl"><thead><tr><th>Ngày</th><th>Lớp</th><th>Ca</th><th>Buổi</th><th>Loại</th></tr></thead><tbody>${c.detail.map(({s,t})=>`<tr class="${t==="away"?"awayr":""}"><td>${DN[(s.date.getDay()+6)%7]} ${fmt(s.date)}</td><td>${s.code}</td><td>${s.time}</td><td>Buổi ${s.n} · ${s.lesson}</td><td>${t==="main"?"Dạy chính":t==="sub"?`<span class="subn">Dạy thay cho ${s.subFor}</span>`:"Nghỉ"}</td></tr>`).join("")}</tbody></table></div>`}).join("")}</div>`}
function renderTgFb(tg){const cls=CLASSES.filter(c=>c[7]===tg);const mine=FEEDBACK.filter(f=>f.tg===tg);
 return `<div class="paywrap"><h3 class="ttl">Gửi phản hồi cho điều tiết</h3><form id="tf" class="tform" onsubmit="return false">
 <label>Loại phản hồi<select id="tt"><option value="gv">Phản hồi về giáo viên</option><option value="stop">Lớp ngừng vận hành</option></select></label>
 <label>Lớp<select id="tc">${cls.map(c=>`<option value="${c[0]}">${c[0]} · GV ${c[6]}</option>`).join("")}</select></label>
 <label id="tdl" style="display:none">Ngừng từ ngày<input type="date" id="td" value="${key(TODAY)}"></label>
 <label class="wide">Nội dung<textarea id="tx" rows="4" placeholder="Ghi rõ sự việc, buổi nào, ngày nào…"></textarea></label>
 <div class="btns wide"><button class="save" id="ts">Gửi phản hồi</button></div><div id="tmsg" class="wide"></div></form>
 ${mine.length?`<h4>Đã gửi (${mine.length})</h4>`+mine.map(f=>`<div class="fb ${f.done?"done":""}"><div class="fbh"><span class="ftag ${f.type==="stop"?"stop":"gv"}">${f.type==="stop"?"Lớp ngừng vận hành":"Về giáo viên"}</span><b>${f.code}</b> · ${f.at} · ${f.done?'<span class="okc">Điều tiết đã xử lý</span>':"Đang chờ xử lý"}</div><div class="fbb">${f.text.replace(/</g,"&lt;")}</div></div>`).join(""):""}</div>`}
function bindTgFb(tg){const g=id=>document.getElementById(id);g("tt").onchange=()=>g("tdl").style.display=g("tt").value==="stop"?"":"none";
 g("ts").onclick=()=>{const tx=g("tx").value.trim();if(!tx){g("tmsg").innerHTML='<span class="noc">Thầy/Cô ghi nội dung giúp em.</span>';return}
  const c=CLASSES.find(x=>x[0]===g("tc").value);const now=new Date();const td=g("td").value;
  FEEDBACK.unshift({type:g("tt").value,code:c[0],gv:c[6],tg,text:tx,at:`${fmt(TODAY)} ${String(now.getHours()).padStart(2,"0")}:${String(now.getMinutes()).padStart(2,"0")}`,from:td.split("-").reverse().join("/"),fromKey:td});render();}}
// ===== Đăng nhập 3 vai trò =====
function renderLogin2(){state.lr=state.lr||"gv";const r=state.lr;
 document.getElementById("app").innerHTML=`<div class="login"><div class="lbox"><img class="lfull" src="img/logo-full.webp" alt="CTI HSK Việt Nam"><h2>Lịch giảng dạy</h2><p>${r==="admin"?"Đăng nhập tài khoản điều tiết":"Đăng nhập để xem lịch của Thầy/Cô"}</p>
 <div class="role"><button data-lr="gv" class="${r==="gv"?"on":""}">Giáo viên</button><button data-lr="tg" class="${r==="tg"?"on":""}">Trợ giảng</button><button data-lr="admin" class="${r==="admin"?"on":""}">Điều tiết</button></div>
 ${r==="admin"?`<label>Tài khoản<input id="l1" placeholder="Tài khoản điều tiết"></label><label>Mật khẩu<input id="l2" type="password" placeholder="Mật khẩu"></label>`:
 `<label>Họ và tên<input id="l1" list="lnames" autocomplete="off" placeholder="${r==="gv"?"Gõ để tìm, vd: Khưu Minh Tiến":"Gõ để tìm, vd: LoanNMH"}"><datalist id="lnames">${(r==="gv"?[...new Set(ROSTER.map(x=>x[0]).concat(DEMO_GV))]:[...new Set(CLASSES.map(c=>c[7]))]).sort((a,b)=>a.localeCompare(b,"vi")).map(n=>`<option value="${n}">`).join("")}</datalist></label>${r==="gv"?`<label>Email đã đăng ký với trung tâm<input id="l2" type="email" placeholder="vd: tengiaovien@gmail.com"></label>`:""}`}
 <button class="go">${r==="admin"?"Vào lịch tổng":"Xem lịch của tôi"}</button><small id="lerr" class="noc"></small>
 ${r==="gv"?`<small>Họ tên và email được đối chiếu với trang <b>Danh sách GV</b> của Sổ tay giáo viên (${ROSTER.length} người). Bản xem trước chỉ giữ mã băm của email, không lưu email thật. GV mẫu Nguyễn Văn A vào bằng email bất kỳ.</small>`:""}</div></div>`;
 document.querySelectorAll("[data-lr]").forEach(b=>b.onclick=()=>{state.lr=b.dataset.lr;renderLogin2()});
 document.querySelector(".go").onclick=()=>{const v1=document.getElementById("l1").value.trim(),e2=document.getElementById("l2"),err=document.getElementById("lerr");
  if(r==="admin"){if(!v1||!e2.value){err.textContent="Nhập tài khoản và mật khẩu.";return}return go("admin")}
  if(r==="tg"){const names=[...new Set(CLASSES.map(c=>c[7]))];if(!names.includes(v1)){err.textContent="Không tìm thấy tên này, Thầy/Cô chọn lại trong danh sách giúp em.";return}state.gvInfo=null;return go(r,v1)}
  const em=e2.value.trim();if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)){err.textContent="Email chưa đúng, Thầy/Cô kiểm tra lại giúp em.";return}
  if(DEMO_GV.some(n=>nk(n)===nk(v1))){state.gvInfo={code:"HSK000",site:"GV mẫu"};return go("gv",DEMO_GV[0])}
  const rows=ROSTER.filter(x=>nk(x[0])===nk(v1));if(!rows.length){err.textContent="Tên này chưa có trong Danh sách GV của Sổ tay. Thầy/Cô kiểm tra lại họ tên, hoặc báo Phòng Đào tạo bổ sung.";return}
  rhash(v1,em).then(h=>{const row=rows.find(x=>x[3]===h);if(!row){err.textContent="Email không khớp với email đã đăng ký trong Danh sách GV. Thầy/Cô dùng email đã đăng nhập Sổ tay giáo viên.";return}
   state.gvInfo={code:row[1],site:row[2]};const cn=[...new Set(CLASSES.map(c=>c[6]).concat(Object.values(SUBS).map(x=>x.gv)))].find(n=>nk(n)===nk(row[0]));go("gv",cn||row[0])})}}
const DEMO_GV=["Nguyễn Văn A"];
const nk=s=>s.normalize("NFD").toLowerCase().replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d").trim().replace(/\s+/g," ");
async function rhash(n,e){const b=await crypto.subtle.digest("SHA-256",new TextEncoder().encode("cti-lgd|"+nk(n)+"|"+e.trim().toLowerCase()));return [...new Uint8Array(b)].slice(0,8).map(x=>x.toString(16).padStart(2,"0")).join("")}


// ===== GV xin nghỉ =====
function pendingLeaves(){return Object.keys(LEAVE).map(k=>findS(k)).filter(s=>s&&s.leave&&s.date>=TODAY).sort((a,b)=>a.date-b.date)}
function myLeaves(gv){return Object.entries(LEAVE).filter(([k,v])=>v.gv===gv).map(([k,v])=>{const s=findS(k);return {k,v,s,pending:!!(s&&s.leave)}}).filter(x=>x.s).sort((a,b)=>a.s.date-b.s.date)}
function renderLeave(gv){const end=new Date(TODAY);end.setDate(end.getDate()+45);
 const up=[];for(const a of ALL)for(const s of a.s){if(s.date<TODAY||s.date>end||s.off||s.gv!==gv)continue;const k=s.code+"|"+key(s.date);if(LEAVE[k])continue;up.push(s)}
 up.sort((a,b)=>a.date-b.date||parseInt(a.time)-parseInt(b.time));const L=myLeaves(gv);
 return `<div class="paywrap"><h3 class="ttl">Xin nghỉ</h3><p class="muted">Chọn buổi Thầy/Cô cần nghỉ và ghi lý do. Điều tiết sẽ thấy ô buổi đó chuyển đỏ trên lịch tổng để sắp xếp. Khi đã có người thay, trạng thái bên dưới tự cập nhật.</p>
 <form class="tgf" onsubmit="return false"><label class="wide">Buổi xin nghỉ<select id="lvs">${up.length?up.map(s=>`<option value="${s.code}|${key(s.date)}">${DN[(s.date.getDay()+6)%7]} ${fmt(s.date)} · ${s.time} · ${s.code} · Buổi ${s.n}/${s.total}</option>`).join(""):'<option value="">Không có buổi nào trong 45 ngày tới</option>'}</select></label>
 <label class="wide">Lý do<textarea id="lvr" rows="3" placeholder="vd: Việc gia đình, đi khám sức khoẻ…"></textarea></label>
 <div class="btns wide"><button class="save" id="lvb">Gửi đơn xin nghỉ</button></div><div id="lvm" class="wide"></div></form>
 ${L.length?`<h4>Đơn đã gửi (${L.length})</h4>`+L.map(x=>`<div class="fb ${x.pending?"":"done"}"><div class="fbh"><span class="ftag ${x.pending?"stop":"gv"}">${x.pending?"Chờ xếp dạy thay":x.s.off?"Lớp nghỉ buổi này":"Đã duyệt nghỉ"}</span><b>${x.s.code}</b> · ${DN[(x.s.date.getDay()+6)%7]} ${fmt(x.s.date)} · ${x.s.time} · gửi ${x.v.at}${x.pending?` <button class="lvx" data-k="${x.k}">Huỷ đơn</button>`:""}</div><div class="fbb">${x.v.reason.replace(/</g,"&lt;")}</div></div>`).join(""):""}</div>`}
function bindLeave(gv){const g=id=>document.getElementById(id);
 g("lvb").onclick=()=>{const k=g("lvs").value,r=g("lvr").value.trim();if(!k)return;if(!r){g("lvm").innerHTML='<span class="noc">Thầy/Cô ghi lý do giúp em.</span>';return}
  const now=new Date();LEAVE[k]={gv,reason:r,at:`${fmt(TODAY)} ${String(now.getHours()).padStart(2,"0")}:${String(now.getMinutes()).padStart(2,"0")}`};rebuild();render()};
 document.querySelectorAll(".lvx").forEach(b=>b.onclick=()=>{delete LEAVE[b.dataset.k];rebuild();render()})}
// ===== Nhúng vào Sổ tay (bản review tích hợp) =====
if(window.EMBED){const dm=document.getElementById("demo");if(dm)dm.remove();demoBar=function(){};
 const st=document.createElement("style");st.textContent="#out,#aout{display:none!important}"+(EMBED.role==="admin"?".role{display:none!important}":"");document.head.appendChild(st);
 if(EMBED.role==="gv"){const all=[...new Set(CLASSES.map(c=>c[6]).concat(Object.values(SUBS).map(x=>x.gv)).concat(Object.values(LEAVE).map(x=>x.gv)))];
  state.gvInfo=EMBED.info||null;state.role="gv";state.name=all.find(n=>nk(n)===nk(EMBED.name))||EMBED.name;state.mineTab=EMBED.tab||"lich";render()}
 else{state.role="login";state.lr="admin";render()}}
// ===== 11/12: khu vực HN + Online, xin nghỉ chọn ngày + nhiều ca, gợi ý GV dạy thay =====
Object.assign(REGION,{"Cầu Giấy":"HN","Mỏ - Địa chất":"HN","Láng":"HN","Từ Liêm":"HN","Thái Hà":"HN","Bách Kinh Xây":"HN","Hà Đông":"HN","Hà Đông - NVL":"HN","Online":"ONL"});
Object.assign(SITE_COLOR,{"Cầu Giấy":"#c0392b","Mỏ - Địa chất":"#6d4c41","Láng":"#00838f","Từ Liêm":"#5e35b1","Thái Hà":"#d81b60","Bách Kinh Xây":"#546e7a","Hà Đông":"#ef6c00","Hà Đông - NVL":"#ef6c00","Online":"#1565c0"});
// 21/12 (Thầy): Lớp VIP và Lớp doanh nghiệp là 2 mục riêng, không thuộc cơ sở nào (màu tránh đỏ/vàng/xanh lá)
Object.assign(REGION,{"Lớp VIP":"VIP","Lớp doanh nghiệp":"DN"});Object.assign(SITE_COLOR,{"Lớp VIP":"#1a237e","Lớp doanh nghiệp":"#212121"});REGIONS.push(["VIP","Lớp VIP"],["DN","Lớp doanh nghiệp"]);
const clsOf=code=>CLASSES.find(c=>c[0]===code);
const patTxt=p=>"T"+String(p||"").replace("CN",",CN").split("").filter(x=>x!==",").join(",").replace("C,N","CN");
const esc2=x=>String(x==null?"":x).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
renderLeave=function(gv){const end=new Date(TODAY);end.setDate(end.getDate()+45);
 const up=[];for(const a of ALL)for(const s of a.s){if(s.date<TODAY||s.date>end||s.off||s.gv!==gv)continue;up.push(s)}
 up.sort((a,b)=>a.date-b.date||tmin(a.time.split("-")[0])-tmin(b.time.split("-")[0]));
 const days=[...new Set(up.map(s=>key(s.date)))];
 if(!state.lvd||!days.includes(state.lvd))state.lvd=days.find(k=>up.some(s=>key(s.date)===k&&!LEAVE[s.code+"|"+k]))||days[0]||"";
 const onDay=up.filter(s=>key(s.date)===state.lvd);const L=myLeaves(gv);
 const dd=k=>{const[y,m,d]=k.split("-").map(Number);const x=new Date(y,m-1,d);return DN[(x.getDay()+6)%7]+" "+fmt(x)};
 return `<div class="paywrap lvwrap"><h3 class="ttl">Xin nghỉ</h3><p class="muted">Chọn ngày nghỉ, tích các ca/lớp Thầy/Cô cần nghỉ trong ngày đó (dạy 2 ca liên tục thì tích cả 2) và ghi lý do. Điều tiết sẽ thấy các ô đó chuyển vàng trên lịch tổng để sắp xếp.</p>
 <form class="tgf" onsubmit="return false">
 <label>Ngày nghỉ<input type="date" id="lvd" value="${state.lvd}" min="${key(TODAY)}" max="${key(end)}"></label>
 <div class="wide lvdays">${days.slice(0,10).map(k=>`<button type="button" class="lvday ${k===state.lvd?"on":""}" data-d="${k}">${dd(k)}</button>`).join("")}</div>
 <div class="wide"><div class="lvh">Lớp và ca dạy ngày ${state.lvd?dd(state.lvd):"–"}</div>${onDay.length?onDay.map(s=>{const k=s.code+"|"+key(s.date),c=clsOf(s.code)||[],had=LEAVE[k];return `<label class="lvca ${had?"had":""}"><input type="checkbox" value="${k}" ${had?"disabled checked":""}><span><b>${s.code}</b> · ${s.time} · ${patTxt(c[3])} · ${esc2(s.site)}<br><small>Buổi ${s.n}/${s.total} · ${esc2(s.lesson)}${had?" · đã gửi đơn":""}${s.subFor?" · buổi dạy thay cho "+esc2(s.subFor):""}</small></span></label>`}).join(""):'<p class="muted">Ngày này Thầy/Cô không có buổi dạy nào.</p>'}</div>
 <label class="wide">Lý do nghỉ<textarea id="lvr" rows="3" placeholder="vd: Việc gia đình, đi khám sức khoẻ…">${esc2(state.lvr||"")}</textarea></label>
 <div class="btns wide"><button class="save" id="lvb">Gửi đơn xin nghỉ</button></div><div id="lvm" class="wide"></div></form>
 ${L.length?`<h4>Đơn đã gửi (${L.length})</h4>`+L.map(x=>`<div class="fb ${x.pending?"":"done"}"><div class="fbh"><span class="ftag ${x.pending?"lvp":x.s.off?"lvo":"lvs"}">${x.pending?"Đã xin nghỉ · chờ điều tiết duyệt":x.s.off?"Đã duyệt · Ngừng vận hành":"Đã duyệt · có GV dạy thay"}</span><b>${x.s.code}</b> · ${DN[(x.s.date.getDay()+6)%7]} ${fmt(x.s.date)}/${x.s.date.getFullYear()} · ${x.s.time} · gửi ${x.v.at}${x.pending?` <button class="lvx" data-k="${x.k}">Huỷ đơn</button>`:""}</div><div class="fbb">${esc2(x.v.reason)}</div></div>`).join(""):""}</div>`};
bindLeave=function(gv){const g=id=>document.getElementById(id);
 const keep=()=>{state.lvr=g("lvr").value};
 g("lvd").onchange=e=>{keep();state.lvd=e.target.value;render()};
 document.querySelectorAll(".lvday").forEach(b=>b.onclick=()=>{keep();state.lvd=b.dataset.d;render()});
 g("lvb").onclick=()=>{const ks=[...document.querySelectorAll(".lvca input:checked:not(:disabled)")].map(i=>i.value),r=g("lvr").value.trim();
  if(!ks.length){g("lvm").innerHTML='<span class="noc">Thầy/Cô tích ít nhất một ca cần nghỉ giúp em.</span>';return}
  if(!r){g("lvm").innerHTML='<span class="noc">Thầy/Cô ghi lý do giúp em.</span>';return}
  const now=new Date(),at=`${fmt(TODAY)} ${String(now.getHours()).padStart(2,"0")}:${String(now.getMinutes()).padStart(2,"0")}`;
  ks.forEach(k=>LEAVE[k]={gv,reason:r,at});state.lvr="";rebuild();render()};
 document.querySelectorAll(".lvx").forEach(b=>b.onclick=()=>{delete LEAVE[b.dataset.k];rebuild();render()})};
// Gợi ý GV dạy thay: chỉ GV rảnh ca đó; ưu tiên cùng cơ sở > cùng khu vực, đang dạy cùng khoá, có lớp liền ca cùng cơ sở, trống cả ngày
function subSuggest(s,orig){const d=key(s.date),c=clsOf(s.code)||[],reg=REGION[s.site];
 return allGV().filter(g=>g!==orig&&!busy(g,d,s.time,s.code)).map(g=>{const cs=CLASSES.filter(x=>x[6]===g);let sc=0;const why=[];
  if(cs.some(x=>x[1]===s.site)){sc+=4;why.push("cùng cơ sở")}else if(reg&&cs.some(x=>REGION[x[1]]===reg)){sc+=2;why.push("cùng khu vực")}
  if(c[2]&&cs.some(x=>x[2]===c[2])){sc+=2;why.push("đang dạy "+c[2])}
  const day=[];for(const a of ALL)for(const x of a.s)if(!x.off&&x.gv===g&&key(x.date)===d)day.push(x);
  const[s1,s2]=s.time.split("-").map(tmin);
  if(day.some(x=>x.site===s.site&&(tmin(x.time.split("-")[1])===s1||tmin(x.time.split("-")[0])===s2))){sc+=2;why.push("có lớp liền ca")}
  else if(!day.length&&cs.length){sc+=1;why.push("trống cả ngày")}
  return {g,sc,why}}).sort((a,b)=>b.sc-a.sc||a.g.localeCompare(b.g,"vi"))}
const _openSub0=openSub;
openSub=function(k){_openSub0(k);const s=findS(k),sel=document.getElementById("sgv");if(!s||!sel)return;const orig=s.subFor||s.gv;
 const L=subSuggest(s,orig),top=L.filter(x=>x.sc>0).slice(0,5),cur=SUBS[k]&&SUBS[k].gv;
 const bz=sel.querySelector("optgroup")?sel.querySelector("optgroup").outerHTML:"";
 sel.innerHTML=(top.length?`<optgroup label="Gợi ý">${top.map(x=>`<option value="${esc2(x.g)}" ${cur===x.g?"selected":""}>★ ${esc2(x.g)} (${x.why.join(", ")})</option>`).join("")}</optgroup>`:"")+
  `<optgroup label="GV rảnh khác">${L.filter(x=>!top.includes(x)).map(x=>`<option value="${esc2(x.g)}" ${cur===x.g?"selected":""}>${esc2(x.g)}</option>`).join("")}</optgroup>`+bz;
 if(top.length)sel.closest("label").insertAdjacentHTML("beforebegin",`<div class="sug f"><b>Gợi ý GV dạy thay</b>${top.map(x=>`<button type="button" class="sgc" data-g="${esc2(x.g)}">${esc2(x.g)}<small>${x.why.join(" · ")}</small></button>`).join("")}</div>`);
 document.querySelectorAll(".sgc").forEach(b=>b.onclick=()=>{sel.value=b.dataset.g;document.querySelectorAll(".sgc").forEach(x=>x.classList.toggle("on",x===b))});
 if(!cur&&top.length){sel.value=top[0].g;document.querySelector(".sgc").classList.add("on")}};
// Bảng "Đơn xin nghỉ chờ xếp dạy thay" cho điều tiết
function leavePanel(){const P=pendingLeaves().filter(filt);if(!P.length)return "";
 return `<div class="lvpanel"><h3>Đơn xin nghỉ chờ xếp dạy thay (${P.length})</h3>${P.map(s=>{const k=s.code+"|"+key(s.date),c=clsOf(s.code)||[],sg=subSuggest(s,s.gv).filter(x=>x.sc>0).slice(0,3);
  return `<div class="lvrow"><div><b>${s.code}</b> · ${esc2(s.site)} · ${DN[(s.date.getDay()+6)%7]} ${fmt(s.date)}/${s.date.getFullYear()} · ${s.time} (${patTxt(c[3])})<br><small>GV ${esc2(s.gv)} · ${esc2(s.leave.reason)} · gửi ${s.leave.at}</small></div><div class="lvsg">${sg.length?"Gợi ý: "+sg.map(x=>`<span title="${x.why.join(", ")}">${esc2(x.g)}</span>`).join(""):'<span class="muted">Chưa có gợi ý</span>'}</div><button class="lvgo" data-k="${k}">Xếp dạy thay</button></div>`}).join("")}</div>`}
(function(){const st=document.createElement("style");st.textContent=`
.lvdays{display:flex;flex-wrap:wrap;gap:6px}.lvday{border:1px solid #cfe0d4;background:#fff;color:#0f3a22;border-radius:999px;padding:5px 11px;font:inherit;font-size:13px;cursor:pointer}.lvday.on{background:#0f3a22;color:#fff;border-color:#0f3a22}
.lvh{font-weight:600;color:#0f3a22;margin:4px 0 8px}.tgf label.lvca,.lvca{display:flex!important;flex-direction:row;gap:10px;align-items:flex-start;border:1px solid #dfe9e2;border-radius:10px;padding:10px 12px;margin-bottom:8px;cursor:pointer;background:#fff;color:#0f3a22}.lvca input{margin-top:4px;width:18px;height:18px;accent-color:#d93025}.lvca:has(input:checked){border-color:#d93025;background:#fdecea}.lvca.had{opacity:.65;cursor:default}.lvca small{color:#5b6f62}
.sug{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:6px 0 10px}.sug b{width:100%;color:#0f3a22;font-size:13px}.sgc{border:1px solid #cfe0d4;background:#f3f8f4;color:#0f3a22;border-radius:10px;padding:6px 10px;font:inherit;font-size:13px;cursor:pointer;text-align:left}.sgc small{display:block;color:#5b6f62;font-size:11px}.sgc.on{background:#0f3a22;color:#fff;border-color:#0f3a22}.sgc.on small{color:#cfe0d4}
.lvpanel{margin:12px 24px;border:1px solid #f3c2bd;background:#fff7f6;border-radius:12px;padding:12px 16px}.lvpanel h3{margin:0 0 8px;color:#9c1c13;font-size:15px}.lvrow{display:grid;grid-template-columns:1fr auto auto;gap:12px;align-items:center;padding:8px 0;border-top:1px solid #f6d9d5;color:#0f3a22}.lvrow small{color:#6b5a58}.lvsg{font-size:13px}.lvsg span{display:inline-block;background:#eef6f0;border-radius:999px;padding:2px 8px;margin:2px}.lvgo{background:#d93025;color:#fff;border:0;border-radius:8px;padding:7px 12px;font:inherit;cursor:pointer}
@media(max-width:720px){.lvrow{grid-template-columns:1fr}}`;document.head.appendChild(st)})();
// 11/12: Lộ trình HSK 6 (HSK 2.0, 55 buổi) theo mục Lộ trình của Sổ tay; cứ 3 buổi xong 2 bài
(function(){const H=[];for(let b=1;b<=34;b++){H.push(`Bài ${b} (I)`,`Bài ${b} (II)`)}
 const run=(i,nb,cyc)=>{const out=[];for(let k=0;k<nb;k++){const n=cyc[k%cyc.length];out.push(H.slice(i,i+n).join(" + "));i+=n}return [out,i]};
 const L=["KG + Bài 1 (I)"];let [a,i]=run(1,26,[2,1,1]);L.push(...a,"HSKK Cao cấp");[a,i]=run(36,24,[1,2,1]);L.push(...a,"Hướng dẫn làm bài HSK 6","Hướng dẫn làm bài HSK 6","Kiểm tra cuối khoá");LT["HSK6"]=L})();
// 11/12 (Thầy): tạm chưa tính ngày lễ, lịch dàn đều. Chỉ còn ngày nghỉ do điều tiết nhập ở Sheet (trang "Lịch - Ngày nghỉ").
Object.keys(HOLIDAYS).forEach(k=>delete HOLIDAYS[k]);rebuild();
// ===== 11/12: Lớp nghỉ khi không có GV dạy thay: lùi lịch hoặc dạy bù =====
var MAKEUP={}; // "mã lớp|ngày nghỉ" -> {date:"yyyy-mm-dd", time:"18:00 - 20:00"}
const fmtK=k=>{const[y,m,d]=k.split("-");return d+"/"+m+"/"+y};
buildSessions=function(c){const[code,site,course,pat,kg,time,gv,tg]=c;const lt0=LT[course]||[],NB=+c[8]>0?+c[8]:lt0.length,lt=Array.from({length:NB},(_,i)=>lt0[i]||"Theo yêu cầu học viên");const days=parsePattern(pat);
 const mk={};for(const[kk,v]of Object.entries(MAKEUP)){const i=kk.lastIndexOf("|"),cc=kk.slice(0,i);if(cc===code&&v&&v.date&&CLASS_OFF[kk])mk[v.date]={time:v.time||time,from:kk.slice(i+1)}}
 const res=[];let d=pd(kg),n=0,guard=0;
 while(n<lt.length&&guard<900){guard++;const k=key(d);
  if(days.includes(d.getDay())){const ok=code+"|"+k,off=HOLIDAYS[k]||CLASS_OFF[ok];
   if(off){const m=!HOLIDAYS[k]&&MAKEUP[ok];res.push({date:new Date(d),off:off+(m&&m.date?" · dạy bù "+fmtK(m.date):""),code,site,time,gv,tg,course,offKey:ok})}
   else{n++;res.push(applyEx({date:new Date(d),n,lesson:lt[n-1],code,site,time,gv,tg,course,total:lt.length}))}}
  if(mk[k]&&n<lt.length){n++;res.push(applyEx({date:new Date(d),n,lesson:lt[n-1],code,site,time:mk[k].time,gv,tg,course,total:lt.length,makeup:mk[k].from}))}
  d.setDate(d.getDate()+1)}
 return res};
rebuild();
function lastDate(c){const s=buildSessions(c).filter(x=>!x.off);return s.length?s[s.length-1].date:null}
function simLast(c,k,off,mk){const o0=CLASS_OFF[k],m0=MAKEUP[k];CLASS_OFF[k]=off;if(mk)MAKEUP[k]=mk;else delete MAKEUP[k];const L=lastDate(c);if(o0===undefined)delete CLASS_OFF[k];else CLASS_OFF[k]=o0;if(m0===undefined)delete MAKEUP[k];else MAKEUP[k]=m0;return L}
const dfmt=d=>d?fmt(d)+"/"+d.getFullYear():"–";
const _openSub1=openSub;
openSub=function(k){_openSub1(k);const s=findS(k),m=document.getElementById("smodal");if(!s||!m.querySelector("[name=kind]"))return;
 const c=clsOf(s.code);if(!c)return;const kt0=lastDate(c),d0=key(s.date);
 const tOpts=Array.from({length:33},(_,i)=>6*60+i*30).map(x=>{const hm=v=>Math.floor(v/60)+":"+String(v%60).padStart(2,"0");const t=hm(x)+" - "+hm(x+120);return `<option ${t===s.time?"selected":""}>${t}</option>`}).join("");
 const offLbl=m.querySelector("[name=kind][value=off]").closest("label");offLbl.innerHTML='<input type="radio" name="kind" value="off"> <b>Lớp nghỉ</b> buổi này (không có GV dạy thay)';
 m.querySelector(".opt").insertAdjacentHTML("afterend",`<div id="offx" class="offx" hidden>
  <label class="f2">Lý do lớp nghỉ<input id="ofr" value="${esc2(s.leave?"GV xin nghỉ ("+s.leave.reason+"), không có GV dạy thay":"Không có GV dạy thay")}"></label>
  <div class="ofm"><label><input type="radio" name="offm" value="lui" checked> <b>Lùi lịch</b>: buổi ${s.n} (${esc2(s.lesson)}) chuyển sang buổi học kế tiếp, các buổi sau dời theo</label>
  <div class="ofi" id="ofi1"></div>
  <label><input type="radio" name="offm" value="bu"> <b>Dạy bù</b> 1 buổi vào ngày khác, giữ nguyên ngày kết thúc</label>
  <div class="ofb" id="ofb" hidden><label>Ngày dạy bù<input type="date" id="obd" min="${key(TODAY)}"></label><label>Giờ dạy bù<select id="obt">${tOpts}</select></label></div>
  <div class="ofi" id="ofi2" hidden></div></div></div>`);
 const g=id=>document.getElementById(id),offx=g("offx");
 const upd=()=>{const kind=m.querySelector("[name=kind]:checked").value,isOff=kind==="off";offx.hidden=!isOff;
  m.querySelectorAll(".f").forEach(x=>x.style.display=isOff?"none":"");if(!isOff)return;
  const bu=m.querySelector("[name=offm]:checked").value==="bu";g("ofb").hidden=!bu;g("ofi2").hidden=!bu;
  const kt1=simLast(c,k,"x",null);g("ofi1").innerHTML=`Ngày kết thúc: <b>${dfmt(kt0)}</b> → <b class="noc">${dfmt(kt1)}</b> (lùi 1 buổi)`;
  if(bu){const bd=g("obd").value,bt=g("obt").value;if(!bd){g("ofi2").innerHTML='<span class="muted">Chọn ngày dạy bù.</span>';return}
   const kt2=simLast(c,k,"x",{date:bd,time:bt}),gv=s.subFor||s.gv,bz=busy(gv,bd,bt,s.code),cd=new Date(bd+"T00:00");
   const same=parsePattern(c[3]).includes(cd.getDay())&&!CLASS_OFF[s.code+"|"+bd];
   g("ofi2").innerHTML=`Lớp học bù 1 buổi vào <b>${DN[(cd.getDay()+6)%7]} ${fmtK(bd)}</b>, ${bt} (bài học vẫn theo đúng thứ tự lộ trình). Ngày kết thúc: <b>${dfmt(kt2)}</b>${kt2&&kt0&&key(kt2)===key(kt0)?" (giữ nguyên)":""}.`+
    (bz?`<br><span class="noc">⚠ ${esc2(gv)} đang có lớp ${esc2(bz.code)} (${bz.time}) giờ này.</span>`:`<br><span class="okc">✓ ${esc2(gv)} rảnh giờ dạy bù.</span>`)+(same?'<br><span class="noc">⚠ Ngày này lớp đã có buổi học thường, lớp sẽ học 2 buổi trong ngày.</span>':"")}};
 m.querySelectorAll("[name=kind],[name=offm]").forEach(r=>r.addEventListener("change",upd));g("obd").oninput=upd;g("obt").onchange=upd;
 const sv=g("ssv"),orig=sv.onclick;
 sv.onclick=()=>{if(m.querySelector("[name=kind]:checked").value!=="off")return orig();
  const r=g("ofr").value.trim()||"Lớp nghỉ",bu=m.querySelector("[name=offm]:checked").value==="bu";
  if(bu&&!g("obd").value){g("ofi2").innerHTML='<span class="noc">Chọn ngày dạy bù giúp em.</span>';return}
  CLASS_OFF[k]=r;if(bu)MAKEUP[k]={date:g("obd").value,time:g("obt").value};else delete MAKEUP[k];
  rebuild();m.classList.remove("show");render()};
 upd()};
// Bấm ô NGHỈ (lớp nghỉ do điều tiết xếp) để xem / huỷ
function openOff(k){const i=k.lastIndexOf("|"),code=k.slice(0,i),d=k.slice(i+1),c=clsOf(code),mk=MAKEUP[k],m=document.getElementById("smodal");if(!CLASS_OFF[k])return;
 const kt=c?lastDate(c):null,kt1=c?simLast(c,k,undefined,null):null;
 m.innerHTML=`<div class="sbox"><h2>Buổi lớp nghỉ</h2><div class="sinfo"><b>${esc2(code)}</b>${c?" · "+esc2(c[1]):""}<br>Ngày nghỉ: ${fmtK(d)}<br>Lý do: ${esc2(CLASS_OFF[k])}${mk?`<br>Dạy bù: <b>${fmtK(mk.date)}</b>, ${esc2(mk.time)}`:"<br>Xử lý: lùi lịch các buổi sau"}<br>Ngày kết thúc hiện tại: <b>${dfmt(kt)}</b></div>
 <p class="muted">Huỷ lớp nghỉ thì buổi học trở lại ngày ${fmtK(d)} như cũ${mk?", bỏ buổi dạy bù":""}; ngày kết thúc thành ${dfmt(kt1)}.</p>
 <div class="btns"><button type="button" id="ocl">Đóng</button><button class="save" id="odl">Huỷ lớp nghỉ</button></div></div>`;
 m.classList.add("show");document.getElementById("ocl").onclick=()=>m.classList.remove("show");
 document.getElementById("odl").onclick=()=>{delete CLASS_OFF[k];delete MAKEUP[k];rebuild();m.classList.remove("show");render()}}
(function(){const st=document.createElement("style");st.textContent=`.offx{border:1px solid #f3c2bd;background:#fff7f6;border-radius:10px;padding:10px 12px;margin:8px 0}.offx label{display:block;margin:6px 0;color:#0f3a22}.offx .f2 input{width:100%;margin-top:4px}.ofi{font-size:13px;margin:2px 0 8px 24px;color:#4c5d53}.ofb{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-left:24px}.ofb input,.ofb select{width:100%}td.offc[data-off]{cursor:pointer}td.offc[data-off]:hover{box-shadow:inset 0 0 0 2px #9c1c13}small.mkt{display:inline-block;background:#1565c0;color:#fff;border-radius:4px;padding:0 5px;font-size:10px;font-weight:700}`;document.head.appendChild(st)})();
// 11/12: GV — buổi nghỉ chỉ tô đỏ "Ngừng vận hành", không hiện cách xử lý
(function(){const st=document.createElement("style");st.textContent=`.mine .row.stopr{background:#fdecea!important;border-left-color:#c62828!important;opacity:1!important}.mine .row.stopr .tm,.mine .row.stopr b{color:#9c1c13}.stopt{display:inline-block;margin-top:3px;background:#c62828;color:#fff;border-radius:5px;padding:1px 8px;font-size:12px;font-weight:700;letter-spacing:.2px}`;document.head.appendChild(st)})();
// 11/12: nút đỏ "Ngưng vận hành" khi không tìm được GV dạy thay
const _openSub2=openSub;
function setStop(m){const r=m.querySelector("[name=kind][value=off]");if(!r)return;r.checked=true;r.dispatchEvent(new Event("change"));
 const h=m.querySelector("h2");if(h)h.textContent="Ngưng vận hành buổi học";const sv=document.getElementById("ssv");if(sv){sv.textContent="Xác nhận ngưng vận hành";sv.classList.add("stopbtn")}}
openSub=function(k){_openSub2(k);const s=findS(k),m=document.getElementById("smodal");if(!s||!s.leave||!m.querySelector("[name=kind]"))return;
 const b=m.querySelector(".btns");if(b&&!document.getElementById("sstop")){b.insertAdjacentHTML("afterbegin",'<button type="button" id="sstop" class="stopbtn">Ngưng vận hành</button>');document.getElementById("sstop").onclick=()=>{setStop(m);document.getElementById("sstop").remove()}}
 m.querySelectorAll("[name=kind]").forEach(r=>r.addEventListener("change",()=>{const sv=document.getElementById("ssv");if(sv&&r.checked&&r.value!=="off"){sv.textContent="Lưu thay đổi";sv.classList.remove("stopbtn")}}))};
function openStop(k){openSub(k);const m=document.getElementById("smodal");setStop(m);const x=document.getElementById("sstop");if(x)x.remove()}
const _leavePanel0=leavePanel;
leavePanel=function(){return _leavePanel0().replace(/<button class="lvgo" data-k="([^"]*)">Xếp dạy thay<\/button>/g,'<div class="lvbt"><button class="lvgo" data-k="$1">Xếp dạy thay</button><button class="lvstop" data-k="$1" title="Không tìm được GV dạy thay">Ngưng vận hành</button></div>')};
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest(".lvstop");if(b){e.preventDefault();openStop(b.dataset.k)}});
(function(){const st=document.createElement("style");st.textContent=`.lvbt{display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end}.lvbt .lvgo{background:#0f3a22!important;border-color:#0f3a22!important;color:#fff!important}.lvstop,.stopbtn{background:#c62828!important;color:#fff!important;border:1px solid #c62828!important;border-radius:8px;padding:6px 12px;font:inherit;font-weight:600;cursor:pointer}.lvstop:hover,.stopbtn:hover{background:#9c1c13!important}.sbox .btns #sstop{margin-right:auto}td.offc[data-off]{background:#d93025!important;color:#fff!important;font-weight:700}td.offc[data-off] small{color:#fff;font-weight:400}`;document.head.appendChild(st)})();
(function(){const st=document.createElement("style");st.textContent=`.mine .row.awr{background:#e8f5ec!important;border-left-color:#2e7d32!important;opacity:1!important}.awt{display:inline-block;margin-top:3px;background:#2e7d32;color:#fff;border-radius:5px;padding:1px 8px;font-size:12px;font-weight:600}`;document.head.appendChild(st)})();
// 11/12 màu (Thầy chốt): xin nghỉ chưa duyệt = vàng; có GV dạy thay = xanh lá; ngưng vận hành = đỏ
(function(){const st=document.createElement("style");st.textContent=`.mine .row.pendr{background:#fff8d6!important;border-left-color:#f2b705!important;opacity:1!important}.pendt{display:inline-block;margin-top:3px;background:#f2b705;color:#3b2a00;border-radius:5px;padding:1px 8px;font-size:12px;font-weight:700}
.lgd td.leavec,td.leavec{background:#ffe066!important;color:#3b2a00!important;box-shadow:inset 0 0 0 2px #e0a800!important}.lgd td.leavec .gvn,.lgd td.leavec .rd,td.leavec .gvn,td.leavec .rd{color:#3b2a00!important}td.leavec small.lvt{color:#3b2a00!important;background:#f2b705!important}
.lgd td.subc,td.subc{background:#2e7d32!important;color:#fff!important}td.subc .gvn,td.subc small,td.subc .rd{color:#fff!important}
.lvpanel{border-color:#f2d36b!important;background:#fffbe6!important}.stats .lvst{background:#fff3c4!important;border-color:#f2b705!important;color:#7a5a00!important}.stats .lvst b{color:#7a5a00!important}.lvpanel h3{color:#7a5a00!important}`;document.head.appendChild(st)})();
(function(){const st=document.createElement("style");st.textContent=`.ftag.lvp{background:#f2b705!important;color:#3b2a00!important}.ftag.lvs{background:#2e7d32!important;color:#fff!important}.ftag.lvo{background:#d93025!important;color:#fff!important}.fb:has(.ftag.lvp){border-left-color:#f2b705!important}.fb:has(.ftag.lvs){border-left-color:#2e7d32!important}.fb:has(.ftag.lvo){border-left-color:#d93025!important}`;document.head.appendChild(st)})();
(function(){const st=document.createElement("style");st.textContent=`.lvca input{accent-color:#e0a800!important}.lvca:has(input:checked){border-color:#e0a800!important;background:#fff8d6!important}`;document.head.appendChild(st)})();
// 11/12: bảng xử lý buổi học dàn ngang 2 cột (trái: thông tin + cách xử lý; phải: gợi ý + chọn GV / lớp nghỉ)
(function(){const st=document.createElement("style");st.textContent=`@media(min-width:720px){
#smodal .sbox{width:min(980px,96vw);display:grid!important;grid-template-columns:minmax(0,1fr) minmax(0,1.15fr);column-gap:22px;row-gap:10px;align-items:start;grid-auto-flow:row dense;max-height:92vh;overflow:auto}
#smodal .sbox>*{grid-column:1/-1}
#smodal .sbox>.sinfo,#smodal .sbox>.opt,#smodal .sbox>label.f{grid-column:1}
#smodal .sbox>.sug,#smodal .sbox>.offx{grid-column:2;grid-row:2/span 6;margin:0}
#smodal .sbox>.btns{grid-column:1/-1}
#smodal .sug{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;margin:0}
#smodal .sug b{grid-column:1/-1}
#smodal .sug .sgc{padding:5px 9px}
}`;document.head.appendChild(st)})();

/* 11/12: hàng tiêu đề bảng lịch tổng cố định khi cuộn (sếp yêu cầu; chỉ hàng tiêu đề + hàng tên cơ sở, không cố định cột) */
(function(){const q=new URLSearchParams(location.search);document.documentElement.classList.add(q.has("sotay")&&!q.has("admin")?"fzpx":"fzvh");const hh=()=>{document.querySelectorAll(".sh").forEach(sh=>{const h=sh.querySelector("thead");if(h)sh.style.setProperty("--hh",h.getBoundingClientRect().height+"px")})};let pd=0;new MutationObserver(()=>{if(!pd)pd=requestAnimationFrame(()=>{pd=0;hh()})}).observe(document.documentElement,{childList:true,subtree:true});addEventListener("resize",hh)})();

// ===== 22/12 (Thầy): XEM THEO THÁNG. Ô ngày ít buổi (≤ 6, vd khi lọc 1 GV/TG) hiện từng buổi; nhiều buổi hiện số buổi theo cơ sở.
// Màu trạng thái giữ như lịch tuần: vàng = GV xin nghỉ chờ duyệt, xanh lá = có GV dạy thay, đỏ = nghỉ/ngưng vận hành. Bấm ngày để mở tuần đó.
function monthGrid(y,m,listOn,opt){opt=opt||{};const f=new Date(y,m,1),st=monday(f),last=new Date(y,m+1,0);const en=new Date(last);en.setDate(en.getDate()+(7-((last.getDay()+6)%7)-1));
 const DH=["Thứ 2","Thứ 3","Thứ 4","Thứ 5","Thứ 6","Thứ 7","Chủ nhật"];let h=`<div class="mcal${opt.mine?" mmine":""}">`+DH.map((x,i)=>`<div class="mh${i===6?" cn":""}">${x}</div>`).join("");
 for(let d=new Date(st);d<=en;d.setDate(d.getDate()+1)){const k=key(d),out=d.getMonth()!==m,t=k===key(TODAY);const L=out?[]:listOn(k).filter(s=>!isSampleCode(s.code)||opt.mine);
  L.sort((a,b)=>parseInt(a.time)-parseInt(b.time)||String(a.code).localeCompare(b.code));
  const nOff=L.filter(s=>s.off).length,nSub=L.filter(s=>!s.off&&s.subFor).length,nLv=L.filter(s=>!s.off&&s.leave&&!s.subFor).length,nOn=L.length-nOff;
  let body="";
  if(L.length&&(L.length<=6||opt.mine))body=L.map(s=>{const cls=s.off?"off":s.givenAway?"gave":s.leave&&!s.subFor?"lv":s.subFor?"sb":"";const tm=String(s.time||"").split(" - ")[0];
    return `<div class="mi ${cls}" style="--c:${SITE_COLOR[s.site]||"#888"}" title="${s.code} · ${s.time||""}${s.off?" · NGHỈ":s.n?" · Buổi "+s.n:""}${s.gv?" · "+s.gv:""}"><b>${tm}</b> ${s.code}${s.off?' <i>Nghỉ</i>':s.n?` <i>B${s.n}</i>`:""}</div>`}).join("");
  else if(L.length){const bs={};L.forEach(s=>{if(!s.off)bs[s.site]=(bs[s.site]||0)+1});
    body=`<div class="msum">`+Object.entries(bs).sort((a,b)=>b[1]-a[1]).map(([sn,n])=>`<span style="--c:${SITE_COLOR[sn]||"#888"}">${sn} <b>${n}</b></span>`).join("")+`</div>`+
     `<div class="mflag">${nSub?`<span class="sb">${nSub} dạy thay</span>`:""}${nLv?`<span class="lv">${nLv} xin nghỉ</span>`:""}${nOff?`<span class="off">${nOff} nghỉ</span>`:""}</div>`}
  h+=`<div class="md${out?" out":""}${t?" today":""}${(d.getDay()===0)?" cn":""}"${out||opt.mine?"":` data-wk="${k}" title="Bấm để mở tuần này"`}><div class="mdh"><b>${d.getDate()}</b>${L.length&&!out?`<small>${nOn} buổi</small>`:""}</div>${body}</div>`}
 return h+"</div>"}
function renderMonth(){const [y,m]=state.mon;const idx={};for(const a of ALL)for(const s of a.s){if(s.date.getMonth()!==m||s.date.getFullYear()!==y||!filt(s))continue;(idx[key(s.date)]=idx[key(s.date)]||[]).push(s)}
 return `<div class="mwrap">${monthGrid(y,m,k=>idx[k]||[])}</div>`}
// Lịch của tôi (GV/TG): thêm nút "Theo tháng" cạnh lịch 2 tuần tới
(function(){const _rm2=renderMine2;renderMine2=function(name,role){_rm2(name,role);if((state.mineTab||"lich")!=="lich")return;const ag=document.querySelector(".mine .agenda");if(!ag)return;
 const mv=state.mineCal==="month";if(mv&&!state.mmon)state.mmon=[TODAY.getFullYear(),TODAY.getMonth()];
 const sw=`<div class="mswitch"><span class="seg"><button data-mc="2w" class="${mv?"":"on"}">2 tuần tới</button><button data-mc="month" class="${mv?"on":""}">Theo tháng</button></span>${mv?`<span class="mnav"><button data-mm="-1">‹</button><b>Tháng ${state.mmon[1]+1}/${state.mmon[0]}</b><button data-mm="1">›</button></span>`:""}</div>`;
 if(mv){const [y,mo]=state.mmon,idx={};for(const a of ALL)for(const s of a.s){if(s.date.getMonth()!==mo||s.date.getFullYear()!==y)continue;const me=(role==="gv"?s.gv:s.tg)===name,gave=role==="gv"&&s.subFor===name;if(!me&&!gave)continue;(idx[key(s.date)]=idx[key(s.date)]||[]).push(gave?{...s,givenAway:true}:s)}
   ag.innerHTML=sw+monthGrid(y,mo,k=>idx[k]||[],{mine:true})}else ag.insertAdjacentHTML("afterbegin",sw);
 ag.querySelectorAll("[data-mc]").forEach(b=>b.onclick=()=>{state.mineCal=b.dataset.mc;render()});
 ag.querySelectorAll("[data-mm]").forEach(b=>b.onclick=()=>{const d=new Date(state.mmon[0],state.mmon[1]+ +b.dataset.mm,1);state.mmon=[d.getFullYear(),d.getMonth()];render()})}})();

/* 22/12 (Thầy): cố định 7 cột STT, Lớp, Khoá học, Lịch học, KG, KT, Thời gian khi kéo ngang (máy tính); điện thoại chỉ cố định STT + Lớp */
function stickCols(){document.querySelectorAll("table.lgd").forEach(t=>{const hr=t.tHead&&t.tHead.rows[0];if(!hr)return;const n=window.innerWidth<760?2:7;hr.querySelectorAll("th").forEach(c=>{c.style.position="";c.style.left=""});const L=[];const x0=hr.cells[0].getBoundingClientRect().left;for(let i=0;i<7;i++)L.push(hr.cells[i].getBoundingClientRect().left-x0);
 const set=(c,l,last)=>{c.style.position="sticky";c.style.left=l+"px";c.classList.add("stk");c.classList.toggle("stkl",!!last)};
 for(let i=0;i<7;i++){const c=hr.cells[i];if(i<n)set(c,L[i],i===n-1);else{c.style.left="";c.classList.remove("stk","stkl");c.style.position=""}}
 for(const r of t.tBodies[0].rows){if(r.classList.contains("grp")){const c=r.cells[0];set(c,0,true);continue}for(let i=0;i<7&&i<r.cells.length;i++){const c=r.cells[i];if(i<n)set(c,L[i],i===n-1);else{c.style.left="";c.style.position="";c.classList.remove("stk","stkl")}}}})}
(function(){const _r=render;render=function(){const o=_r.apply(this,arguments);try{stickCols()}catch(e){}return o}})();
addEventListener("resize",()=>{try{stickCols()}catch(e){}});

/* 22/12 (Thầy: không để sót công): danh sách GV cho Chấm công gồm cả người chỉ dạy thay ghi trong ô Sheet */
allGV=(()=>{const f=allGV;return()=>{const S=new Set(f());try{for(const a of ALL)for(const s of a.s){for(const g of [s.gv,s.subFor])if(g&&!/^\(GV/.test(g)&&!/^TRỢ GIẢNG$/i.test(g))S.add(g)}}catch(e){}return [...S].filter(Boolean).sort((a,b)=>a.localeCompare(b,"vi"))}})();

/* 22/12 (Thầy feedback): bấm logo về trang tổng (TG: lịch các lớp mình phụ trách) */
(function(){
  document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("header .brand");if(!b)return;
    state.view="week";state.layout="sheet";state.region="";state.site="";state.gv="";state.tg="";state.weekStart=monday(TODAY);state.mon=[TODAY.getFullYear(),TODAY.getMonth()];state.mineCal=undefined;state.mmon=undefined;render();window.scrollTo(0,0)});
})();

/* 23/12 (Thầy: sếp không tìm thấy cô Bùi Hồng Minh): ô lọc giáo viên lấy cả GV nhận lớp (Đổi GV) và GV dạy thay ghi trong buổi, không chỉ cột Giáo viên của lớp */
function gvsIn(){const ok=x=>(!state.region||REGION[x]===state.region)&&(!state.site||x===state.site);const S=new Set(CLASSES.filter(c=>ok(c[1])).map(c=>c[6]));try{for(const a of ALL)if(ok(a.c[1]))for(const s of a.s)if(s.gv&&!/^\(GV/.test(s.gv)&&!/^TRỢ GIẢNG$/i.test(s.gv))S.add(s.gv)}catch(e){}return [...S].filter(Boolean)}
