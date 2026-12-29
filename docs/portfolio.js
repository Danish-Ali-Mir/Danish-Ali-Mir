const dialog = document.querySelector('dialog');
const overview = document.querySelector('#overview');
for (const trigger of document.querySelectorAll('[data-project]')) {
  trigger.addEventListener('click', () => {
    const source = document.getElementById(trigger.dataset.project);
    document.querySelector('#project-title').textContent = trigger.textContent.trim();
    overview.replaceChildren(source.content.cloneNode(true));
    dialog.showModal();
    dialog.scrollTop = 0;
  });
}
dialog.addEventListener('click', e => {
  const rect = dialog.getBoundingClientRect();
  if (e.clientX < rect.left || e.clientX > rect.right ||
      e.clientY < rect.top || e.clientY > rect.bottom) dialog.close();
});

// Draw three illustrative functions on a projected grid, back to front.
const canvas = document.querySelector('canvas');
const ctx = canvas.getContext('2d');
const figures = [
  {
    name: 'Loss landscape',
    height: (x,y) => 14 + 365 * Math.exp(-13*(x-.57)**2 - 21*(y-.29)**2)
      + 226 * Math.exp(-17*(x-.22)**2 - 24*(y-.69)**2)
      + 116 * Math.exp(-42*(x-.86)**2 - 14*(y-.86)**2)
      + 15*Math.sin(x*6+y*3),
    points: [[.57,.29],[.22,.69],[.86,.86]]
  },
  {
    name: 'Saddle point',
    height: (x,y) => 130 + 620*((x-.5)**2 - (y-.5)**2),
    points: [[.5,.5],[.9,.5],[.5,.92]]
  },
  {
    name: 'Radial kernel',
    height: (x,y) => 390 * Math.exp(-16*((x-.5)**2 + (y-.5)**2)),
    points: [[.5,.5],[.67,.71],[.76,.35]]
  }
];
function render(index) {
  const {height,points,name} = figures[index];
  const color = '#164df0';
  const project = (x,y) => [590+520*(x-y), 286+x*186+y*246-height(x,y)];
  ctx.clearRect(0,0,1200,790);
  ctx.fillStyle = '#ccd9f8';
  for(let y=58;y<720;y+=34) for(let x=42;x<1190;x+=34) {
    if(((x-615)/592)**2+((y-378)/342)**2<1) ctx.fillRect(x,y,2.5,2.5);
  }
  const steps = 62;
  ctx.lineWidth = 1.45;
  ctx.lineJoin = 'round';
  ctx.strokeStyle = color;
  function row(j) {
    return Array.from({length:steps+1}, (_,i) => project(i/steps,j/steps));
  }
  let back = row(0);
  for (let j=1; j<=steps; j++) {
    const front = row(j);
    ctx.beginPath();
    back.forEach(p=>ctx.lineTo(...p));
    for (let i=steps;i>=0;i--) ctx.lineTo(...front[i]);
    ctx.closePath();
    const shade = ctx.createLinearGradient(0,40,0,725);
    shade.addColorStop(0,'#a4c1ff');
    shade.addColorStop(.48,'#e4eeff');
    shade.addColorStop(1,'#fbfcff');
    ctx.fillStyle=shade;
    ctx.fill();
    ctx.beginPath();
    front.forEach(p=>ctx.lineTo(...p));
    for (let i=0;i<=steps;i++) {
      ctx.moveTo(...back[i]); ctx.lineTo(...front[i]);
    }
    ctx.stroke();
    back = front;
  }
  points.forEach(([u,v],i) => {
    const [x,y] = project(u,v);
    const top = Math.max(34, y - [105,147,198][i]);
    ctx.strokeStyle = '#3762da';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([6,6]);
    ctx.beginPath(); ctx.moveTo(x,y); ctx.lineTo(x,top); ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = color;
    ctx.fillRect(x-5,top-5,10,10);
    ctx.beginPath(); ctx.arc(x,y,9,0,Math.PI*2); ctx.fill();
    ctx.strokeStyle='white'; ctx.lineWidth=3; ctx.stroke();
  });
  document.querySelector('figcaption b').textContent = 'Fig. 0'+(index+1);
  document.querySelector('figcaption span').textContent = name;
}
let active=0;
document.querySelectorAll('.switch button').forEach((button,i) => {
  button.addEventListener('click', () => {
    active = (active + (i ? 1 : -1) + figures.length) % figures.length;
    render(active);
  });
});
render(active);
