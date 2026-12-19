"use strict";
var MOVIES=[
{id:"eetha",name:"Eetha",cat:"Bollywood",lang:"Hindi",date:"11 Dec 2026",c:"#7b1e3a",about:"A new Bollywood release showing this December."},
{id:"fauzi",name:"Fauzi",cat:"Lollywood",lang:"Urdu",date:"Dec 2026",c:"#14532d",about:"A Pakistani action film now in cinemas."},
{id:"king",name:"King",cat:"Bollywood",lang:"Hindi",date:"Dec 2026",c:"#7c2d12",about:"A big Bollywood action drama."},
{id:"avengers",name:"Avengers: Doomsday",cat:"Hollywood",lang:"English",date:"18 Dec 2026",c:"#1e3a8a",about:"Earth's heroes return for a new battle."},
{id:"dune",name:"Dune: Part Three",cat:"Hollywood",lang:"English",date:"Dec 2026",c:"#78350f",about:"The desert saga reaches its final chapter."},
{id:"maula",name:"The Legend of Maula Jatt",cat:"Lollywood",lang:"Punjabi",date:"Classic",c:"#581c87",about:"A famous Punjabi action epic."},
{id:"inception",name:"Inception",cat:"Hollywood",lang:"English",date:"Classic",c:"#0f4c5c",about:"A thief enters dreams to steal secrets."},
{id:"idiots",name:"3 Idiots",cat:"Bollywood",lang:"Hindi",date:"Classic",c:"#9a3412",about:"Three friends, engineering college, and a lesson about following your passion."},
{id:"squid",name:"Squid Game",cat:"Series",lang:"Korean",date:"Episodes 1-2 per show",c:"#9d174d",about:"Players risk everything in deadly children's games for a huge prize."},
{id:"heist",name:"Money Heist",cat:"Series",lang:"Spanish",date:"Episodes 1-2 per show",c:"#991b1b",about:"A mastermind leads a team in a plan to rob the Royal Mint."},
{id:"stranger",name:"Stranger Things",cat:"Series",lang:"English",date:"Episodes 1-2 per show",c:"#312e81",about:"Friends in a small town face strange events and a hidden world."},
{id:"ehd",name:"Ehd-e-Wafa",cat:"Series",lang:"Urdu",date:"Episodes 1-2 per show",c:"#065f46",about:"A Pakistani drama about friendship, duty and courage."}];
var HALLS=["Hall 1 - Main Auditorium","Hall 2 - Student Centre Hall","Hall 3 - Seminar Hall"];
var PRICE_LABEL={800:"Standard",1000:"Gold",1300:"Premium"};
function $(id){return document.getElementById(id);}
function rs(n){return "Rs. "+n.toLocaleString("en-US");}
function load(k){try{return JSON.parse(localStorage.getItem(k));}catch(e){return null;}}
function save(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}
var cur=null,NL=String.fromCharCode(10);
function saveTicket(){if(!cur){return;}
  var t=["MOVIEFLIX BOOKING","=================","Reference: "+cur.ref,"Movie: "+cur.movie,"Hall: "+cur.hall,"Venue: IoBM, Korangi Creek, Karachi 75190","Date: "+cur.date,"Time: "+cur.time,"Seats: "+cur.seats.join(", "),"Type: "+cur.type,"Total: "+rs(cur.total),"Payment: "+cur.way+" (checking)","Name: "+cur.name,"Booked as: "+cur.who,"Contact: movieflix@gmail.com","","Full refund if cancelled 6+ hours before the show."].join(NL);
  var a=document.createElement("a");a.href=URL.createObjectURL(new Blob([t],{type:"text/plain"}));a.download="MovieFlix-"+cur.ref+".txt";a.click();}
function phoneOK(p){return /^03\d{9}$/.test(p);}
function find(id){for(var i=0;i<MOVIES.length;i++){if(MOVIES[i].id===id){return MOVIES[i];}}return null;}
var page=document.body.getAttribute("data-page");
$("menuBtn").onclick=function(){$("nav").classList.toggle("open");};

