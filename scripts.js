gsap.from('#card',{y:80,opacity:0,duration:1.2,ease:'elastic.out(1,0.5)',delay:.3})
gsap.from('.box',{y:40,opacity:0,duration:.8,ease:'back.out(1.7)',stagger:.12,delay:.6})

;(function(){
  var T=new Date('2026-06-13T00:00:00+08:00').getTime()
  var e={d:document.getElementById('days'),h:document.getElementById('hours'),m:document.getElementById('minutes'),s:document.getElementById('seconds')}
  var ca=document.getElementById('ca'),ce=document.getElementById('ce'),cd=document.getElementById('card')
  var p={d:-1,h:-1,m:-1,s:-1}
  function pl(el){gsap.fromTo(el,{scale:1.3},{scale:1,duration:.3,ease:'back.out(2)'})}
  function up(){
    var n=Date.now(),d=T-n
    if(d<=0){
      ca.style.display='none';ce.classList.add('show');cd.style.borderColor='#fbbf24'
      gsap.fromTo('#ce',{scale:.5},{scale:1,duration:1.2,ease:'elastic.out(1,0.4)'})
      gsap.to('#eb',{y:-25,duration:.8,ease:'sine.inOut',yoyo:true,repeat:-1})
      if(window.sc)window.sc()
      return
    }
    var dd=Math.floor(d/864e5),hh=Math.floor(d%864e5/36e5),mm=Math.floor(d%36e5/6e4),ss=Math.floor(d%6e4/1e3)
    if(dd!==p.d){e.d.textContent=String(dd).padStart(2,'0');pl(e.d);p.d=dd}
    if(hh!==p.h){e.h.textContent=String(hh).padStart(2,'0');pl(e.h);p.h=hh}
    if(mm!==p.m){e.m.textContent=String(mm).padStart(2,'0');pl(e.m);p.m=mm}
    if(ss!==p.s){e.s.textContent=String(ss).padStart(2,'0');pl(e.s);p.s=ss}
  }
  up();setInterval(up,1e3)
})()

;(function(){
  var c=document.getElementById('celebration-canvas'),x=c.getContext('2d')
  var pt=[],fw=[],an=false
  function rz(){c.width=window.innerWidth;c.height=window.innerHeight}
  rz();window.addEventListener('resize',rz)
  var CL=['#f6d365','#fda085','#f093fb','#4facfe','#43e97b','#ff6b6b','#ffd93d','#6bcb77','#4d96ff','#ff6b9d','#c9b1ff','#ffd166']
  function cf(n){for(var i=0;i<n;i++)pt.push({x:Math.random()*c.width,y:Math.random()*c.height-c.height,w:Math.random()*10+4,h:Math.random()*8+3,color:CL[Math.floor(Math.random()*CL.length)],vy:Math.random()*3+1.5,vx:(Math.random()-.5)*3,rot:Math.random()*360,rotSpd:(Math.random()-.5)*8,op:1,decay:Math.random()*.006+.003,swing:Math.random()*.4,swSpd:Math.random()*.025+.01,swPh:Math.random()*Math.PI*2})}
  function fw2(a,b){var h=Math.random()*360,n=60+Math.floor(Math.random()*40);for(var i=0;i<n;i++){var ang=Math.PI*2*i/n+(Math.random()-.5)*.2,sp=Math.random()*5+1.5;fw.push({x:a,y:b,vx:Math.cos(ang)*sp,vy:Math.sin(ang)*sp,color:'hsl('+(h+Math.random()*40-20)+',85%,'+(55+Math.random()*25)+'%)',r:Math.random()*2.5+1,life:1,decay:Math.random()*.018+.008,gravity:.035})}}
  function ln(){fw2(Math.random()*c.width*.8+c.width*.1,Math.random()*c.height*.5+c.height*.1)}
  var tw=null
  function st(){
    c.style.display='block';an=true;cf(200)
    tw=gsap.timeline({repeat:-1,delay:.5})
      .call(function(){if(an){ln();if(Math.random()>.5)setTimeout(ln,120)}})
      .to({},{duration:.35})
      .call(function(){if(an&&Math.random()>.6)ln()})
      .to({},{duration:.35})
      .call(function(){if(an&&Math.random()>.7)ln()})
      .to({},{duration:.4})
      .call(function(){if(an)cf(30+Math.floor(Math.random()*20))})
      .to({},{duration:.5})
    gsap.timeline({repeat:-1,delay:.3})
      .call(function(){if(an)cf(25+Math.floor(Math.random()*15))})
      .to({},{duration:.9})
    ;(function r(){
      x.clearRect(0,0,c.width,c.height)
      for(var i=pt.length-1;i>=0;i--){var p=pt[i];p.vy+=.025;p.x+=p.vx+Math.sin(p.swPh)*p.swing;p.y+=p.vy;p.rot+=p.rotSpd;p.swPh+=p.swSpd;p.op-=p.decay;if(p.y>c.height+40||p.op<=0){pt.splice(i,1);continue}x.save();x.translate(p.x,p.y);x.rotate(p.rot*Math.PI/180);x.globalAlpha=Math.max(0,p.op);x.fillStyle=p.color;x.fillRect(-p.w/2,-p.h/2,p.w,p.h);x.restore()}
      for(var j=fw.length-1;j>=0;j--){var f=fw[j];f.x+=f.vx;f.y+=f.vy;f.vy+=f.gravity;f.vx*=.99;f.life-=f.decay;if(f.life<=0){fw.splice(j,1);continue}x.beginPath();x.arc(f.x,f.y,f.r*f.life,0,Math.PI*2);x.fillStyle=f.color;x.globalAlpha=f.life;x.fill();x.globalAlpha=1}
      if(an)requestAnimationFrame(r)
    })()
  }
  setTimeout(function(){an=false;if(tw)tw.kill();setTimeout(function(){pt=[];fw=[];c.style.display='none'},3e3)},9e5)
  window.sc=st
  window.stopCelebration=function(){an=false;if(tw)tw.kill();setTimeout(function(){pt=[];fw=[];c.style.display='none'},3e3)}
})()