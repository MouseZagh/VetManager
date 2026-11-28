fetch('/api/animais').then(r=>{if(!r.ok)throw new Error('Erro na API');return r.json();}).then(animais=>{document.getElementById('totalAnimais').textContent=animais.length;}).catch(()=>{document.getElementById('totalAnimais').textContent='—';});

fetch('/api/tutores').then(r=>{if(!r.ok)throw Error();return r.json()}).then(a=>document.getElementById('totalTutores').textContent=a.length).catch(()=>document.getElementById('totalTutores').textContent='—');
