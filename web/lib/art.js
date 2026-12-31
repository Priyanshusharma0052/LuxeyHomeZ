export function artSvg(p){
 const sky={Flat:'#e8effe',Villa:'#fdf0e2',Plot:'#e9f7ee',Commercial:'#f1eafd',Farm:'#fbeef6'}[p.type];let s='';
 if(p.type==='Flat'||p.type==='Commercial'){s='<path fill="#46518f" d="M110 45h100v135H110zM214 85h70v95h-70z"/>';for(let y=58;y<165;y+=26)for(let x=122;x<200;x+=28)s+=`<path fill="#f7c97e" d="M${x} ${y}h18v14h-18z"/>`}
 else if(p.type==='Villa')s='<path fill="#fff" d="M100 100h200v80H100z"/><path fill="#46518f" d="M85 102 200 45l115 57z"/><path fill="#f7c97e" d="M122 120h45v35h-45zM233 120h45v35h-45z"/><path fill="#5fae82" d="M185 130h30v50h-30z"/>';
 else if(p.type==='Plot')s='<path fill="#c2a578" d="M80 175 140 110h170l-30 65z"/><path stroke="#46518f" stroke-width="3" fill="none" stroke-dasharray="9 7" d="M80 175 140 110h170l-30 65z"/><path stroke="#46518f" stroke-width="4" d="M215 140V75"/><path fill="#f7c97e" d="M215 75h50l-12 14 12 14h-50z"/>';
 else for(let x=50;x<380;x+=55)s+=`<path stroke="#46518f" stroke-width="5" d="M${x} 175v-35"/><circle cx="${x}" cy="120" r="27" fill="#5fae82"/><circle cx="${x+8}" cy="114" r="5" fill="#f7c97e"/>`;
 return `<svg viewBox="0 0 400 210" aria-hidden="true"><path fill="${sky}" d="M0 0h400v210H0z"/><path fill="#bfe0cb" d="M0 170q120-20 220 0t180 0v40H0z"/>${s}</svg>`;
}
