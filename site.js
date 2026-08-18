/* sidebar nav + current-page highlight */
(function(){
  var C=window.CONTENT||{};
  var here=location.pathname.replace(/index\.html$/,'/');
  var el=document.getElementById('sidenav');if(!el)return;
  (C.nav||[]).forEach(function(n){
    var a=document.createElement('a');a.href=n[1];a.textContent=n[0];
    var p=n[1].split('#')[0].replace(/index\.html$/,'/')||'/';
    if(p===here)a.setAttribute('aria-current','page');
    el.appendChild(a);
  });
})();
/* calendar + clock */
(function(){
  var d=new Date(),y=d.getFullYear();
  var first=new Date(y,d.getMonth(),1).getDay(),days=new Date(y,d.getMonth()+1,0).getDate();
  var h='<tr><th colspan="7" style="letter-spacing:2px;color:#dcdcf3">'+d.toLocaleString('en',{month:'long'})+' '+y+'</th></tr><tr><th>su</th><th>mo</th><th>tu</th><th>we</th><th>th</th><th>fr</th><th>sa</th></tr><tr>';
  for(var i=0;i<first;i++)h+='<td class="blank"></td>';
  for(var day=1;day<=days;day++){h+='<td'+(day===d.getDate()?' class="today"':'')+'>'+day+'</td>';if((first+day)%7===0&&day!==days)h+='</tr><tr>';}
  var cal=document.getElementById('cal');if(cal)cal.innerHTML=h+'</tr>';
  var now=document.getElementById('now');if(now)now.textContent=new Date().toTimeString().slice(0,8);
})();
/* guestbook (localStorage) — runs only where a #gbform exists */
(function(){
  var form=document.getElementById('gbform');if(!form)return;
  var KEY='crowbars_gb_'+(window.GB_PAGE||'home'),box=document.getElementById('entries');
  function load(){try{return JSON.parse(localStorage.getItem(KEY))||[]}catch(e){return[]}}
  function draw(list){list.forEach(function(e){
    var d=document.createElement('div');d.className='entry';
    var w=document.createElement('span');w.className='who';w.textContent=e.n+' · '+e.t;
    d.appendChild(w);d.appendChild(document.createElement('br'));
    d.appendChild(document.createTextNode(e.m));box.appendChild(d);});}
  box.innerHTML='<div class="entry"><span class="who">mpxt · keeper · 3:33am</span><br>pee</div>';
  draw(load());
  form.addEventListener('submit',function(ev){
    ev.preventDefault();
    var n=document.getElementById('gbname').value.trim(),m=document.getElementById('gbmsg').value.trim();
    if(!n||!m)return;
    var list=load();list.push({n:n,m:m,t:new Date().toLocaleDateString()});
    localStorage.setItem(KEY,JSON.stringify(list));
    var keep=box.firstChild;box.innerHTML='';box.appendChild(keep);draw(list);form.reset();
  });
})();
/* cursor sparks */
(function(){var last=0;
  document.addEventListener('mousemove',function(e){
    var now=Date.now();if(now-last<90)return;last=now;
    var s=document.createElement('span');s.className='spark';s.textContent='✦';
    s.style.left=e.clientX+'px';s.style.top=e.clientY+'px';
    s.style.color=Math.random()<.18?'#e9c46a':'#dcdcf3';
    document.body.appendChild(s);setTimeout(function(){s.remove()},800);
  });
})();

(function(){
  var C=window.CONTENT||{};
  var L=C.lastfm;
  var el=document.querySelector('.np');
  if(!L||!L.user||!L.key||!el)return;
  var URLS=[
    "https://ws.audioscrobbler.com/2.0/?method=user.getrecenttracks&user="
      +encodeURIComponent(L.user)+"&api_key="+encodeURIComponent(L.key)+"&format=json&limit=1",
    "https://corsproxy.io/?url="
      +encodeURIComponent("https://ws.audioscrobbler.com/2.0/?method=user.getrecenttracks&user="
      +encodeURIComponent(L.user)+"&api_key="+encodeURIComponent(L.key)+"&format=json&limit=1")
  ];
  function render(t){
    var live=t["@attr"]&&t["@attr"].nowplaying==="true";
    var txt=t.artist["#text"]+" \u2013 "+t.name+(live?"":" (last played)");
    el.textContent="";
    var a=document.createElement("a");a.href=t.url;a.textContent=txt;
    el.appendChild(a);
  }
  function tryFetch(i){
    if(i>=URLS.length){el.textContent="radio silence (last.fm unreachable)";return;}
    fetch(URLS[i])
      .then(function(r){if(!r.ok)throw 0;return r.json()})
      .then(function(j){
        var t=j&&j.recenttracks&&j.recenttracks.track&&j.recenttracks.track[0];
        if(!t)throw 0;
        render(t);
      })
      .catch(function(){tryFetch(i+1);});
  }
  el.textContent="scrobbling\u2026";
  tryFetch(0);
  setInterval(function(){tryFetch(0);},60000);
})();