
let state=JSON.parse(localStorage.draft||'{}');const $=id=>document.getElementById(id);
function apply(){let p=$('preview');p.style.background=state.bg||p.dataset.bg;p.style.color=state.color||p.dataset.fg;p.style.fontFamily=state.font||'Georgia';$('pHead').textContent=state.head||p.dataset.head;$('pMsg').textContent=state.msg||'Wishing you joy, love and beautiful moments.';$('pTo').textContent=state.to?'For '+state.to:'';$('pFrom').textContent=state.from?'From '+state.from:'';$('pHead').style.fontSize=(state.size||42)+'px';let img=$('pPhoto');if(state.photo){img.src=state.photo;img.style.display='block';img.style.width=(state.psize||180)+'px'} }
['to','from','head','msg','font','size','color','bg','psize'].forEach(k=>{let e=$(k);if(e){if(state[k])e.value=state[k];e.oninput=()=>{state[k]=e.value;localStorage.draft=JSON.stringify(state);apply()}}});
$('photo').onchange=e=>{let r=new FileReader();r.onload=()=>{state.photo=r.result;try{localStorage.draft=JSON.stringify(state)}catch(x){}apply()};r.readAsDataURL(e.target.files[0])};
function resetCard(){state={};localStorage.removeItem('draft');location.reload()}
function sticker(s){$('stickers').textContent+=s}
function draw(w,h){let c=document.createElement('canvas');c.width=w;c.height=h;let x=c.getContext('2d');let g=x.createLinearGradient(0,0,w,h);g.addColorStop(0,'#7c3aed');g.addColorStop(1,'#e91e63');x.fillStyle=state.bg&&state.bg[0]=='#'?state.bg:g;x.fillRect(0,0,w,h);x.fillStyle=state.color||'#fff';x.textAlign='center';x.font='bold '+(w/14)+'px Georgia';wrap(x,$('pHead').textContent,w/2,h*.38,w*.85,w/12);x.font=(w/26)+'px Arial';wrap(x,$('pMsg').textContent,w/2,h*.58,w*.8,w/20);x.fillText($('pFrom').textContent,w/2,h*.82);return c}
function wrap(x,t,cx,y,mw,lh){let words=t.split(' '),line='';for(let wd of words){if(x.measureText(line+wd).width>mw){x.fillText(line,cx,y);y+=lh;line=''}line+=wd+' '}x.fillText(line,cx,y)}
function download(type){let s=$('csize').value.split('x');let c=draw(+s[0],+s[1]);let a=document.createElement('a');a.download='ecard.'+type;a.href=c.toDataURL('image/'+type,.92);a.click()}
function shareLink(){let d={...state};delete d.photo;return location.origin+location.pathname+'?card='+btoa(unescape(encodeURIComponent(JSON.stringify(d))))}
async function shareCard(){let u=shareLink();if(navigator.share)await navigator.share({title:document.title,url:u});else{await navigator.clipboard.writeText(u);alert('Link copied')}}
function qr(){let u=encodeURIComponent(shareLink());$('qrimg').src='https://api.qrserver.com/v1/create-qr-code/?size=220x220&data='+u;$('qrimg').style.display='block'}
let q=new URLSearchParams(location.search).get('card');if(q){try{state=JSON.parse(decodeURIComponent(escape(atob(q))))}catch(e){}}
apply();
