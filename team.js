document.addEventListener('pointermove',e=>{
 if(motion.matches||e.pointerType==='touch')return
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
 const line=(a,b,k,indirect=false)=>{
  const p=document.createElementNS('http://www.w3.org/2000/svg','path')
  p.setAttribute('d','M'+a.x+' '+a.b+' V'+k+' H'+b.x+' V'+b.y)
  if(indirect)p.setAttribute('class','indirect')
  wires.append(p)
 }
 wires.replaceChildren()
 const boss=box($('.throne')),deputy=box($('.underboss')),advisor=box($('.advisor'))
 line(boss,deputy,(boss.b+deputy.y)/2)
 // The professor advises alongside the Boss, outside the reporting line.
 const level=(advisor.y+advisor.b)/2
 line({x:boss.x,b:level},{x:advisor.x,y:level},level,true)
 const units=all('.unit'), ends=[]
 for(const u of units){
  const capo=box(u.querySelector('.capo'))
  line(deputy,capo,deputy.b+(.48*(capo.y-deputy.b)))
  const troops=[...u.querySelectorAll('.soldier')].map(box)
  for(const s of troops)line(capo,s,(capo.b+troops[0].y)/2)
  ends.push(...(troops.length?troops:[capo]))
 }
 for(const s of all('.reserve .soldier').map(box)){
  line(deputy,s,s.y-24)
  ends.push(s)
 }
 const cards=all('.associate').map(box)
 const partners=cards.filter(p=>p.y===cards[0].y)
 if(partners.length){
  const k=(Math.max(...ends.map(s=>s.b))+partners[0].y)/2
  const xs=[...ends,...partners].map(node=>node.x)
  line({x:Math.min(...xs),b:k},{x:Math.max(...xs),y:k},k,true)
  for(const s of ends)line(s,{x:s.x,y:k},k,true)
  for(const p of partners)line({x:p.x,b:k},p,k,true)
 }
}
const layout=new ResizeObserver(wireTree)
layout.observe(tree)
document.fonts.ready.then(wireTree)