function pic(m){return '<img class="thumb" src="images/posters/'+m.id+'.jpg" onerror="this.onerror=null;this.src=\'images/'+m.id+'.svg\'" alt="'+m.name+'">';}
function card(m){return '<div class="card mv">'+pic(m)+'<span class="tag">'+m.cat+'</span><h3>'+m.name+'</h3><p>'+m.lang+' &middot; '+m.date+'</p><a class="btn" href="movie.html?m='+m.id+'">Details</a> <a class="btn alt" href="showtime.html?m='+m.id+'">Book</a></div>';}
function showList(){
  var q=$("search").value.toLowerCase(),c=$("cat").value,h="",n=0;
  MOVIES.forEach(function(m){
    if((c==="all"||m.cat===c)&&m.name.toLowerCase().indexOf(q)>-1){n++;
      h+=card(m);}
  });
  $("list").innerHTML=h;$("none").hidden=n>0;
}
if(page==="index"){var fh="";MOVIES.forEach(function(m){if("eetha avengers dune idiots squid heist stranger ehd".indexOf(m.id)>-1){fh+=card(m);}});$("feat").innerHTML=fh;}
if(page==="movies"){var qc=new URLSearchParams(location.search).get("c");if(qc){$("cat").value=qc;}$("search").oninput=showList;$("cat").onchange=showList;showList();}

if(page==="movie"){
  var m=find(new URLSearchParams(location.search).get("m"))||MOVIES[0];
  $("detail").innerHTML='<div class="dgrid">'+pic(m)+'<div><span class="tag">'+m.cat+'</span><h1>'+m.name+'</h1><p>'+m.about+'</p><p><b>Category:</b> '+m.cat+'<br><b>Language:</b> '+m.lang+'<br><b>Release:</b> '+m.date+'<br><b>Prices:</b> Standard Rs. 800, Gold Rs. 1,000, Premium Rs. 1,300</p><a class="btn" href="showtime.html?m='+m.id+'">Book Tickets</a> <a class="btn alt" href="movies.html">Back</a></div></div>';
  document.title=m.name+" | MovieFlix";
}

