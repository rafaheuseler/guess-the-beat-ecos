const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],main=$('main'),modal=$('dialog'),menuMusic=$('audio'),victory=$('#victory'),engine=new Engine()
let music=menuMusic
const icons={exit:'M10 3H3v18h7M9 12h12M16 7l5 5-5 5',settings:'M3 6h4m4 0h10M3 12h11m4 0h3M3 18h3m4 0h11M7 4h4v4H7zM14 10h4v4h-4zM6 16h4v4H6z', pause:'M8 4v16M16 4v16',
 kick:'M12 2a9 9 0 1 0 .01 0M12 8a3 3 0 1 0 .01 0M5 18l-3 4M19 18l3 4',
 cym:'M1 7h22M1 11h22M12 3v16M5 22l7-4 7 4',
 tom:'M4 5h16l-2 12H6zM4 9h16M12 17v5',
 clap:'M7 14V6a1.5 1.5 0 0 1 3 0v6-9a1.5 1.5 0 0 1 3 0v9-8a1.5 1.5 0 0 1 3 0v8-5a1.5 1.5 0 0 1 3 0v8q0 7-7 7-4 0-9-9-1-4 4 1z',
 play:'M6 3v18l15-9z',stop:'M4 4h16v16H4z',close:'M5 5l14 14M19 5L5 19',map:'M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3zM9 2v17M15 5v17',sound:'M2 9h4l6-5v16l-6-5H2zM16 8q4 4 0 8M19 4q7 8 0 16',head:'M3 16v-4a9 9 0 1 1 18 0v4M3 13h5v8H3zM16 13h5v8h-5z',home:'M2 11L12 2l10 9v10h-7v-7H9v7H2z',check:'M3 12l6 6L21 5',undo:'M10 4L3 11l7 7M3 11h11q7 0 7 9',hint:'M9 18v-2a7 7 0 1 1 6 0v2zM10 22h4',swap:'M3 7h17l-4-4M21 17H4l4 4',drum:'M3 7h18v12H3zM3 7l6 12 6-12 6 12M3 4l7 1M21 3l-7 2',help:'M6 8a6 6 0 1 1 9 5l-3 2v2M12 20v2',clear:'M3 6h18M9 3h6M6 6l1 15h10l1-15M10 10v7M14 10v7',note:'M9 17V5l11-2v12M9 17a3 3 0 1 1-3-3h3M20 15a3 3 0 1 1-3-3h3'
}
function icon(k){return '<svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.3" fill="'+(['play','stop'].includes(k)?'currentColor':'none')+'"><path d="'+icons[k]+'"/></svg>'}
function btn(id,label,k='',cl='',title=''){return '<button id="'+id+'" class="'+cl+'" '+(title?'title="'+title+'" aria-label="'+title+'"':'')+'>'+(k?icon(k):'')+label+'</button>'}
const sectors=['Fundo Abissal','Casa de Bombas','Jardim de Algas','Sala de Máquinas','Torre do Sonar','Doca de Resgate'],names=['Bumbo','Caixa','Chimbal','Tom','Palma'],colors=['#ffbd52','#62e5d4','#f18eac','#b7a3ff','#d4ed83'],num=i=>String(i).padStart(2,'0')
