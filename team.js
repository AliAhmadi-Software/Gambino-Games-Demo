document.addEventListener('pointermove',e=>{
 if(motion.matches||compact.matches||e.pointerType==='touch')return
 const target=e.target.closest('.tilt')
 if(!target)return
 const r=target.getBoundingClientRect()
 target.style.setProperty('--ry',((e.clientX-r.left)/r.width-.5)*36+'deg')
 target.style.setProperty('--rx',(.5-(e.clientY-r.top)/r.height)*32+'deg')
})
for(const die of all('.die')){
 ;[[4],[0,8],[0,4,8],[0,2,6,8],[0,2,4,6,8],[0,2,3,5,6,8]].forEach(points=>{
 const side=document.createElement('b')
 for(const i of points){let dot=document.createElement('u');dot.style.gridArea=(Math.floor(i/3)+1)+' / '+(i%3+1);side.append(dot)}
 die.append(side)
 })
}
for(const phone of all('.phone'))phone.onclick=function(){this.classList.toggle('flip');this.setAttribute('aria-pressed',this.classList.contains('flip'))}
// Wire card centres in layout coordinates so pointer tilt does not move the lines.
const tree=$('.tree'),wires=$('.wires')
function wireTree(){
 const box=el=>({x:el.offsetLeft+el.offsetWidth/2,y:el.offsetTop,b:el.offsetTop+el.offsetHeight})
 const line=(a,b,k)=>{
  const p=document.createElementNS('http://www.w3.org/2000/svg','path')
  p.setAttribute('d','M'+a.x+' '+a.b+' V'+k+' H'+b.x+' V'+b.y)
  wires.append(p)
 }
 wires.replaceChildren()
 const boss=box($('.throne')),deputy=box($('.underboss'))
 // The central line runs through the gap between adviser pairs on phones.
 line(boss,deputy,(boss.b+deputy.y)/2)
 const advisers=all('.officers .boss_associate').map(box)
 for(const seat of advisers){
  const above=advisers.filter(other=>other.y<seat.y)
  const start=Math.max(boss.b,...above.map(other=>other.b))
  line({x:boss.x,b:start},seat,(start+seat.y)/2)
 }
 const units=all('.unit')
 for(const u of units){
  const capo=box(u.querySelector('.capo'))
  line(deputy,capo,deputy.b+(.48*(capo.y-deputy.b)))
  const troops=[...u.querySelectorAll('.soldier')].map(box)
  for(const s of troops)line(capo,s,(capo.b+troops[0].y)/2)
 }
 for(const s of all('.reserve .soldier').map(box)){
  line(deputy,s,s.y-24)
 }
}
const layout=new ResizeObserver(wireTree)
layout.observe(tree)
document.fonts.ready.then(wireTree)
