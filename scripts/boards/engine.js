/* The one script behind every screen board (Zomato, MakeMyTrip, Uber, PhonePe).
   scripts/boards/build.mjs copies it into each board's HTML with that board's own stops,
   so a board is a single file and never waits on a second request. */
(function(B){
  var BW=B.w,BH=B.h,STOPS=B.stops,N=STOPS.length;
  var $=function(i){return document.getElementById(i)},stage=$('stage'),board=$('board'),nums=$('nums'),cap=$('cap'),spot=$('spot');
  var set=function(id,k,v){var e=$(id);if(e)e[k]=v};
  var calm=matchMedia('(prefers-reduced-motion:reduce)').matches||!board.animate;
  // cam = what is on screen, goal = where it is heading, fly = the move between them
  var cam={x:0,y:0,s:1},goal={x:0,y:0,s:1},fly=null,W0=8.6,K=['x','y','s'];
  var pos=0,part=0,free=false,touched=false,held=false; // pos 0 = whole board, 1..N = a stop, part = a closer piece of it; free = the reader moved the view, held = and zoomed it
  var narrow=function(){return stage.clientWidth<620};
  function parts(p){if(!p)return [!touched&&B.open||[0,0,BW,BH]];return STOPS[p-1][narrow()?'narrow':'wide']}
  function room(){ // the space left beside or above the note
    var W=stage.clientWidth,H=stage.clientHeight;
    if(cap&&!cap.hidden){if(narrow())H-=cap.offsetHeight+20;else W-=356}
    return {W:W,H:H};
  }
  // keep the board in view; with give, it stretches a little past its edge and springs back
  function clamp(c,give){
    var r=room(),lim=function(v,R,size){
      var lo=size<=R?(R-size)/2:R-size,hi=size<=R?lo:0,o=v<lo?v-lo:v>hi?v-hi:0;
      return v-o+(give?o*R*.4/(R+.4*Math.abs(o)):0);
    };
    c.x=lim(c.x,r.W,BW*c.s);c.y=lim(c.y,r.H,BH*c.s);return c;
  }
  function css(c){return 'translate('+c.x.toFixed(2)+'px,'+c.y.toFixed(2)+'px) scale('+c.s.toFixed(5)+')'}
  function draw(){board.style.transform=css(cam)}
  // a move is a critically damped spring on the point at the middle of the view and on log(scale), so
  // zooming and moving stay in step. It is worked out up front and played by the compositor: it stays
  // smooth while the page is busy, is drawn at full sharpness, and can be caught or redirected mid-way.
  function mid(c){return {x:(stage.clientWidth/2-c.x)/c.s,y:(stage.clientHeight/2-c.y)/c.s,s:Math.log(c.s)}}
  function unmid(m){var s=Math.exp(m.s);return {x:stage.clientWidth/2-m.x*s,y:stage.clientHeight/2-m.y*s,s:s}}
  function at(f,t){
    var e=Math.exp(-W0*t),p={},v={};
    K.forEach(function(k){var d=f.m[k]-f.g[k],b=f.v[k]+W0*d;p[k]=f.g[k]+(d+b*t)*e;v[k]=(f.v[k]-W0*b*t)*e});
    return {p:p,v:v};
  }
  function grab(){ // stop where it is; returns the speed it had
    if(!fly)return {x:0,y:0,s:0};
    var n=at(fly,Math.min(fly.T,(+fly.a.currentTime||0)/1000));
    cam=unmid(n.p);var a=fly.a;fly=null;a.onfinish=null;a.cancel();draw();return n.v;
  }
  function jump(){grab();cam={x:goal.x,y:goal.y,s:goal.s};draw()}
  function glide(v){
    if(calm)return jump();
    var was=grab(),f={m:mid(cam),g:mid(goal),v:v||was,T:0},fr=[],t=0,n;
    for(;t<1.8;t+=.02){
      n=at(f,t);fr.push({transform:css(unmid(n.p))});
      if(t>.1&&Math.abs(n.p.s-f.g.s)<.0004&&(Math.abs(n.p.x-f.g.x)+Math.abs(n.p.y-f.g.y))*goal.s<.35)break;
    }
    if(fr.length<8&&!v)return jump();
    fr[fr.length-1]={transform:css(goal)};
    f.T=(fr.length-1)*.02;board.style.transform=css(goal);
    f.a=board.animate(fr,{duration:f.T*1000,easing:'linear'});fly=f;
    f.a.onfinish=function(){if(fly===f){fly=null;cam={x:goal.x,y:goal.y,s:goal.s}}};
  }
  function note(){
    if(!cap)return;var s=pos&&STOPS[pos-1];cap.hidden=!(s&&s.cap);
    if(s&&s.cap){$('capn').textContent=s.n;$('capt').textContent=s.name;$('capp').textContent=s.cap}
    if(spot&&s&&s.spot){ // dim everything but the part the note is about
      var x=s.spot[0],y=s.spot[1],w=s.spot[2],h=s.spot[3],r=16,a='a16 16 0 0 1 ';
      spot.style.clipPath='path(evenodd,"M0 0H'+BW+'V'+BH+'H0ZM'+(x+r)+' '+y+'H'+(x+w-r)+a+'16 16V'+(y+h-r)+a+'-16 16H'+(x+r)+a+'-16 -16V'+(y+r)+a+'16 -16Z")';
    }
    if(spot)spot.classList.toggle('on',!!(s&&s.spot));
    board.classList.toggle('near',!!(s&&s.cap));
  }
  function aim(move,v){
    var r=parts(pos)[part],q=room();if(!stage.clientWidth||!stage.clientHeight)return;
    var s=Math.min(q.W/r[2],q.H/r[3],narrow()?1:1.25);
    goal=clamp({s:s,x:q.W/2-(r[0]+r[2]/2)*s,y:q.H/2-(r[1]+r[3]/2)*s});free=false;hold(false);move?glide(v):jump();
  }
  function fit(){return Math.min(stage.clientWidth/BW,stage.clientHeight/BH)}
  function most(){return narrow()?1.6:2}
  // on a phone the page keeps an up or down swipe, until the reader has zoomed in: then one finger looks around freely
  function hold(on){held=on;stage.style.touchAction=on&&BH*goal.s>room().H+1?'none':'pan-y'}
  function zoom(k,cx,cy,now){
    if(now)grab();var c=now?cam:goal,s=Math.max(fit(),Math.min(most(),c.s*k)),q=s/c.s;
    goal=clamp({s:s,x:cx-(cx-c.x)*q,y:cy-(cy-c.y)*q});free=true;touched=true;hold(true);now?jump():glide();label();
  }
  function step(k){zoom(k,stage.clientWidth/2,stage.clientHeight/2)}
  function label(){
    var s=pos&&STOPS[pos-1],n=parts(pos).length,more=pos&&part<n-1;
    [].forEach.call(nums.children,function(b,i){b.setAttribute('aria-current',i+1===pos?'true':'false')});
    $('count').textContent=!pos?B.start:s.count||s.label||B.unit+' '+s.n;
    $('nextt').textContent=!pos?(narrow()?'Start':'Walk through'):more?(narrow()&&s.notes&&part===n-2?'Notes':'Next'):pos<N?'Next':(narrow()?'Restart':'Start again');
    $('prev').disabled=!pos;$('prev').style.opacity=pos?1:.35;
    set('in','disabled',goal.s>=most()*.995);set('out','disabled',goal.s<=fit()*1.01);$('all').setAttribute('aria-pressed',!pos&&!free?'true':'false');
  }
  function go(p,q,quiet,v){
    pos=p;part=Math.max(0,Math.min(q||0,parts(p).length-1));note();aim(true,v);label();
    if(!quiet){var s=p&&STOPS[p-1];$('live').textContent=p?(s.label||B.unit+' '+s.n+', '+s.name)+(s.cap?'. '+s.cap:''):'Whole board'}
  }
  function next(){touched=true;if(pos&&part<parts(pos).length-1)return go(pos,part+1);go(pos<N?pos+1:1)}
  function prev(){touched=true;if(part)return go(pos,part-1);if(pos)go(pos-1,pos>1?99:0)}
  STOPS.forEach(function(s,i){var b=document.createElement('button');b.textContent=s.n;b.title=s.name;b.setAttribute('aria-label',s.label||s.n+': '+s.name);b.onclick=function(){touched=true;go(i+1)};nums.appendChild(b)});
  $('next').onclick=next;$('prev').onclick=prev;$('all').onclick=function(){touched=true;go(0)};
  $('in').onclick=function(){step(1.4)};$('out').onclick=function(){step(1/1.4)};
  if(!document.fullscreenEnabled&&window.parent===window)$('full').style.display='none'; // already its own page, and iPhone has no full screen for pages
  $('full').onclick=function(){
    touched=true;var v=$('viewer');
    if(document.fullscreenElement)return document.exitFullscreen();
    if(document.fullscreenEnabled&&v.requestFullscreen)v.requestFullscreen().catch(function(){window.open(location.href,'_blank')});else window.open(location.href,'_blank');
  };
  document.addEventListener('fullscreenchange',function(){
    var on=!!document.fullscreenElement,t=on?'Exit full screen':'Full screen',l=$('full').querySelector('.lbl');$('full').setAttribute('aria-label',t);if(l)l.textContent=t;
  });
  stage.addEventListener('keydown',function(e){
    var k=e.key;if(e.ctrlKey||e.metaKey||e.altKey)return;if(k==='ArrowRight'){e.preventDefault();next()}else if(k==='ArrowLeft'){e.preventDefault();prev()}
    else if(k==='+'||k==='=')step(1.4);else if(k==='-')step(1/1.4);
    else if(k==='Escape'&&!document.fullscreenElement){touched=true;go(0)}
  });
  // Ctrl + wheel or a trackpad pinch zooms on the pointer. A plain wheel stays with the page, unless the board
  // is full screen or on its own page: there it moves the board. A sideways swipe always does.
  function where(e){var b=stage.getBoundingClientRect();return {x:e.clientX-b.left,y:Math.min(e.clientY-b.top,b.height)}}
  $('viewer').addEventListener('wheel',function(e){
    var u=e.deltaMode===1?33:e.deltaMode===2?400:1,dx=e.deltaX*u,dy=e.deltaY*u,m=where(e);
    if(e.ctrlKey||e.metaKey){
      e.preventDefault();if(!dy)return;
      return Math.abs(dy)>=40?zoom(dy<0?1.25:.8,m.x,m.y):zoom(Math.exp(-dy*.01),m.x,m.y,true); // a mouse notch glides, a pinch tracks the fingers
    }
    if(e.shiftKey&&!dx){dx=dy;dy=0}
    var own=document.fullscreenElement||window.parent===window;if(!own&&Math.abs(dx)<=Math.abs(dy))return;
    e.preventDefault();touched=true;free=true;
    if(Math.abs(dx)+Math.abs(dy)>=60){goal=clamp({s:goal.s,x:goal.x-dx,y:goal.y-(own?dy:0)});glide()}
    else{grab();goal=clamp({s:cam.s,x:cam.x-dx,y:cam.y-(own?dy:0)});jump()}
    label();
  },{passive:false});
  // Safari reports a trackpad pinch its own way
  var gs=1;
  ['gesturestart','gesturechange'].forEach(function(t){$('viewer').addEventListener(t,function(e){
    e.preventDefault();if(fingers().length)return;if(t==='gesturestart'){gs=1;return}
    var m=where(e);zoom(e.scale/gs,m.x,m.y,true);gs=e.scale;
  },{passive:false})});
  // two fingers zoom the board and never the page around it
  ['touchstart','touchmove'].forEach(function(t){stage.addEventListener(t,function(e){if(e.touches.length>1&&e.cancelable)e.preventDefault()},{passive:false})});
  var pts={},pinch=null;
  function fingers(){return Object.keys(pts)}
  function spread(){var k=fingers(),a=pts[k[0]],b=pts[k[1]],r=stage.getBoundingClientRect();return {d:Math.max(20,Math.hypot(a.x-b.x,a.y-b.y)),x:(a.x+b.x)/2-r.left,y:(a.y+b.y)/2-r.top}}
  function pinching(){
    var m=spread(),lo=fit(),hi=most(),s=pinch.s*m.d/pinch.d;
    s=s<lo?lo*Math.pow(s/lo,.35):s>hi?hi*Math.pow(s/hi,.35):s; // gives a little past either end
    cam={s:s,x:m.x-pinch.x*s,y:m.y-pinch.y*s};clamp(cam,true);pinch.at=m;
  }
  function unpinch(){ // a finger has lifted
    var m=pinch.at,lo=fit(),s=Math.max(lo,Math.min(most(),cam.s)),k=s/cam.s,left=fingers()[0];
    draw();pinch=null;stage.classList.remove('drag');
    if(s<lo*1.12)return go(0);
    goal=clamp({s:s,x:m.x-(m.x-cam.x)*k,y:m.y-(m.y-cam.y)*k});free=true;hold(true);
    if(left&&k===1){jump();d={id:+left,x:pts[left].x,y:pts[left].y,cx:cam.x,cy:cam.y,far:true,touch:true,look:true};tr=[]}else glide({x:0,y:0,s:0});
    label();
  }
  // drag to look around and let go to coast; tap a screen to go to it, and again to read it closer. On a phone a swipe
  // steps to the next piece, so it always lands on something readable, and an up or down swipe still scrolls the page.
  var d=null,tr=[],due=0;
  function soon(){if(!due)due=requestAnimationFrame(function(){due=0;if(d||pinch)draw()})}
  stage.addEventListener('pointerdown',function(e){
    if(e.button)return;var touch=e.pointerType==='touch';
    if(touch){
      if(e.isPrimary)pts={}; // a new first finger: forget any that never said it lifted
      pts[e.pointerId]={x:e.clientX,y:e.clientY};
      if(fingers().length===2){
        grab();d=null;touched=true;free=true;stage.classList.add('drag');
        var m=spread();pinch={d:m.d,s:cam.s,x:(m.x-cam.x)/cam.s,y:(m.y-cam.y)/cam.s,at:m};return;
      }
    }
    if(!e.isPrimary)return;var look=held;grab();
    d={id:e.pointerId,x:e.clientX,y:e.clientY,cx:cam.x,cy:cam.y,far:false,touch:touch,look:look};tr=[];
  });
  window.addEventListener('pointermove',function(e){
    if(pts[e.pointerId]){pts[e.pointerId]={x:e.clientX,y:e.clientY};if(pinch&&fingers().length>1){pinching();return soon()}}
    if(!d||e.pointerId!==d.id)return;var flat=d.touch&&!d.look,dx=e.clientX-d.x,dy=flat?0:e.clientY-d.y;
    if(!d.far){if(Math.abs(dx)+Math.abs(dy)<6)return;d.far=true;touched=true;free=true;stage.classList.add('drag');try{stage.setPointerCapture(e.pointerId)}catch(_){}}
    tr.push([performance.now(),e.clientX,flat?0:e.clientY]);if(tr.length>6)tr.shift();
    cam.x=d.cx+dx;cam.y=d.cy+dy;clamp(cam,true);soon();
  });
  function settle(){if(free){goal=clamp({x:cam.x,y:cam.y,s:cam.s});glide()}else aim(true)}
  function drop(){pts={};if(pinch)return unpinch();if(!d)return;var f=d.far&&!d.look;d=null;stage.classList.remove('drag');if(f&&narrow())aim(true);else settle()}
  window.addEventListener('pointercancel',function(e){if(pts[e.pointerId]||d&&d.id===e.pointerId)drop()});window.addEventListener('blur',drop);
  window.addEventListener('pointerup',function(e){
    if(pts[e.pointerId]){delete pts[e.pointerId];if(pinch)return unpinch()}
    if(!d||e.pointerId!==d.id)return;var was=d;d=null;stage.classList.remove('drag');
    if(was.far){
      draw();if(!tr.length)return settle();
      var a=tr[0],z=tr[tr.length-1],t=z[0]-a[0],live=t>10&&performance.now()-z[0]<60,vx=live?(z[1]-a[1])/t:0,vy=live?(z[2]-a[2])/t:0;
      var v={x:-vx*1000/cam.s,y:-vy*1000/cam.s,s:0};
      if(was.touch&&narrow()&&!was.look){
        var far=z[1]-was.x,W=stage.clientWidth,dir=vx<-.3||(far<-W*.28&&vx<.1)?1:vx>.3||(far>W*.28&&vx>-.1)?-1:0;
        if(dir>0&&pos&&part<parts(pos).length-1)return go(pos,part+1,false,v);
        if(dir>0&&pos<N)return go(pos+1,0,false,v);
        if(dir<0&&part)return go(pos,part-1,false,v);
        if(dir<0&&pos>1)return go(pos-1,99,false,v);
        aim(true,v);label();return;
      }
      goal=clamp({s:cam.s,x:cam.x+vx*190,y:cam.y+vy*190});glide(v);label();return;
    }
    var b=stage.getBoundingClientRect(),px=e.clientX-b.left,py=e.clientY-b.top,x=(px-cam.x)/cam.s,y=(py-cam.y)/cam.s;touched=true;
    for(var i=0;i<N;i++){var h=STOPS[i].hit;if(x>=h[0]&&x<=h[0]+h[2]&&y>=h[1]&&y<=h[1]+h[3]){
      if(i+1!==pos)return go(i+1);
      if(free)return go(pos,part);
      return zoom(Math.max(1.5,1.1/cam.s),px,py)}}
    settle();
  });
  var size=[stage.clientWidth,stage.clientHeight];
  if(window.ResizeObserver)new ResizeObserver(function(){
    var W=stage.clientWidth,H=stage.clientHeight,ox=(W-size[0])/2,oy=(H-size[1])/2;size=[W,H];if(!W||!H)return;
    part=Math.min(part,parts(pos).length-1);note();
    if(free){grab();var s=Math.max(fit(),Math.min(most(),cam.s)),q=s/cam.s;goal=clamp({s:s,x:W/2-(W/2-cam.x-ox)*q,y:H/2-(H/2-cam.y-oy)*q});hold(held);jump()}else aim(false);
    label();
  }).observe(stage);
  // the case study's own links open a screen here: #screen-6, or boardGo('6')
  window.boardGo=function(n){for(var i=0;i<N;i++)if(STOPS[i].n===n){touched=true;go(i+1);jump();return true}return false};
  // the site draws its own cursor: keep it moving while the pointer is over this frame
  try{
    if(window.parent!==window&&window.frameElement&&matchMedia('(hover:hover)').matches){
      if(getComputedStyle(parent.document.body).cursor==='none')document.documentElement.classList.add('hide-cursor');
      var mv=null,pass=function(t,e){var f=window.frameElement.getBoundingClientRect();parent.dispatchEvent(new parent.MouseEvent(t,{clientX:e.clientX+f.left,clientY:e.clientY+f.top}))};
      window.addEventListener('mousemove',function(e){if(!mv)requestAnimationFrame(function(){var l=mv;mv=null;pass('mousemove',l)});mv=e},{passive:true});
      ['mousedown','mouseup'].forEach(function(t){window.addEventListener(t,function(e){pass(t,e)})});
    }
  }catch(_){}
  var h=location.hash.match(/^#screen-(\w+)$/);
  if(narrow()||calm)pos=1;note();aim(false);label();if(h)boardGo(h[1]);
  // on a wide board, a glimpse of the whole thing and then straight in to where it can be read
  if(!pos){
    var start=function(){if(!touched&&!pos)go(1,0,true)};
    if(window.IntersectionObserver){var io=new IntersectionObserver(function(es){if(es[0].isIntersecting){io.disconnect();setTimeout(start,250)}},{threshold:.2});io.observe($('viewer'))}else start();
  }
})(/*BOARD*/);
