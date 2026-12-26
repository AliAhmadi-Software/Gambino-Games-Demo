const $=q=>document.querySelector(q),all=q=>[...document.querySelectorAll(q)]
const header=$('header'),menu=$('#menu'),nav=all('nav a')
function toggle(open){
 header.classList.toggle('open',open)
 menu.setAttribute('aria-expanded',open)
}
menu.onclick=()=>toggle(!header.classList.contains('open'))
header.onclick=e=>{if(e.target.closest('a')) toggle(false)}
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)})
const compact = matchMedia('(max-width: 800px), (max-height: 500px) and (max-width: 1000px)')
function placeSound(){
 const button=$('#sound')
 if(compact.matches) header.insertBefore(button,menu)
 else $('.tools').append(button)
 toggle(false)
}
placeSound()
compact.addEventListener('change',placeSound)
document.addEventListener('click',e=>{if(!header.contains(e.target))toggle(false)})
function sync(){
 header.classList.toggle('solid',scrollY>40)
 nav.forEach(a=>{const r=$(a.hash).getBoundingClientRect();a.classList.toggle('active',r.top<110&&r.bottom>=110)})
}
addEventListener('resize',sync)
addEventListener('scroll',sync,{passive:true});sync()
const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('waiting');io.unobserve(e.target)}}),{threshold:.08})
all('.reveal').forEach(el=>{el.classList.add('waiting');io.observe(el)})
$('#apply').onclick=()=>$('select').selectedIndex=1
$('form').onsubmit=async e=>{
 e.preventDefault()
 const data=Object.fromEntries(new FormData(e.target))
 const message=data.subject+'\n\n'+data.message+'\n\n'+data.name+'\n'+data.email
 try{await navigator.clipboard.writeText(message);$('output').textContent='Draft copied. Nothing was sent.'}
 catch{$('output').textContent='Select and copy your draft below.\n\n'+message}
}
const canvas=$('#ash'),ctx=canvas.getContext('2d'),motion=matchMedia('(prefers-reduced-motion: reduce)')
const motes=Array.from({length:90},()=>[Math.random(),Math.random(),Math.random()*1.8+.35])
function size(){canvas.width=canvas.offsetWidth;canvas.height=canvas.offsetHeight}
size();addEventListener('resize',size)
function animate(t){
 if(!motion.matches&&scrollY<canvas.height){
 const {width:w,height:h}=canvas
 ctx.clearRect(0,0,w,h)
 ctx.shadowColor='#ff3108';ctx.shadowBlur=6
 for(const [x,y,r] of motes){
 const k=(y+t*.000028*r)%1
 ctx.fillStyle='rgba(255,76,40,'+(.6*Math.sin(Math.PI*k)*(.5+.45*Math.sin(t*.001+x*430)))+')'
 ctx.beginPath();ctx.ellipse(x*w+30*Math.sin(k*4+x*222),h*(1-k),.57*r,r,0.5,0,7);ctx.fill()
 }
 }
 if(!motion.matches)requestAnimationFrame(animate)
}
motion.onchange=()=>{ctx.clearRect(0,0,canvas.width,canvas.height);if(!motion.matches)requestAnimationFrame(animate)}
requestAnimationFrame(animate)

const music=$('#music'),sound=$('#sound')
music.volume=.35
sound.onclick=async()=>{
 if(!music.paused){ music.pause();return }
 try{await music.play()}catch{sound.lastElementChild.textContent='Retry music';sound.setAttribute('aria-label','Retry music')}
}
function showMusic(){
 sound.setAttribute('aria-pressed',!music.paused)
 sound.lastElementChild.textContent=music.paused?'Play music':'Pause music'
 sound.setAttribute('aria-label',sound.lastElementChild.textContent)
}
music.onplay=music.onpause=showMusic
