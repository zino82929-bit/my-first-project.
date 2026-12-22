const $ = (id) => document.getElementById(id);
const toast = (message) => { const el=$('toast'); el.textContent=message; el.classList.add('show'); setTimeout(()=>el.classList.remove('show'),1800); };

document.querySelectorAll('.tab').forEach(tab=>tab.addEventListener('click',()=>{
  document.querySelectorAll('.tab').forEach(t=>t.classList.remove('active'));
  document.querySelectorAll('.panel').forEach(p=>p.classList.remove('active'));
  tab.classList.add('active'); $(tab.dataset.tool).classList.add('active');
}));

function updateCounts(){
  const value=$('counterInput').value;
  $('words').textContent=(value.trim().match(/\S+/g)||[]).length;
  $('chars').textContent=value.length;
  $('charsNoSpace').textContent=value.replace(/\s/g,'').length;
  $('lines').textContent=value.length?value.split(/\r\n|\r|\n/).length:0;
}
$('counterInput').addEventListener('input',updateCounts);
$('clearText').addEventListener('click',()=>{$('counterInput').value='';updateCounts();});

document.querySelectorAll('.caseBtn').forEach(btn=>btn.addEventListener('click',()=>{
  const value=$('caseInput').value; const mode=btn.dataset.case;
  let output=value;
  if(mode==='upper') output=value.toUpperCase();
  if(mode==='lower') output=value.toLowerCase();
  if(mode==='title') output=value.toLowerCase().replace(/\b\w/g,c=>c.toUpperCase());
  if(mode==='sentence') output=value.toLowerCase().replace(/(^\s*[a-z]|[.!?]\s+[a-z])/g,c=>c.toUpperCase());
  $('caseOutput').value=output;
}));

async function copyValue(id){
  const el=$(id); const value=el.value ?? el.textContent;
  if(!value){toast('Nothing to copy yet');return;}
  try{await navigator.clipboard.writeText(value);toast('Copied to clipboard');}
  catch{el.focus();el.select();document.execCommand('copy');toast('Copied to clipboard');}
}
document.querySelectorAll('[data-copy]').forEach(btn=>btn.addEventListener('click',()=>copyValue(btn.dataset.copy)));

$('length').addEventListener('input',()=> $('lengthValue').textContent=$('length').value);
$('generate').addEventListener('click',()=>{
  const groups=[];
  if($('upper').checked)groups.push('ABCDEFGHJKLMNPQRSTUVWXYZ');
  if($('lower').checked)groups.push('abcdefghijkmnopqrstuvwxyz');
  if($('numbers').checked)groups.push('23456789');
  if($('symbols').checked)groups.push('!@#$%^&*()-_=+[]{}?');
  if(!groups.length){toast('Choose at least one character type');return;}
  const chars=groups.join(''); const length=Number($('length').value);
  const randomIndex=max=>{const a=new Uint32Array(1);crypto.getRandomValues(a);return a[0]%max;};
  const result=groups.map(g=>g[randomIndex(g.length)]);
  while(result.length<length)result.push(chars[randomIndex(chars.length)]);
  for(let i=result.length-1;i>0;i--){const j=randomIndex(i+1);[result[i],result[j]]=[result[j],result[i]];}
  $('passwordOutput').value=result.join('');
});

$('makeQr').addEventListener('click',()=>{
  const value=$('qrInput').value.trim(); const target=$('qrResult');
  if(!value){toast('Enter some text or a URL first');return;}
  const img=document.createElement('img');
  img.alt='Generated QR code';
  img.src='https://api.qrserver.com/v1/create-qr-code/?size=220x220&data='+encodeURIComponent(value);
  img.onerror=()=>{target.textContent='Could not load the QR service. Check your connection and try again.';};
  target.replaceChildren(img);
});
$('saveNote').addEventListener('click',()=>{
  try{localStorage.setItem('zinoutils-note',$('notes').value);$('noteStatus').textContent='Saved on this device.';toast('Note saved');}
  catch{$('noteStatus').textContent='Your browser could not save this note.';}
});
$('notes').value=localStorage.getItem('zinoutils-note')||'';
$('copyNote').addEventListener('click',()=>copyValue('notes'));
$('clearNote').addEventListener('click',()=>{$('notes').value='';$('noteStatus').textContent='Note cleared from the editor. Save to update local storage.';});
