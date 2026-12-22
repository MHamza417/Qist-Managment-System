(function(){
var P=[],S=[],M={shop:"Akhtar Sons Mobile Center",grace:0,user:"AKhtar5"},tab="sales",q="",statusFilter="all",deferred=null,reportMonth=today().slice(0,7);
var mobileModels=[
  "Apple iPhone 11","Apple iPhone 11 Pro","Apple iPhone 11 Pro Max","Apple iPhone 12","Apple iPhone 12 mini","Apple iPhone 12 Pro","Apple iPhone 12 Pro Max",
  "Apple iPhone 13","Apple iPhone 13 mini","Apple iPhone 13 Pro","Apple iPhone 13 Pro Max","Apple iPhone 14","Apple iPhone 14 Plus","Apple iPhone 14 Pro","Apple iPhone 14 Pro Max",
  "Apple iPhone 15","Apple iPhone 15 Plus","Apple iPhone 15 Pro","Apple iPhone 15 Pro Max","Apple iPhone 16","Apple iPhone 16 Plus","Apple iPhone 16 Pro","Apple iPhone 16 Pro Max",
  "Apple iPhone 17","Apple iPhone 17 Pro","Apple iPhone 17 Pro Max","Apple iPhone SE",
  "Samsung Galaxy A05","Samsung Galaxy A05s","Samsung Galaxy A06","Samsung Galaxy A07","Samsung Galaxy A14","Samsung Galaxy A15","Samsung Galaxy A16","Samsung Galaxy A17",
  "Samsung Galaxy A24","Samsung Galaxy A25","Samsung Galaxy A26","Samsung Galaxy A34","Samsung Galaxy A35","Samsung Galaxy A36","Samsung Galaxy A54","Samsung Galaxy A55","Samsung Galaxy A56",
  "Samsung Galaxy S23","Samsung Galaxy S23 FE","Samsung Galaxy S23+","Samsung Galaxy S23 Ultra","Samsung Galaxy S24","Samsung Galaxy S24 FE","Samsung Galaxy S24+","Samsung Galaxy S24 Ultra",
  "Samsung Galaxy S25","Samsung Galaxy S25+","Samsung Galaxy S25 Ultra","Samsung Galaxy Z Flip6","Samsung Galaxy Z Flip7","Samsung Galaxy Z Fold6","Samsung Galaxy Z Fold7",
  "Xiaomi Redmi A3","Xiaomi Redmi 12","Xiaomi Redmi 13C","Xiaomi Redmi 14C","Xiaomi Redmi 15C","Xiaomi Redmi Note 12","Xiaomi Redmi Note 13","Xiaomi Redmi Note 13 Pro",
  "Xiaomi Redmi Note 14","Xiaomi Redmi Note 14 Pro","Xiaomi Redmi Note 15","Xiaomi Redmi Note 15 Pro","Xiaomi Poco C65","Xiaomi Poco C75","Xiaomi Poco M6",
  "Xiaomi Poco M7","Xiaomi Poco X6","Xiaomi Poco X6 Pro","Xiaomi Poco X7","Xiaomi Poco X7 Pro","Xiaomi Poco F6","Xiaomi Poco F7",
  "Infinix Smart 8","Infinix Smart 9","Infinix Smart 10","Infinix Hot 40","Infinix Hot 50","Infinix Hot 50 Pro","Infinix Hot 60","Infinix Hot 60 Pro",
  "Infinix Note 30","Infinix Note 40","Infinix Note 40 Pro","Infinix Note 50","Infinix Note 50 Pro","Infinix Note 60","Infinix Zero 30","Infinix Zero 40",
  "Tecno Spark 20","Tecno Spark 20 Pro","Tecno Spark 30","Tecno Spark 30 Pro","Tecno Spark 40","Tecno Camon 30","Tecno Camon 30 Pro","Tecno Camon 40",
  "Tecno Pova 6","Tecno Pova 7","Tecno Phantom V Fold2","Tecno Phantom V Flip2",
  "Vivo Y18","Vivo Y19","Vivo Y27","Vivo Y28","Vivo Y29","Vivo Y31","Vivo Y35","Vivo Y36","Vivo Y100","Vivo Y200",
  "Vivo V29","Vivo V30","Vivo V40","Vivo V50","Vivo V60","Vivo X100","Vivo X200",
  "Oppo A3x","Oppo A5x","Oppo A38","Oppo A58","Oppo A60","Oppo A78","Oppo A98","Oppo F25","Oppo F27","Oppo F29",
  "Oppo Reno 11","Oppo Reno 12","Oppo Reno 13","Oppo Reno 14","Oppo Reno 15",
  "Realme C53","Realme C55","Realme C61","Realme C63","Realme C65","Realme C75","Realme 12","Realme 13","Realme 14","Realme 15",
  "Realme Narzo 70","Realme Narzo 80","Realme GT 6","Realme GT 7",
  "itel A70","itel A80","itel P55","itel P65","itel S23","itel S24","itel S25",
  "Google Pixel 7","Google Pixel 7a","Google Pixel 8","Google Pixel 8a","Google Pixel 9","Google Pixel 9a","Google Pixel 10",
  "OnePlus 12","OnePlus 13","OnePlus 15","OnePlus Nord CE 4","OnePlus Nord CE 5","OnePlus Nord 4","OnePlus Nord 5",
  "Motorola Moto G Power","Motorola Moto G Play","Motorola Moto G Stylus","Motorola Edge 50","Motorola Edge 60",
  "Nokia G22","Nokia G42","Nokia C32","Nokia C42","Honor X7b","Honor X8b","Honor X9b","Honor X9c"
];
var $=function(i){return document.getElementById(i)};
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function money(n){return Math.round((Number(n)||0)*100)/100}
function rs(n){return "Rs "+money(n).toLocaleString("en-US",{maximumFractionDigits:2})}
function rs2(n){return "Rs "+money(n).toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2})}
function ds(d){return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")}
function today(){return ds(new Date())}
function addD(s,n){var d=new Date(s+"T00:00:00");d.setDate(d.getDate()+n);return ds(d)}
function fd(s){var m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s||""));return m?Number(m[3])+"\\"+Number(m[2])+"\\"+m[1]:String(s||"")}
function dateInput(s){var m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s||""));return m?m[3]+"/"+m[2]+"/"+m[1]:""}
function isoDate(s){
  var text=String(s||"").trim(),m=/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(text);
  if(!m)return null;
  var day=Number(m[1]),month=Number(m[2]),year=Number(m[3]),d=new Date(Date.UTC(year,month-1,day));
  if(d.getUTCFullYear()!==year||d.getUTCMonth()!==month-1||d.getUTCDate()!==day)return null;
  return year+"-"+String(month).padStart(2,"0")+"-"+String(day).padStart(2,"0");
}
function datePicker(textId,nativeId,buttonId,onChange){
  var nativeInput=$(nativeId);
  nativeInput.onchange=function(){$(textId).value=dateInput(nativeInput.value);if(onChange)onChange()};
  $(buttonId).onclick=function(){if(typeof nativeInput.showPicker==="function")nativeInput.showPicker();else nativeInput.click()};
}
function val(i){return $(i).value.trim()}
function each(s,f){document.querySelectorAll(s).forEach(f)}
function toast(t){var e=$("toast");e.textContent=t;e.style.display="block";setTimeout(function(){e.style.display="none"},2500)}