var BOOKED=[3,7,12,18,25,30,41];
if(page==="showtime"){
  var sel=$("sMovie"),want=new URLSearchParams(location.search).get("m"),dd=load("cb_draft")||{};
  MOVIES.forEach(function(m){var o=document.createElement("option");o.value=m.id;o.text=m.name+" ("+m.cat+")";sel.appendChild(o);});
  HALLS.forEach(function(h){var o=document.createElement("option");o.text=h;$("sHall").appendChild(o);});
  sel.value=want||dd.movieId||MOVIES[0].id;if(dd.hall){$("sHall").value=dd.hall;}if(dd.time){$("sTime").value=dd.time;}
  var today=new Date().toISOString().slice(0,10);$("sDate").min=today;$("sDate").value=(dd.date&&dd.date>=today)?dd.date:today;
  function thumb(){var m=find(sel.value);$("sImg").onerror=function(){this.onerror=null;this.src="images/"+m.id+".svg";};$("sImg").src="images/posters/"+m.id+".jpg";$("sImg").alt=m.name;$("sInfo").textContent=m.cat+" | "+m.lang+" | "+m.date;}
  sel.onchange=thumb;thumb();
  $("showForm").onsubmit=function(e){e.preventDefault();
    if(!$("sDate").value||$("sDate").value<today){$("sErr").textContent="Choose today or a future date.";return;}
    var m=find(sel.value);save("cb_draft",{movieId:m.id,movie:m.name,hall:$("sHall").value,date:$("sDate").value,time:$("sTime").value});location.href="seats.html";};
}
if(page==="seats"){
  var dr=load("cb_draft");
  if(!dr||!dr.movie){$("seatBox").innerHTML='<p>Please choose a showtime first.</p><a class="btn" href="showtime.html">Choose Showtime</a>';}
  else{
    $("sSum").textContent=dr.movie+" | "+dr.hall+" | "+dr.date+" "+dr.time;
    var chosen=(dr.seats||[]).slice(),box=$("seats"),rowsL="ABCDEF";
    if(dr.price){$("bType").value=dr.price;}
    for(var i=0;i<48;i++){
      var b=document.createElement("button");b.type="button";b.className="s";b.textContent=rowsL[Math.floor(i/8)]+(i%8+1);
      if(BOOKED.indexOf(i)>-1){b.className+=" bk";b.disabled=true;}
      else if(chosen.indexOf(b.textContent)>-1){b.className+=" sel";}
      b.onclick=(function(btn){return function(){
        var k=btn.textContent,p=chosen.indexOf(k);
        if(p>-1){chosen.splice(p,1);btn.classList.remove("sel");}
        else if(chosen.length>=8){$("bErr").textContent="Maximum 8 seats per booking.";return;}
        else{chosen.push(k);btn.classList.add("sel");}
        if(chosen.length<8){$("bErr").textContent="";}upd();};})(b);
      box.appendChild(b);
    }
    function upd(){$("sList").textContent=chosen.length?chosen.join(", "):"none";$("sTotal").textContent=rs(chosen.length*Number($("bType").value));}
    $("bType").onchange=upd;upd();
    $("seatForm").onsubmit=function(e){e.preventDefault();
      if(!chosen.length){$("bErr").textContent="Please select at least one seat.";return;}
      var t=Number($("bType").value);dr.seats=chosen;dr.price=t;dr.type=PRICE_LABEL[t];dr.total=chosen.length*t;save("cb_draft",dr);location.href="details.html";};
  }
}
if(page==="details"){
  var dr=load("cb_draft");
  if(!dr||!dr.seats||!dr.seats.length){$("dBox").innerHTML='<p>Please choose your seats first.</p><a class="btn" href="seats.html">Choose Seats</a>';}
  else{
    $("dSum").textContent=dr.movie+" | "+dr.hall+" | "+dr.date+" "+dr.time+" | Seats: "+dr.seats.join(", ")+" | "+rs(dr.total);
    if(dr.name){$("dName").value=dr.name;$("dPhone").value=dr.phone;$("dWho").value=dr.whoType;$("dId").value=dr.idv;}
    $("dForm").onsubmit=function(e){e.preventDefault();
      var n=$("dName").value.trim(),ph=$("dPhone").value.trim(),idv=$("dId").value.trim(),er="";
      if(n.length<3){er="Enter your full name.";}
      else if(!phoneOK(ph)){er="Mobile must be 11 digits starting with 03.";}
      else if($("dWho").value==="iobm"&&idv.length<4){er="Enter your IoBM student or staff ID (at least 4 characters).";}
      $("dErr").textContent=er;if(er){return;}
      dr.name=n;dr.phone=ph;dr.idv=idv;dr.whoType=$("dWho").value;
      dr.who=dr.whoType==="iobm"?"IoBM student/staff ("+idv+")":"External guest"+(idv?" ("+idv+")":"");
      save("cb_draft",dr);location.href="review.html";};
  }
}
if(page==="review"){
  var dr=load("cb_draft");
  if(!dr||!dr.name){$("rBox").innerHTML='<p>Please complete your booking details first.</p><a class="btn" href="details.html">Booking Details</a>';}
  else{
    var rr=[["Movie",dr.movie],["Hall",dr.hall],["Venue","IoBM, Korangi Creek, Karachi 75190"],["Date",dr.date],["Show time",dr.time],["Seats",dr.seats.join(", ")+" ("+dr.seats.length+")"],["Seat type",dr.type],["Name",dr.name],["Mobile",dr.phone],["Booked as",dr.who],["Total",rs(dr.total)]],hh="";
    rr.forEach(function(r){hh+="<tr><th>"+r[0]+"</th><td>"+r[1]+"</td></tr>";});$("rTable").innerHTML=hh;
    $("rGo").onclick=function(){dr.start=Date.now();save("cb_draft",dr);location.href="payment.html";};
  }
}
if(page==="payment"){
  var dr=load("cb_draft");
  if(!dr||!dr.name){$("payForm").innerHTML='<p>No seats selected yet.</p><a class="btn" href="showtime.html">Go to Booking</a>';}
  else{
    if(!dr.start){dr.start=Date.now();}
    $("pInfo").textContent=dr.movie+" at "+dr.hall+", "+dr.date+" "+dr.time+", seats "+dr.seats.join(", ");$("pTotal").textContent=rs(dr.total);
    var tm=setInterval(function(){var left=1200-Math.floor((Date.now()-dr.start)/1000);
      if(left<=0){clearInterval(tm);$("payForm").innerHTML='<p>Your 20 minute hold has expired. Please book again.</p><a class="btn" href="showtime.html">Book Again</a>';return;}
      var s=left%60;$("timer").textContent=Math.floor(left/60)+":"+(s<10?"0":"")+s;},1000);
    $("payForm").onsubmit=function(e){e.preventDefault();
      var n=dr.name,ph=dr.phone,sn=$("pSender").value.trim(),tid=$("pTid").value.trim(),er="";
      if(!phoneOK(sn)){er="Sender number must be 11 digits starting with 03.";}
      else if(!/^[A-Za-z0-9]{8,16}$/.test(tid)){er="Transaction ID must be 8 to 16 letters or digits.";}
      else if(!$("pAgree").checked){er="Please accept the terms.";}
      else{var all=load("cb_all")||[];
        for(var i=0;i<all.length;i++){if(all[i].tid.toLowerCase()===tid.toLowerCase()){er="This Transaction ID was already used.";}}}
      $("pErr").textContent=er;if(er){return;}
      var ref="MF"+Math.random().toString(16).slice(2,10).toUpperCase();
      dr.ref=ref;dr.name=n;dr.phone=ph;dr.way=$("pWay").value;dr.tid=tid;
      all.push(dr);save("cb_all",all);localStorage.removeItem("cb_draft");
      location.href="ticket.html?ref="+ref;};
  }
}

