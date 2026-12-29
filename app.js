const menuToggle=document.getElementById('menuToggle');const nav=document.getElementById('nav');
menuToggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuToggle.setAttribute('aria-expanded',String(open));});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menuToggle.setAttribute('aria-expanded','false');}));
document.getElementById('year').textContent=new Date().getFullYear();

// Demo enquiry: opens the visitor's email app. Replace this address before launch.
const CONTACT_EMAIL='hello@neuralflow.ai';
document.getElementById('contactForm').addEventListener('submit',e=>{e.preventDefault();const data=new FormData(e.currentTarget);const subject=encodeURIComponent('NeuralFlow AI enquiry — '+data.get('interest'));const body=encodeURIComponent(`Name: ${data.get('name')}\nEmail: ${data.get('email')}\nInterested in: ${data.get('interest')}\n\nDetails:\n${data.get('message')||'Not provided'}`);document.getElementById('formHint').textContent='Opening your email app. Please review and send the prepared enquiry.';window.location.href=`mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;});

const launcher=document.getElementById('chatLauncher'),panel=document.getElementById('chatPanel');
function toggleChat(show){panel.classList.toggle('open',show);panel.setAttribute('aria-hidden',String(!show));if(show)document.getElementById('chatInput').focus();}
launcher.addEventListener('click',()=>toggleChat(true));document.getElementById('chatClose').addEventListener('click',()=>toggleChat(false));
const messages=document.getElementById('chatMessages');
function addMessage(text,who){const div=document.createElement('div');div.className='message '+who;div.textContent=text;messages.appendChild(div);messages.scrollTop=messages.scrollHeight;}
function replyTo(text){const t=text.toLowerCase();let answer='Thanks for sharing. NeuralFlow can help map that process into a practical automation. Tell us which apps or tools your team currently uses, and what you want to happen automatically.';if(t.includes('support')||t.includes('customer'))answer='A customer support assistant can answer common questions, collect details and hand complex cases to a person. A good first step is listing your top 10 repeated customer questions.';else if(t.includes('lead')||t.includes('sales'))answer='A lead workflow can capture enquiries, ask qualifying questions, organize prospects and remind your team to follow up. Where do your leads arrive today: website, WhatsApp, social media or calls?';else if(t.includes('whatsapp'))answer='WhatsApp automation can acknowledge enquiries, collect key details and route conversations. Production messaging requires an approved WhatsApp Business Platform setup.';else if(t.includes('price')||t.includes('cost'))answer='Project pricing depends on the workflow, integrations and ongoing usage. We can first define a small proof of concept before estimating the full build.';setTimeout(()=>addMessage(answer,'bot'),450);}
function sendChat(text){if(!text.trim())return;addMessage(text,'user');replyTo(text);}
document.getElementById('chatForm').addEventListener('submit',e=>{e.preventDefault();const input=document.getElementById('chatInput');sendChat(input.value);input.value='';});
document.querySelectorAll('[data-prompt]').forEach(b=>b.addEventListener('click',()=>sendChat(b.dataset.prompt)));