/* ---------- server calls ---------- */
function call(url,method,body){
  return fetch(url,{method:method||"GET",headers:{"Content-Type":"application/json"},body:body?JSON.stringify(body):undefined}).then(function(r){
    if(r.status===401&&url!=="/api/login"){showLogin();throw new Error("Dobara login karein")}
    return r.json().catch(function(){return{}}).then(function(j){if(!r.ok)throw new Error(j.error||"Error "+r.status);return j})});
}
function fail(e){alert(e.message||e)}
function renderShop(name){
  $("shop").innerHTML='<span class="shop-name-icon" aria-hidden="true"><span class="shop-device"></span></span><span class="shop-copy"><span class="shop-label">MOBILE SHOP & INSTALLMENTS</span><strong>'+esc(name)+'</strong></span><span class="shop-status"><i></i>Business profile</span>';
}
function refresh(){
  var fallbackP=[],fallbackS=[],fallbackM={shop:"Akhtar Sons Mobile Center",grace:0,reminder_days:5,user:"AKhtar5"};
  return call("/api/sales?date="+encodeURIComponent(today())).catch(function(){return fallbackS}).then(function(sales){
    S=Array.isArray(sales)?sales:fallbackS;
    return Promise.all([
      call("/api/products").catch(function(){return fallbackP}),
      call("/api/settings").catch(function(){return fallbackM})
    ]);
  }).then(function(r){
    P=Array.isArray(r[0])?r[0]:fallbackP;
    M=r[1]&&typeof r[1]==="object"?Object.assign(fallbackM,r[1]):fallbackM;
    renderShop(M.shop);
    document.title=M.shop;
  })
}
function reload(){return refresh().then(function(){shell()})}

/* ---------- logic ---------- */
function prod(id){return P.find(function(p){return p.id==id})}
function stat(it){return it.paid_date?"paid":(today()>addD(it.due,+M.grace)?"late":"unpaid")}
function rem(s){return Math.max(0,money(s.total-s.advance-s.paid_sum))}
function dinfo(s){var np=0,nl=0,pd=0,next=null;
  s.sched.forEach(function(it){if(it.paid_date){np++;pd+=Number(it.paid_amount)||0}else{if(stat(it)==="late")nl++;if(!next)next=it}});
  return{np:np,nl:nl,rem:Math.max(0,money(s.total-s.advance-pd)),next:next}}
function planTerms(s){
  var months=Number(s.months)||0,sched=s.sched||s.installments||[],first=sched[0],last=sched[sched.length-1];
  var base=first?Number(first.amt):Number(s.monthly)||0,final=last?Number(last.amt):base;
  if(months===1)return "1 installment × "+rs(base);
  return final===base?months+" installments × "+rs(base):(months-1)+" installments × "+rs(base)+" + final installment "+rs(final);
}

/* ---------- screens ---------- */
function shell(){
  var h="",titles={sales:["Customer accounts","CUSTOMER ACCOUNTS","Search by serial number, CNIC, phone number or customer name."],stock:["Inventory","PRODUCT CATALOG","Manage available devices, pricing, and stock levels."],set:["Settings","BUSINESS SETTINGS","Configure your business profile and account preferences."]};
  $("page-title").textContent=titles[tab][0];$("page-kicker").textContent=titles[tab][1];
  h+='<div class="bismillah-banner" lang="ar" dir="rtl"><span class="bismillah-ornament" aria-hidden="true">۞</span><span class="bismillah-script">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</span><span class="bismillah-ornament" aria-hidden="true">۞</span></div>';
  if(tab==="home"){
    var u=0,v=0,rc=0,act=0,lc=0,portfolio=0,collected=0,salesToday=0,profitToday=0,collectionsToday=0,missingCosts=0,salesCountToday=0;
    P.forEach(function(p){u+=+p.qty;v+=p.qty*p.price});
    S.forEach(function(s){
      portfolio+=+s.total||0;collected+=(+s.advance||0)+(+s.paid_sum||0);
      if(s.sale_date===today()){salesToday+=+s.total||0;salesCountToday++;collectionsToday+=+s.advance||0;if(s.profit==null)missingCosts++;else profitToday+=+s.profit||0}
      collectionsToday+=+s.paid_today||0;
      if(rem(s)>0){act++;rc+=rem(s);if(s.nl>0)lc++}
    });
    var pct=portfolio?Math.min(100,Math.round(collected/portfolio*100)):0;
    h+='<div class="page-intro"><div><h2 style="font-size:15px;margin:0">Good '+(new Date().getHours()<12?'morning':new Date().getHours()<18?'afternoon':'evening')+'</h2><p>'+esc(titles.home[2])+'</p></div><button class="pr" id="ns">＋ New installment</button></div>';
    h+='<div class="grid">'+c("Sales booked today",rs(salesToday),salesCountToday+" installment plan(s) opened today","↗")+c("Gross profit booked",rs(profitToday),missingCosts?missingCosts+" sale(s) missing purchase cost":"Sales value less product cost","◇")+c("Cash collected today",rs(collectionsToday),"Down payments and installments","↓")+c("Outstanding balance",rs(rc),"Across "+act+" active customer plans","◉")+c("Active customer accounts",S.filter(function(s){return rem(s)>0}).length,"Installment plans still being paid","♙")+c("Overdue accounts",lc,"Needs follow-up","!")+c("Inventory on hand",u,"Units · inventory value "+rs(v),"▦")+'</div>';
    h+='<div class="dashboard-grid"><section class="panel"><div class="panel-head"><div><h3>Portfolio collection</h3><p>Collected amount compared with total plan value</p></div><span class="tag good">'+pct+'% collected</span></div><div class="portfolio-number">'+rs(collected)+'</div><div class="portfolio-caption">Collected from '+S.length+' customer plans · Total portfolio '+rs(portfolio)+'</div><div class="bar"><i style="width:'+pct+'%"></i></div><div class="legend"><span><b>'+rs(collected)+'</b> collected</span><span><b>'+rs(rc)+'</b> remaining</span></div></section>';
    h+='<section class="panel"><div class="panel-head"><div><h3>Quick actions</h3><p>Common tasks for your business</p></div></div><div class="quick-actions"><button id="quick-plan"><span>＋</span>New installment</button><button id="quick-stock"><span>▦</span>Add inventory</button><button id="quick-customers"><span>⌕</span>Find a customer</button><button id="quick-settings"><span>⚙</span>Business settings</button></div></section></div>';
    var late=S.filter(function(s){return s.nl>0});
    h+='<div class="section-heading"><h3>Overdue accounts</h3><button data-goto="sales">View all accounts →</button></div>'+(late.length?late.slice(0,5).map(saleCard).join(""):'<div class="panel mu">No overdue accounts. Your collections are up to date.</div>');
    var low=P.filter(function(p){return +p.qty<=1});
    if(low.length)h+='<div class="section-heading"><h3>Low inventory</h3><button data-goto="stock">View inventory →</button></div>'+low.slice(0,3).map(prodCard).join("");
  }
  if(tab==="sales")h+='<div class="page-intro"><div><h2 style="font-size:15px;margin:0">Customer portfolio</h2><p>'+esc(titles.sales[2])+'</p></div></div>'+
  '<section class="collection-panel"><div class="collection-panel-head"><div><h3>Monthly installment dashboard</h3><p>Track this month’s payments and follow up on unpaid installments.</p></div><div class="report-filters"><label for="report-month">Report month<input id="report-month" type="month" value="'+esc(reportMonth)+'"></label><label for="overdue-date">Overdue as of (DD/MM/YYYY)<span class="date-entry"><input id="overdue-date" type="text" inputmode="numeric" maxlength="10" placeholder="DD/MM/YYYY" value="'+dateInput(today())+'"><button type="button" class="date-picker" id="overdue-date-button" aria-label="Choose overdue report date">▦</button><input id="overdue-date-native" class="native-date-picker" type="date" value="'+today()+'" tabindex="-1" aria-hidden="true"></span></label></div></div>'+
  '<div id="collection-summary"></div><div class="collection-actions"><button id="csv-unpaid">↓ Download unpaid CSV</button><button class="pr" id="pdf-overdue">▤ Download late customer call list PDF</button></div>'+
  '<p class="collection-help" id="collection-help">PDF mein sirf late, unpaid customers ayenge. Print dialog mein “Save as PDF” choose karein.</p></section>'+
  '<div class="hd"><select id="status-filter" aria-label="Filter by account status"><option value="all">All accounts</option><option value="active">Active</option><option value="overdue">Overdue</option><option value="complete">Completed</option></select><button class="pr" id="ns">＋ New plan</button></div><div id="list"></div>';
  if(tab==="stock")h+='<div class="page-intro"><div><h2 style="font-size:15px;margin:0">Product inventory</h2><p>'+esc(titles.stock[2])+'</p></div><button class="pr" id="np">＋ Add product</button></div>'+(P.length?P.map(prodCard).join(""):'<div class="panel mu">No inventory yet. Add your first product to get started.</div>');
  if(tab==="set")h+=settings();
  $("view").innerHTML=h;fill();wire();
}
function c(a,b,note,icon){return '<div class="stat"><div class="stat-label"><span>'+esc(a)+'</span><span class="stat-icon">'+esc(icon)+'</span></div><strong>'+esc(b)+'</strong><div class="stat-foot">'+esc(note)+'</div></div>'}
function fill(){
  if(tab!=="sales")return;renderMonthlyReport();var k=q.toLowerCase().replace(/[\s-]/g,"");
  var L=S.filter(function(s){var matches=!k||[s.name,s.phone,s.cnic,s.serial,s.product_name].join(" ").toLowerCase().replace(/[\s-]/g,"").indexOf(k)>-1;
    var status=statusFilter==="overdue"?s.nl>0:statusFilter==="complete"?rem(s)<=0:statusFilter==="active"?rem(s)>0:true;return matches&&status});
  $("list").innerHTML=L.length?'<p class="mu" style="margin:0 0 9px">'+L.length+' account'+(L.length===1?'':'s')+'</p>'+L.map(saleCard).join(""):'<div class="panel mu">No matching customer accounts. Try changing your search or filter.</div>';
  each("[data-s]",function(e){e.onclick=function(){saleView(e.dataset.s)}});
}
function prodCard(p){var n=+p.qty,variant=[p.color,p.ram&&p.ram+"GB RAM",p.storage&&(p.storage==="1TB"?"1TB":p.storage+"GB")].filter(Boolean).join(" · ");
  return '<div class="item"><div class="row"><div><b>'+esc(p.name)+'</b> <span class="mu">'+esc(variant)+'</span><div class="mu" style="margin-top:5px">Selling price <b>'+rs(p.price)+'</b>'+(p.cost?' · Cost '+rs(p.cost):'')+'</div></div><span class="tag '+(n===0?'bad':n<=1?'warn':'good')+'">'+n+' '+(n===1?'unit':'units')+' available</span></div>'+
  '<div class="acts" style="justify-content:flex-start"><button class="sm" data-as="'+p.id+'">＋ Add stock</button><button class="sm" data-ep="'+p.id+'">Edit product</button><button class="sm dg" data-dp="'+p.id+'">Delete</button></div></div>'}