function ticketHTML(b){
  var last=b.tid.slice(-3).toUpperCase();
  return '<div class="tick"><span class="badge">CONFIRMED</span><span class="badge o">PAYMENT BEING CHECKED</span><h2>'+b.movie+'</h2><div class="code">'+b.ref+'</div><p>Hall: '+b.hall+'<br>Venue: IoBM, Korangi Creek, Karachi 75190<br>Date: '+b.date+'<br>Show time: '+b.time+'<br>Seats: '+b.seats.join(", ")+' ('+b.seats.length+')<br>Type: '+b.type+'<br>Total: <b>'+rs(b.total)+'</b><br>Payment: '+b.way+' (TID ****'+last+')<br>Name: '+b.name+'<br>Booked as: '+b.who+'</p></div>';
}
if(page==="ticket"){
  var r=new URLSearchParams(location.search).get("ref"),a=load("cb_all")||[],f=null;
  a.forEach(function(x){if(x.ref===r){f=x;}});
  cur=f;$("ticket").innerHTML=f?'<h1>Booking Confirmed!</h1>'+ticketHTML(f)+'<div class="card"><h3>Cancellation &amp; refund</h3><p>Full refund if you cancel at least 6 hours before the show. Refunds are paid within 3 to 5 working days.</p><a class="btn" href="terms.html">Read terms</a> <a class="btn alt" href="mailto:movieflix@gmail.com?subject=Refund%20request%20'+f.ref+'">Request refund (email)</a></div><p class="noprint"><button class="btn" onclick="window.print()">Print Ticket</button> <button class="btn" onclick="saveTicket()">Save Booking</button> <a class="btn alt" href="movies.html">Book Another</a></p>':'<h1>Ticket not found</h1><p>Use <a href="track.html">My Booking</a> to search again.</p>';
}

if(page==="terms"){
  var rowsT=document.querySelectorAll("tr");
  rowsT.forEach(function(r){if(r.textContent.indexOf("Full refund")>-1){r.style.color="#86efac";}});
}

if(page==="contact"){
  $("cForm").onsubmit=function(e){e.preventDefault();
    var n=$("cName").value.trim(),m=$("cMail").value.trim(),t=$("cMsg").value.trim(),er="";
    if(!n){er="Please enter your name.";}else if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(m)){er="Enter a valid email.";}else if(t.length<10){er="Message must be at least 10 characters.";}
    $("cErr").textContent=er;$("cOk").textContent="";
    if(!er){var ms=load("cb_msgs")||[];ms.push({n:n,m:m,t:t});save("cb_msgs",ms);$("cOk").textContent="Thank you "+n+"! Your message was saved.";$("cForm").reset();}};
}

if(page==="track"){
  $("tForm").onsubmit=function(e){e.preventDefault();
    var r=$("tRef").value.trim().toUpperCase(),p=$("tPhone").value.trim(),a=load("cb_all")||[],f=null;
    a.forEach(function(x){if(x.ref===r&&x.phone===p){f=x;}});
    if(!r||!phoneOK(p)){$("tErr").textContent="Enter the reference and an 11 digit phone starting with 03.";$("tOut").innerHTML="";return;}
    $("tErr").textContent=f?"":"No booking found. Bookings are saved on this device only.";
    cur=f;$("tOut").innerHTML=f?ticketHTML(f)+'<p class="noprint"><button class="btn" onclick="window.print()">Print Ticket</button> <button class="btn" onclick="saveTicket()">Save Booking</button></p>':"";};
}
