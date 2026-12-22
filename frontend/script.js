const chat=document .getElementById('chat');
const input=document.getElementById( 'msg');
document. getElementById(' send').onclick=()=>(const t=input,value.trim();
if(!t)return;
add( 'YOU: '+t, 'user');input.value=11;
add('J.A.R.V.I.S: Processing...', 'ai');
setTimeout(()=>f
chat.lastChild.innerText='J.A.R.V.I.S: Systems online. How may I assist you, Boss?';子, 1000);
function add(text, who)f
const d=document.createElement('div')；d.className='msg 'twho;
d.innerText=text;
chat.appendChild(d);
chat.scrollTop=chat.scrollHeight;
}