function saleCard(s){
  var t=rem(s)<=0?'<span class="tag good">Completed</span>':s.nl?'<span class="tag bad">Overdue · '+s.nl+' due</span>':'<span class="tag">Next due · '+esc(fd(s.next_due)||"Not scheduled")+'</span>';
  var v=s.verification_status==="verified"?'<span class="tag good">Identity verified</span>':'<span class="tag warn">Verification pending</span>';
  var pct=s.total?Math.min(100,(s.advance+s.paid_sum)/s.total*100):0;
  return '<div class="item" data-s="'+s.id+'"><div class="row"><div><span class="tag">'+esc(s.serial)+'</span> <b>'+esc(s.name)+'</b> <span class="mu">'+esc(s.phone)+'</span><div class="mu" style="margin-top:4px">'+esc(s.product_name||"Installment plan")+(s.product_variant?' · '+esc(s.product_variant):'')+'</div></div><div class="row">'+t+v+'</div></div>'+
  '<div class="bar"><i style="width:'+pct+'%"></i></div><div class="row mu"><span>'+s.np+' of '+s.n+' installments paid · from '+rs(s.monthly)+' / month</span><span>Balance <b>'+rs(rem(s))+'</b></span></div></div>'}
function monthlyReportData(month){
  var unpaid=[],paid=[];
  S.forEach(function(s){
    (s.schedule||[]).forEach(function(it){
      if(it.due&&it.due.slice(0,7)===month&&!it.paid_date)unpaid.push({sale:s,installment:it});
      if(it.paid_date&&it.paid_date.slice(0,7)===month)paid.push({sale:s,installment:it});
    });
  });
  unpaid.sort(function(a,b){return a.installment.due.localeCompare(b.installment.due)||a.sale.name.localeCompare(b.sale.name)});
  paid.sort(function(a,b){return a.installment.paid_date.localeCompare(b.installment.paid_date)||a.sale.name.localeCompare(b.sale.name)});
  return{unpaid:unpaid,paid:paid};
}
function renderMonthlyReport(){
  var summary=$("collection-summary");if(!summary)return;
  var data=monthlyReportData(reportMonth),unpaidTotal=data.unpaid.reduce(function(sum,row){return sum+(Number(row.installment.amt)||0)},0);
  var paidTotal=data.paid.reduce(function(sum,row){return sum+(Number(row.installment.paid_amount)||0)},0);
  var asOf=isoDate(val("overdue-date")),lateRows=asOf?overdueInstallments(asOf):[],lateAccounts={};
  lateRows.forEach(function(row){lateAccounts[row.sale.serial]=true});
  summary.innerHTML='<div class="grid collection-stats">'+
    c("Unpaid installments due this month",data.unpaid.length,rs(unpaidTotal)+" waiting to be collected","!")+ 
    c("Installments paid this month",data.paid.length,rs(paidTotal)+" received","✓")+
    c("Overdue customer accounts",Object.keys(lateAccounts).length,asOf?"As of "+fd(asOf)+" · unpaid past due date and grace":"Enter a valid date as DD/MM/YYYY","↗")+
    c("Active customer accounts",S.filter(function(s){return rem(s)>0}).length,"Plans with an outstanding balance","♙")+
    c("Total customer accounts",S.length,"Completed plans stay saved in account history","▤")+'</div>';
  $("csv-unpaid").disabled=!data.unpaid.length;
  $("csv-unpaid").textContent="↓ Download unpaid CSV · "+data.unpaid.length;
  $("pdf-overdue").disabled=!lateRows.length;
  $("pdf-overdue").textContent="▤ Late customer call list PDF · "+Object.keys(lateAccounts).length;
  $("pdf-overdue").title=lateRows.length?"Download the late customer call list":"No unpaid installments are late for the selected date";
  $("collection-help").textContent=!asOf
    ?"Overdue report ke liye date DD/MM/YYYY format mein enter karein."
    :lateRows.length
      ?"PDF mein sirf late, unpaid customers ayenge. Print dialog mein “Save as PDF” choose karein."
      :"Is date tak koi qist late nahi hui, is liye call-list PDF nahi banegi. Qist due date ke baad unpaid rahe to list mein aa jayegi.";
}
function overdueInstallments(asOf){
  var cutoff=addD(asOf,-Number(M.grace||0)),rows=[];
  S.forEach(function(s){(s.schedule||[]).forEach(function(it){
    if(!it.paid_date&&it.due&&it.due<cutoff)rows.push({sale:s,installment:it});
  })});
  rows.sort(function(a,b){return a.installment.due.localeCompare(b.installment.due)||a.sale.name.localeCompare(b.sale.name)});
  return rows;
}
function downloadCsv(filename,rows){
  var text="\ufeff"+rows.map(function(row){return row.map(function(value){return '"'+String(value==null?"":value).replace(/"/g,'""')+'"'}).join(",")}).join("\n");
  var url=URL.createObjectURL(new Blob([text],{type:"text/csv;charset=utf-8"}));
  var link=document.createElement("a");link.href=url;link.download=filename;link.click();
  setTimeout(function(){URL.revokeObjectURL(url)},1000);
}
function exportUnpaidCsv(){
  var data=monthlyReportData(reportMonth);
  var rows=[["Customer ID","Customer","Phone","CNIC","Mobile model","RAM / storage","IMEI","Installment number","Total installments","Due date","Installment amount","Paid installments","Remaining installments","Outstanding balance"]];
  data.unpaid.forEach(function(row){
    var s=row.sale,it=row.installment;
    rows.push([s.serial,s.name,s.phone,s.cnic,s.product_name,s.product_variant,s.imei,it.no,s.n,fd(it.due),it.amt,s.np,Math.max(0,s.n-s.np),rem(s)]);
  });
  downloadCsv("unpaid-installments-"+reportMonth+".csv",rows);
}
function saveOverduePdf(){
  var asOf=isoDate(val("overdue-date"));
  if(!asOf)return alert("Enter a valid overdue report date as DD/MM/YYYY.");
  var rows=overdueInstallments(asOf);
  var accounts={};
  rows.forEach(function(row){
    if(!accounts[row.sale.serial])accounts[row.sale.serial]={sale:row.sale,installments:[]};
    accounts[row.sale.serial].installments.push(row.installment);
  });
  var total=rows.reduce(function(sum,row){return sum+(Number(row.installment.amt)||0)},0);
  var accountRows=Object.keys(accounts).map(function(serial){return accounts[serial]}).sort(function(a,b){return a.sale.name.localeCompare(b.sale.name)});
  var body=accountRows.map(function(account){
    var s=account.sale,accountTotal=account.installments.reduce(function(sum,it){return sum+(Number(it.amt)||0)},0);
    var installments=account.installments.map(function(it){
      return '<div class="late-installment">#'+it.no+' · '+esc(fd(it.due))+' · '+rs(it.amt)+'</div>';
    }).join("");
    return '<tr><td>'+esc(s.serial)+'</td><td><strong>'+esc(s.name)+'</strong><br>'+esc(s.phone)+'</td><td>'+esc(s.product_name)+(s.product_variant?'<br>'+esc(s.product_variant):'')+'</td><td>'+installments+'<strong class="late-total">Total: '+rs(accountTotal)+'</strong></td></tr>';
  }).join("");
  var html='<article class="paid-report overdue-report"><header><p class="paid-report-kicker">'+esc(M.shop)+'</p><h1>Late Customer Call List</h1><p>Customers with unpaid installments after the due date · As of '+esc(fd(asOf))+'</p></header>'+
    '<div class="paid-report-total"><span>'+Object.keys(accounts).length+' customer(s) to contact · '+rows.length+' late installment(s)</span><strong>'+rs(total)+' overdue</strong></div>'+
    '<table class="call-list-table"><thead><tr><th>Customer ID</th><th>Customer / phone</th><th>Mobile</th><th>Late qist(s) / amount</th></tr></thead><tbody>'+
    (body||'<tr><td colspan="4">No late customers to contact for this date.</td></tr>')+'</tbody></table>'+
    '<footer>Paid installments and completed accounts are not included · Generated '+esc(fd(today()))+'</footer></article>';
  out(html,"report-print","Late-customer-call-list-"+asOf);
}
function settings(){
  return '<div class="panel" style="margin-bottom:13px"><h3>Business profile</h3><p class="mu">Your business name appears on printed receipts and account statements.</p><label for="s_shop">Business name</label><input id="s_shop" value="'+esc(M.shop)+'">'+
  '<label for="s_g">Extra grace days after the 4th (0 = late from the 5th)</label><input id="s_g" type="number" min="0" value="'+esc(M.grace)+'">'+
  '<label for="s_r">Payment reminder printed before due date (days)</label><input id="s_r" type="number" min="0" max="30" value="'+esc(M.reminder_days==null?5:M.reminder_days)+'">'+
  '<label for="s_u">Admin username</label><input id="s_u" value="'+esc(M.user)+'"><label for="s_p">New password <span class="mu">(leave blank to keep current password)</span></label><input id="s_p" type="password" autocomplete="new-password">'+
  '<button class="pr" id="s_ok">Save changes</button></div>'+
  '<div class="panel"><h3>Export customer accounts</h3><p class="mu">Download installment plan details as a CSV file compatible with spreadsheet apps.</p><button id="csv">↓ Download CSV</button></div>';
}

/* ---------- wiring ---------- */
function wire(){
  var b;
  if(b=$("ns"))b.onclick=saleForm;
  if(b=$("np"))b.onclick=function(){prodForm()};
  if(b=$("global-search"))b.oninput=function(){q=this.value;if(tab!=="sales"){tab="sales";each(".tabs button",function(x){x.classList.toggle("on",x.dataset.t===tab)});shell()}else fill()};
  if(b=$("status-filter")){b.value=statusFilter;b.onchange=function(){statusFilter=this.value;fill()}}
  if(b=$("report-month"))b.onchange=function(){reportMonth=this.value||today().slice(0,7);renderMonthlyReport()};
  if(b=$("overdue-date")){b.oninput=renderMonthlyReport;b.onchange=renderMonthlyReport}
  if($("overdue-date"))datePicker("overdue-date","overdue-date-native","overdue-date-button",renderMonthlyReport);
  if(b=$("csv-unpaid"))b.onclick=exportUnpaidCsv;
  if(b=$("pdf-overdue"))b.onclick=saveOverduePdf;
  each("[data-s]",function(e){e.onclick=function(){saleView(e.dataset.s)}});
  each("[data-goto]",function(e){e.onclick=function(){tab=e.dataset.goto;each(".tabs button",function(x){x.classList.toggle("on",x.dataset.t===tab)});shell()}});
  if(b=$("quick-plan"))b.onclick=saleForm;
  if(b=$("quick-stock"))b.onclick=function(){tab="stock";each(".tabs button",function(x){x.classList.toggle("on",x.dataset.t===tab)});shell();prodForm()};
  if(b=$("quick-customers"))b.onclick=function(){tab="sales";q="";statusFilter="all";$("global-search").value="";each(".tabs button",function(x){x.classList.toggle("on",x.dataset.t===tab)});shell();$("global-search").focus()};
  if(b=$("quick-settings"))b.onclick=function(){tab="set";each(".tabs button",function(x){x.classList.toggle("on",x.dataset.t===tab)});shell()};
  each("[data-ep]",function(e){e.onclick=function(){prodForm(e.dataset.ep)}});
  each("[data-as]",function(e){e.onclick=function(){stockForm(e.dataset.as)}});
  each("[data-dp]",function(e){e.onclick=function(){var p=prod(e.dataset.dp);
    dlg('<h3>Delete product?</h3><p>'+esc(p.name)+'</p><div class="acts"><button data-x>Cancel</button><button class="pr" id="ok">Delete</button></div>',function(){
      $("ok").onclick=function(){call("/api/products/"+p.id,"DELETE").then(function(){$("dlg").close();return reload()}).catch(fail)}})}});
  if(b=$("s_ok"))b.onclick=function(){
    call("/api/settings","PUT",{shop:val("s_shop"),grace:val("s_g"),reminder_days:val("s_r"),user:val("s_u"),pass:$("s_p").value}).then(function(){toast("Changes saved");return reload()}).catch(fail)};
  if(b=$("csv"))b.onclick=function(){
    var rows=[["Customer ID","Sale date","Customer","Phone","CNIC","Product","RAM / storage","Cash price","Plan total","Product cost","Booked gross profit","Down payment","Months","Monthly installment","Paid installments","Remaining installments","Overdue installments","Balance","Identity verification"]];
    S.forEach(function(s){rows.push([s.serial,s.sale_date,s.name,s.phone,s.cnic,s.product_name,s.product_variant,s.cash_price,s.total,s.product_cost,s.profit,s.advance,s.months,s.monthly,s.np,s.n-s.np,s.nl,rem(s),s.verification_status])});
    downloadCsv("qist-"+today()+".csv",rows)};
}
function dlg(h,after){var d=$("dlg");d.innerHTML=h;
  each("#dlg [data-x]",function(x){x.onclick=function(ev){ev.preventDefault();d.close()}});
  if(!d.open)d.showModal();if(after)after()}
function busy(btn,p){btn.disabled=true;return p.catch(function(e){btn.disabled=false;fail(e)})}

/* ---------- forms ---------- */
function prodForm(id){var p=id?prod(id):{};
  dlg('<div class="product-form"><div class="product-form-head"><span class="product-form-icon" aria-hidden="true">▦</span><div><p class="eyebrow">INVENTORY</p><h3>'+(id?'Edit product':'Add a product')+'</h3><p class="mu">Enter the device details, pricing, and stock quantity.</p></div></div>'+
  '<section class="product-form-section"><h4>Product details</h4><div class="form-grid">'+
  '<div><label for="f_n">Product name / model</label><input id="f_n" list="mobile-models" autocomplete="off" required value="'+esc(p.name||"")+'" placeholder="Type a brand or model to see suggestions"><datalist id="mobile-models">'+mobileModels.map(function(name){return '<option value="'+esc(name)+'"></option>'}).join("")+'</datalist><small class="field-help">Choose a suggestion or enter any custom model name.</small></div>'+
  '<div><label for="f_c">Color <span class="mu">(optional)</span></label><input id="f_c" value="'+esc(p.color||"")+'" placeholder="e.g. Black"></div>'+
  '<div><label for="f_ram">RAM <span class="mu">(optional)</span></label><select id="f_ram"><option value="">Select RAM</option>'+["2","3","4","6","8","12","16","18"].map(function(v){return '<option value="'+v+'" '+(String(p.ram||"")===v?'selected':'')+'>'+v+' GB</option>'}).join("")+'</select></div>'+
  '<div><label for="f_storage">Storage <span class="mu">(optional)</span></label><select id="f_storage"><option value="">Select storage</option>'+["16","32","64","128","256","512","1TB"].map(function(v){return '<option value="'+v+'" '+(String(p.storage||"")===v?'selected':'')+'>'+(v==="1TB"?"1 TB":v+" GB")+'</option>'}).join("")+'</select></div></div></section>'+
  '<section class="product-form-section"><h4>Pricing <span class="mu">· Pakistani rupees</span></h4><div class="form-grid">'+
  '<div><label for="f_p">Selling price <span class="required-mark">*</span></label><div class="money-field"><span>Rs</span><input id="f_p" type="number" min="1" step="0.01" required value="'+esc(p.price||"")+'" placeholder="0.00"></div></div>'+
  '<div><label for="f_k">Purchase cost <span class="mu">(optional)</span></label><div class="money-field"><span>Rs</span><input id="f_k" type="number" min="0" step="0.01" value="'+esc(p.cost||"")+'" placeholder="0.00"></div></div>'+
  '<p class="product-hint full">Adding purchase cost helps calculate the gross profit on each sale.</p></div></section>'+
  (id?'':'<section class="product-form-section"><h4>Opening stock</h4><div class="stock-input-row"><div><label for="f_q">Quantity available now</label><p class="mu">How many units of this model are currently in your shop?</p></div><input id="f_q" type="number" min="0" step="1" value="1"></div></section>')+
  '<div class="acts product-form-actions"><button data-x>Cancel</button><button class="pr" id="ok">Save product</button></div></div>',function(){
  $("ok").onclick=function(){if(!val("f_n")||!(+val("f_p")>0))return alert("Enter a product name and a valid selling price.");
    var o={name:val("f_n"),color:val("f_c"),ram:val("f_ram"),storage:val("f_storage"),price:+val("f_p"),cost:+val("f_k")||0};if(!id)o.qty=+val("f_q")||0;
    busy($("ok"),call(id?"/api/products/"+id:"/api/products",id?"PUT":"POST",o).then(function(){$("dlg").close();return reload()}))}})}
function stockForm(id){var p=prod(id);
  dlg('<h3>Add inventory</h3><p class="mu">'+esc(p.name)+' · Current stock: '+p.qty+'</p><label>Quantity to add</label><input id="f_q" type="number" min="1" value="1">'+
  '<div class="acts"><button data-x>Cancel</button><button class="pr" id="ok">Add</button></div>',function(){
  $("ok").onclick=function(){var n=+val("f_q");if(!(n>0))return;busy($("ok"),call("/api/products/"+id,"PUT",{addQty:n}).then(function(){$("dlg").close();return reload()}))}})}

function pick(inp,prev,key,st){inp.onchange=function(){var f=inp.files[0];if(!f)return;
  if(!f.type||f.type.indexOf("image/")!==0){alert("Choose an image file.");inp.value="";return}
  var im=new Image(),u=URL.createObjectURL(f);
  im.onerror=function(){URL.revokeObjectURL(u);alert("This image could not be opened.");inp.value=""};
  im.onload=function(){var r=Math.min(1,720/Math.max(im.width,im.height)),cv=document.createElement("canvas");cv.width=Math.max(1,Math.round(im.width*r));cv.height=Math.max(1,Math.round(im.height*r));
    var ctx=cv.getContext("2d");if(!ctx){URL.revokeObjectURL(u);alert("Image preview is unavailable in this browser.");return}
    ctx.drawImage(im,0,0,cv.width,cv.height);st[key]=cv.toDataURL("image/jpeg",.68);prev.innerHTML='<img class="pv" alt="Selected document preview" src="'+st[key]+'">';URL.revokeObjectURL(u)};im.src=u}}
function photoField(id,label,key,img){
  return '<div class="document-field"><label for="'+id+'">'+esc(label)+'</label><input id="'+id+'" type="file" accept="image/*" required><div id="preview-'+id+'"></div></div>';
}
function saleForm(){
  var av=P.filter(function(p){return +p.qty>0});
  if(!av.length)return dlg('<p>No available inventory. Add stock before creating an installment plan.</p><div class="acts"><button data-x>Close</button></div>');
  var img={};
  var guarantorFields=function(n){return '<div class="guarantor-card"><h5>Guarantor '+n+'</h5><div class="form-grid">'+
    '<div><label for="g'+n+'_name">Full name</label><input id="g'+n+'_name" required></div>'+
    '<div><label for="g'+n+'_relation">Relationship to customer</label><input id="g'+n+'_relation" required placeholder="e.g. Brother"></div>'+
    '<div><label for="g'+n+'_phone">Phone number</label><input id="g'+n+'_phone" type="tel" required></div>'+
    '<div><label for="g'+n+'_cnic">CNIC (13 digits)</label><input id="g'+n+'_cnic" required></div>'+
    '<div class="full"><div class="document-grid">'+photoField("g"+n+"_front","CNIC front · required","g"+n+"_front",img)+photoField("g"+n+"_back","CNIC back · required","g"+n+"_back",img)+'</div></div>'+
    '</div></div>'};
  dlg('<h3>New installment sale</h3><p class="mu">Complete customer verification, guarantor records, and payment terms before saving this sale.</p>'+
  '<section class="form-section"><h4>1. Product and installment plan</h4><p>Choose the device and confirm the full amount agreed with the customer.</p>'+
  '<label for="f_serial">Customer ID / account number <span class="mu">(optional)</span></label><input id="f_serial" maxlength="30" placeholder="e.g. 101 or C-101 · leave blank for automatic ID">'+
  '<label for="f_m">Product</label><select id="f_m">'+av.map(function(p){var variant=[p.ram&&p.ram+"GB RAM",p.storage&&(p.storage==="1TB"?"1TB":p.storage+"GB"),p.color].filter(Boolean).join(" · ");return '<option value="'+p.id+'">'+esc(p.name)+(variant?' · '+esc(variant):'')+' ('+p.qty+' available) · '+rs(p.price)+'</option>'}).join("")+'</select>'+
  '<div class="form-grid"><div><label for="f_i">IMEI / serial number</label><input id="f_i" placeholder="Optional"></div>'+
  '<div><label for="f_d">Sale date (DD/MM/YYYY)</label><span class="date-entry"><input id="f_d" type="text" inputmode="numeric" maxlength="10" placeholder="DD/MM/YYYY" value="'+dateInput(today())+'"><button type="button" class="date-picker" id="f_date_button" aria-label="Choose sale date">▦</button><input id="f_date_native" class="native-date-picker" type="date" value="'+today()+'" tabindex="-1" aria-hidden="true"></span></div>'+
  '<div><label for="f_t">Total installment sale price (Rs)</label><input id="f_t" type="number" min="1" value="'+esc(av[0].price)+'"></div>'+
  '<div><label for="f_a">Down payment (Rs)</label><input id="f_a" type="number" min="0" value="0"></div>'+
  '<div><label for="f_mo">Number of monthly installments</label><input id="f_mo" type="number" min="1" max="60" value="12"></div>'+
  '<div class="full"><label class="check-row"><input id="first_paid" type="checkbox"><span>Pay installment #1 today and print a payment receipt. The next unpaid installment will be selected automatically.</span></label></div></div><p class="mu" id="calc"></p></section>'+
  '<section class="form-section"><h4>2. Customer identity and contact</h4><p>Enter details as shown on the customer’s identity documents.</p>'+
  '<div class="form-grid"><div><label for="f_n">Customer full name</label><input id="f_n" required></div>'+
  '<div><label for="f_ph">Phone number</label><input id="f_ph" type="tel" required></div>'+
  '<div><label for="f_id">CNIC number (13 digits)</label><input id="f_id" required></div>'+
  '<div class="full"><label for="f_ad">Full address</label><input id="f_ad" required></div></div>'+
  '<div class="document-grid">'+photoField("customer_photo","Customer photo · required","photo",img)+photoField("customer_cnic_front","Customer CNIC front · required","customer_cnic_front",img)+photoField("customer_cnic_back","Customer CNIC back · required","customer_cnic_back",img)+'</div></section>'+
  '<section class="form-section"><h4>3. Guarantor verification</h4><p>Record two guarantors and attach both sides of each CNIC. Review identity documents manually before marking verified.</p>'+
  guarantorFields(1)+guarantorFields(2)+'</section>'+
  '<section class="form-section"><h4>4. Verification review</h4><p>Uploaded documents are stored with this account. The system does not verify CNICs against a government database.</p>'+
  '<label class="check-row"><input id="verification_ack" type="checkbox"><span>I have checked that the customer and both guarantors’ details and required images are present.</span></label></section>'+
  '<div class="acts"><button data-x>Cancel</button><button class="pr" id="ok">Save customer account</button></div>',function(){
  [["customer_photo","photo"],["customer_cnic_front","customer_cnic_front"],["customer_cnic_back","customer_cnic_back"],
    ["g1_front","g1_front"],["g1_back","g1_back"],["g2_front","g2_front"],["g2_back","g2_back"]].forEach(function(x){
      pick($(x[0]),$("preview-"+x[0]),x[1],img);
    });
  function calc(){
    var months=Number(val("f_mo")),totalCents=Math.round((Number(val("f_t"))||0)*100),advanceCents=Math.round((Number(val("f_a"))||0)*100);
    var financedCents=Math.max(0,totalCents-advanceCents);
    var saleDate=isoDate(val("f_d"));
    if(!saleDate){$("calc").innerHTML='<div class="installment-preview invalid">Enter a valid sale date as DD/MM/YYYY.</div>';return}
    if(!Number.isInteger(months)||months<1||months>60||financedCents<=0){$("calc").innerHTML='<div class="installment-preview invalid">Enter a valid plan amount and 1–60 installments to calculate the schedule.</div>';return}
    var monthlyCents=Math.floor(financedCents/months),finalCents=financedCents-monthlyCents*(months-1);
    var paidToday=$("first_paid").checked?monthlyCents:0,remainingCount=months-($("first_paid").checked?1:0);
    var dueMonth=new Date(saleDate+"T00:00:00");dueMonth.setDate(1);dueMonth.setMonth(dueMonth.getMonth()+1);dueMonth.setDate(4);
    var scheduleText=months===1?"1 installment × "+rs2(finalCents/100):(months-1)+" × "+rs2(monthlyCents/100)+" + final "+rs2(finalCents/100);
    $("calc").innerHTML='<div class="installment-preview"><div class="installment-preview-head"><b>Automatic installment calculation</b><span>Updates as you edit</span></div>'+
      '<div class="installment-preview-grid"><div><small>Financed amount</small><strong>'+rs(financedCents/100)+'</strong></div>'+
      '<div><small>Monthly installment</small><strong>'+rs2(monthlyCents/100)+'</strong></div>'+
      '<div><small>Final installment</small><strong>'+rs2(finalCents/100)+'</strong></div>'+
      '<div><small>First due date</small><strong>'+esc(fd(ds(dueMonth)))+'</strong></div></div>'+
      '<p>'+(months===1?'1 monthly installment':months+' monthly installments')+' · '+scheduleText+' · Due by the 4th each month'+
      ' · Remaining after today: '+rs2((financedCents-paidToday)/100)+' ('+remainingCount+' installment'+(remainingCount===1?'':'s')+')</p></div>';
  }
  datePicker("f_d","f_date_native","f_date_button",calc);
  $("f_m").onchange=function(){$("f_t").value=prod($("f_m").value).price;calc()};["f_t","f_a","f_mo","f_d"].forEach(function(i){$(i).oninput=calc;$(i).onchange=calc});$("first_paid").onchange=calc;calc();
  $("ok").onclick=function(){var t=+val("f_t"),a=+val("f_a")||0,m=+val("f_mo"),firstPaid=$("first_paid").checked,saleDate=isoDate(val("f_d"));
    var customerCnic=val("f_id").replace(/\D/g,""), phone=val("f_ph").replace(/\D/g,"");
    var g1={name:val("g1_name"),relation:val("g1_relation"),phone:val("g1_phone"),cnic:val("g1_cnic"),cnic_front:img.g1_front,cnic_back:img.g1_back};
    var g2={name:val("g2_name"),relation:val("g2_relation"),phone:val("g2_phone"),cnic:val("g2_cnic"),cnic_front:img.g2_front,cnic_back:img.g2_back};
    if(!val("f_n")||phone.length<10||customerCnic.length!==13||!val("f_ad")||!g1.name||!g1.relation||g1.phone.replace(/\D/g,"").length<10||g1.cnic.replace(/\D/g,"").length!==13||!g2.name||!g2.relation||g2.phone.replace(/\D/g,"").length<10||g2.cnic.replace(/\D/g,"").length!==13)
      return alert("Complete the customer and both guarantors’ required name, phone, CNIC, address, and relationship fields.");
    if(!img.photo||!img.customer_cnic_front||!img.customer_cnic_back||!g1.cnic_front||!g1.cnic_back||!g2.cnic_front||!g2.cnic_back)
      return alert("Upload the customer photo and front/back CNIC images for the customer and both guarantors.");
    if(!$("verification_ack").checked)return alert("Confirm that you have reviewed the customer and guarantor details.");
    if(!saleDate)return alert("Enter a valid sale date as DD/MM/YYYY.");
    if(!(t>0)||!(m>0)||m>60||a<0||a>=t)return alert("Enter a valid sale price, down payment, and 1–60 monthly installments.");
    var product=prod(val("f_m"));
    busy($("ok"),call("/api/sales","POST",{serial:val("f_serial"),product_id:val("f_m"),imei:val("f_i"),name:val("f_n"),phone:val("f_ph"),cnic:val("f_id"),address:val("f_ad"),
      guarantors:[g1,g2],photo:img.photo,customer_cnic_front:img.customer_cnic_front,customer_cnic_back:img.customer_cnic_back,
      first_installment_paid:firstPaid,total:t,advance:a,months:m,date:saleDate}).then(function(r){
        $("dlg").close();
        return reload().then(function(){return call("/api/sales/"+r.id)}).then(function(s){
          toast("Customer account saved · "+s.serial);
          if(firstPaid) printRcpt(s,1);
        })}))}})}

function editPhotoField(id,label,key,img){
  var current=img[key]?'<img class="pv" alt="'+esc(label)+'" src="'+esc(img[key])+'">':'<p class="mu">No saved image. Upload one to complete verification.</p>';
  return '<div class="document-field"><label for="'+id+'">'+esc(label)+' · optional replacement</label><input id="'+id+'" type="file" accept="image/*"><div id="preview-'+id+'">'+current+'</div></div>';
}
function editCustomerForm(s){
  var existing=s.guarantors||[],guarantors=[existing[0]||{},existing[1]||{}];
  var img={
    photo:s.photo||"",customer_cnic_front:s.customer_cnic_front||s.cnic_img||"",customer_cnic_back:s.customer_cnic_back||"",
    g1_front:guarantors[0].cnic_front||"",g1_back:guarantors[0].cnic_back||"",
    g2_front:guarantors[1].cnic_front||"",g2_back:guarantors[1].cnic_back||""
  };
  function guarantorForm(n,g){
    return '<div class="guarantor-card"><h5>Guarantor '+n+'</h5><div class="form-grid">'+
      '<div><label for="edit_g'+n+'_name">Full name</label><input id="edit_g'+n+'_name" value="'+esc(g.name||'')+'" required></div>'+
      '<div><label for="edit_g'+n+'_relation">Relationship to customer</label><input id="edit_g'+n+'_relation" value="'+esc(g.relation||'')+'" required></div>'+
      '<div><label for="edit_g'+n+'_phone">Phone number</label><input id="edit_g'+n+'_phone" type="tel" value="'+esc(g.phone||'')+'" required></div>'+
      '<div><label for="edit_g'+n+'_cnic">CNIC (13 digits)</label><input id="edit_g'+n+'_cnic" value="'+esc(g.cnic||'')+'" required></div>'+
      '<div class="full"><div class="document-grid">'+editPhotoField('edit_g'+n+'_front','CNIC front','g'+n+'_front',img)+editPhotoField('edit_g'+n+'_back','CNIC back','g'+n+'_back',img)+'</div></div>'+
      '</div></div>';
  }
  dlg('<h3>Edit customer / verification details</h3><p class="mu">Correct the customer, guarantor, or document details. Existing images are kept unless replaced.</p>'+
  '<div class="form-grid"><div><label for="edit_serial">Customer ID</label><input id="edit_serial" maxlength="30" value="'+esc(s.serial)+'" required></div>'+
  '<div><label for="edit_name">Customer full name</label><input id="edit_name" value="'+esc(s.name||'')+'" required></div>'+
  '<div><label for="edit_phone">Phone number</label><input id="edit_phone" type="tel" value="'+esc(s.phone||'')+'" required></div>'+
  '<div><label for="edit_cnic">CNIC (13 digits)</label><input id="edit_cnic" value="'+esc(s.cnic||'')+'" required></div>'+
  '<div class="full"><label for="edit_address">Full address</label><input id="edit_address" value="'+esc(s.address||'')+'" required></div></div>'+
  '<section class="form-section"><h4>Customer photo and CNIC</h4><div class="document-grid">'+
  editPhotoField("edit_photo","Customer photo","photo",img)+editPhotoField("edit_customer_front","Customer CNIC front","customer_cnic_front",img)+editPhotoField("edit_customer_back","Customer CNIC back","customer_cnic_back",img)+'</div></section>'+
  '<section class="form-section"><h4>Guarantor details and CNICs</h4>'+guarantorForm(1,guarantors[0])+guarantorForm(2,guarantors[1])+'</section>'+
  '<p class="mu">Saving changes will set identity status back to pending review until verified again.</p>'+
  '<div class="acts"><button id="cancel-edit">Cancel</button><button class="pr" id="save-edit">Save customer details</button></div>',function(){
    [["edit_photo","photo"],["edit_customer_front","customer_cnic_front"],["edit_customer_back","customer_cnic_back"],
      ["edit_g1_front","g1_front"],["edit_g1_back","g1_back"],["edit_g2_front","g2_front"],["edit_g2_back","g2_back"]].forEach(function(field){
      pick($(field[0]),$("preview-"+field[0]),field[1],img);
    });
    $("cancel-edit").onclick=function(){$("dlg").close();saleView(s.id)};
    $("save-edit").onclick=function(){
      var g1={name:val("edit_g1_name"),relation:val("edit_g1_relation"),phone:val("edit_g1_phone"),cnic:val("edit_g1_cnic"),cnic_front:img.g1_front,cnic_back:img.g1_back};
      var g2={name:val("edit_g2_name"),relation:val("edit_g2_relation"),phone:val("edit_g2_phone"),cnic:val("edit_g2_cnic"),cnic_front:img.g2_front,cnic_back:img.g2_back};
      busy($("save-edit"),call("/api/sales/"+s.id,"PATCH",{
        action:"edit_customer",serial:val("edit_serial"),name:val("edit_name"),phone:val("edit_phone"),cnic:val("edit_cnic"),
        address:val("edit_address"),photo:img.photo,customer_cnic_front:img.customer_cnic_front,customer_cnic_back:img.customer_cnic_back,
        guarantors:[g1,g2]
      }).then(function(){
        $("dlg").close();toast("Customer details updated · verification pending");
        return reload().then(function(){saleView(s.id)});
      }));
    };
  });
}

function saleView(id){
  call("/api/sales/"+id).then(function(s){var i=dinfo(s);
  var verification=s.verification_status==="verified";
  var guarantors=s.guarantors||[];
  var documentsComplete=!!(s.photo&&(s.customer_cnic_front||s.cnic_img)&&s.customer_cnic_back&&guarantors.length===2&&guarantors.every(function(g){return g.cnic_front&&g.cnic_back}));
  var documents=function(label,src){return src?'<div class="document-field"><img class="pv" alt="'+esc(label)+'" src="'+esc(src)+'"><div class="mu">'+esc(label)+'</div></div>':''};
  var guarantorHtml=guarantors.map(function(g,n){return '<div class="guarantor-card"><h5>Guarantor '+(n+1)+' · '+esc(g.name)+'</h5><p class="mu">'+esc(g.relation)+' · '+esc(g.phone)+' · CNIC '+esc(g.cnic)+'</p><div class="document-grid">'+documents('CNIC front',g.cnic_front)+documents('CNIC back',g.cnic_back)+'</div></div>'}).join("");
  var rows=s.sched.map(function(it){var st=stat(it);
    return '<tr><td>'+it.no+'</td><td>'+esc(fd(it.due))+'</td><td>'+rs(it.amt)+'</td><td><span class="tag '+(st==="paid"?"good":st==="late"?"bad":"")+'">'+(st==="paid"?"Paid "+esc(fd(it.paid_date)):st==="late"?"Overdue":"Upcoming")+'</span></td><td>'+
    (it.paid_date?'<button class="sm" data-rp="'+it.no+'">Receipt</button> <button class="sm dg" data-un="'+it.no+'" title="Undo payment">Undo</button>':'<button class="sm pr" data-pay="'+it.no+'">Record payment</button>')+'</td></tr>'}).join("");
  dlg('<h3>'+esc(s.name)+' <span class="tag">'+esc(s.serial)+'</span></h3><span class="tag verification-badge '+(verification?'good':'')+'">'+(verification?'Identity checked':'Pending manual verification')+'</span><p class="mu">'+esc(s.phone)+(s.cnic?' · CNIC '+esc(s.cnic):'')+(s.address?'<br>'+esc(s.address):'')+'</p>'+
  '<section class="form-section"><h4>Customer verification documents</h4><div class="document-grid">'+documents('Customer photo',s.photo)+documents('CNIC front',s.customer_cnic_front||s.cnic_img)+documents('CNIC back',s.customer_cnic_back)+'</div></section>'+
  (guarantorHtml?'<section class="form-section"><h4>Guarantors</h4>'+guarantorHtml+'</section>':'<section class="form-section"><h4>Guarantors</h4><p>Guarantor details are not available on this legacy account.</p></section>')+
  '<section class="form-section"><h4>'+esc(s.product_name)+(s.product_variant?' · '+esc(s.product_variant):'')+'</h4><p>Customer ID '+esc(s.serial)+(s.imei?' · IMEI '+esc(s.imei):'')+' · Sold '+esc(fd(s.sale_date))+'</p>'+
  '<p>Sale price '+rs(s.total)+' · Down payment '+rs(s.advance)+' · '+esc(planTerms(s))+
  (s.product_cost!=null?' · Estimated gross profit '+rs(s.profit):'')+'</p><p>Paid: <b>'+i.np+'</b> · Remaining installments: <b>'+(s.sched.length-i.np)+'</b> · Overdue: <b>'+i.nl+'</b> · Balance: <b>'+rs(i.rem)+'</b></p></section>'+
  '<table><tr><th>#</th><th>Due date</th><th>Amount</th><th>Status</th><th>Actions</th></tr>'+rows+'</table>'+
  '<div class="acts"><button class="sm" id="edit-customer">Edit customer details</button>'+(!verification&&documentsComplete?'<button class="sm pr" id="verify">Mark identity verified</button>':'')+'<button class="sm dg" id="del">Delete plan</button><button data-x>Close</button></div>',function(){
  each("[data-pay]",function(e){e.onclick=function(){payForm(s,+e.dataset.pay)}});
  each("[data-rp]",function(e){e.onclick=function(){printRcpt(s,+e.dataset.rp)}});
  each("[data-un]",function(e){e.onclick=function(){if(confirm("Undo this installment payment? The account balance will be updated."))call("/api/sales/"+id+"/pay","POST",{no:+e.dataset.un,undo:true}).then(function(){return reload()}).then(function(){saleView(id)}).catch(fail)}});
  $("edit-customer").onclick=function(){editCustomerForm(s)};
  if($("verify"))$("verify").onclick=function(){call("/api/sales/"+id,"PATCH",{verification_status:"verified"}).then(function(){toast("Customer identity marked as verified");return reload()}).then(function(){saleView(id)}).catch(fail)};
  $("del").onclick=function(){if(confirm("Permanently delete the complete account for "+s.name+"?"))call("/api/sales/"+id,"DELETE").then(function(){$("dlg").close();return reload()}).catch(fail)}})}).catch(fail)}
function payForm(s,no){var it=s.sched[no-1];
  dlg('<h3>Record installment payment #'+no+'</h3><p class="mu">'+esc(s.name)+' · Due '+esc(fd(it.due))+'</p><label for="f_d">Payment date (DD/MM/YYYY)</label><span class="date-entry"><input id="f_d" type="text" inputmode="numeric" maxlength="10" placeholder="DD/MM/YYYY" value="'+dateInput(today())+'"><button type="button" class="date-picker" id="f_date_button" aria-label="Choose payment date">▦</button><input id="f_date_native" class="native-date-picker" type="date" value="'+today()+'" tabindex="-1" aria-hidden="true"></span><label>Scheduled installment amount (Rs)</label><input id="f_a" type="number" value="'+it.amt+'" readonly><p class="mu">This account records one full payment per installment. The scheduled amount cannot be changed here.</p>'+
  '<div class="acts"><button data-x>Cancel</button><button class="pr" id="ok">Record payment & print receipt</button></div>',function(){
  datePicker("f_d","f_date_native","f_date_button");
  $("ok").onclick=function(){var a=+val("f_a"),paymentDate=isoDate(val("f_d"));if(!(a>0))return;
    if(!paymentDate)return alert("Enter a valid payment date as DD/MM/YYYY.");
    busy($("ok"),call("/api/sales/"+s.id+"/pay","POST",{no:no,amount:a,date:paymentDate}).then(function(){
      return reload().then(function(){return call("/api/sales/"+s.id)});
    }).then(function(updated){
      $("dlg").close();
      saleView(updated.id);
      printRcpt(updated,no);
    }))}})}

/* ---------- printing ---------- */
function out(h,kind,title){
  var receipt=$("rcpt"),previousTitle=document.title;
  receipt.className=kind||"receipt-print";receipt.innerHTML=h;
  if(title)document.title=title;
  setTimeout(function(){window.print();if(title)document.title=previousTitle},200);
}
function printRcpt(s,no){var it=s.sched[no-1],i=dinfo(s);
  var remaining=Math.max(0,s.sched.length-i.np);
  var late=it.paid_date>addD(it.due,Number(M.grace||0));
  var paymentStatus=late?'<span class="tag bad">PAID LATE</span>':'<span class="tag good">PAID ON TIME</span>';
  var next=i.next?'<tr><td>Next installment due</td><td>'+esc(fd(i.next.due))+' · '+rs(i.next.amt)+'</td></tr>':'';
  out('<article class="receipt-card">'+
    '<header class="receipt-header"><span class="receipt-mark">Q</span><h2>'+esc(M.shop)+'</h2><p>INSTALLMENT PAYMENT RECEIPT</p></header>'+
    '<div class="receipt-number"><span>RECEIPT / CUSTOMER ID</span><strong>'+esc(s.serial)+'-'+String(no).padStart(2,'0')+'</strong></div>'+
    '<div class="receipt-summary"><span>PAYMENT RECEIVED</span><strong>'+rs(it.paid_amount)+'</strong></div>'+
    '<table class="receipt-details">'+
    '<tr><td>Payment date</td><td>'+esc(fd(it.paid_date))+'</td></tr>'+
    '<tr><td>Payment status</td><td>'+paymentStatus+'</td></tr>'+
    '<tr><td>Customer</td><td>'+esc(s.name)+'</td></tr>'+
    '<tr><td>Phone</td><td>'+esc(s.phone)+'</td></tr>'+
    '<tr><td>Mobile</td><td>'+esc(s.product_name)+(s.product_variant?'<br>'+esc(s.product_variant):'')+(s.imei?'<br>IMEI: '+esc(s.imei):'')+'</td></tr>'+
    '<tr><td>Total plan amount</td><td>'+rs(s.total)+'</td></tr>'+
    '<tr><td>Down payment</td><td>'+rs(s.advance)+'</td></tr>'+
    '<tr><td>Installment</td><td>#'+no+' of '+s.sched.length+' · '+rs(it.amt)+'</td></tr>'+
    '<tr><td>Installment due date</td><td>'+esc(fd(it.due))+'</td></tr>'+
    '<tr><td>Installments paid</td><td>'+i.np+' of '+s.sched.length+'</td></tr>'+
    '<tr><td>Installments remaining</td><td>'+remaining+'</td></tr>'+
    '<tr class="receipt-balance"><td>Balance remaining</td><td>'+rs(i.rem)+'</td></tr>'+
    next+
    '</table>'+
    '<p class="receipt-thanks">'+(i.next?'Please pay the next installment by its due date.':'This plan is fully paid. Thank you.')+'</p>'+
    '<footer class="receipt-signatures"><span>Customer signature</span><span>Authorized signature</span></footer>'+
    '<p class="receipt-footer">Computer-generated payment record · Keep this receipt for your records</p>'+
    '</article>',"receipt-print")}
/* ---------- login / start / install ---------- */
function showLogin(){$("startup").hidden=true;$("app").hidden=true;$("login").hidden=false}
function start(){return refresh().then(function(){$("startup").hidden=true;$("login").hidden=true;$("app").hidden=false;shell()})}
function tryLogin(){call("/api/login","POST",{user:val("lu"),pass:$("lp").value}).then(function(){$("le").textContent="";$("lp").value="";return start()}).catch(function(e){$("le").textContent=e.message})}
each(".tabs button",function(b){b.onclick=function(){tab=b.dataset.t;each(".tabs button",function(x){x.classList.toggle("on",x===b)});shell()}});
$("lb").onclick=tryLogin;$("lp").onkeydown=function(e){if(e.key==="Enter")tryLogin()};
$("out").onclick=function(){call("/api/login","DELETE").then(function(){location.reload()})};
window.addEventListener("beforeinstallprompt",function(e){e.preventDefault();deferred=e;$("inst").hidden=false});
$("inst").onclick=function(){if(deferred){deferred.prompt();deferred=null;$("inst").hidden=true}};
if("serviceWorker" in navigator)navigator.serviceWorker.register("/sw.js").catch(function(){});
call("/api/login").then(function(j){if(j.ok)return start();showLogin()}).catch(function(){showLogin()});
})();
