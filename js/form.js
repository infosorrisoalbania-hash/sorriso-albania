const form=document.getElementById("consultationForm"),statusEl=document.getElementById("formStatus"),startedAt=Date.now();
function fileToBase64(file){return new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>resolve(String(r.result).split(",")[1]||"");r.onerror=reject;r.readAsDataURL(file);});}
form?.addEventListener("submit",async e=>{
  e.preventDefault();statusEl.textContent="";statusEl.className="form-status";
  if(!form.reportValidity())return;
  const fd=new FormData(form);if(fd.get("company"))return;
  if(Date.now()-startedAt<2500){statusEl.textContent="Attendi qualche secondo e riprova.";statusEl.classList.add("error");return;}
  if(!window.SITE_CONFIG.googleSheetsWebhookUrl){statusEl.textContent="Configura prima il webhook Google Sheets nel file js/config.js.";statusEl.classList.add("error");return;}
  const file=fd.get("documento");if(file&&file.size>10*1024*1024){statusEl.textContent="Il file non può superare 10 MB.";statusEl.classList.add("error");return;}
  const p=new URLSearchParams(location.search),payload={submittedAt:new Date().toISOString(),source:"website",nome:fd.get("nome")||"",cognome:fd.get("cognome")||"",telefono:fd.get("telefono")||"",email:fd.get("email")||"",eta:fd.get("eta")||"",residenza:fd.get("residenza")||"",trattamento:fd.get("trattamento")||"",preferenzaContatto:fd.get("preferenzaContatto")||"",periodoViaggio:fd.get("periodoViaggio")||"",disponibilitaOraria:fd.get("disponibilitaOraria")||"",messaggio:fd.get("messaggio")||"",privacyConsent:fd.get("privacyConsent")==="on",marketingConsent:fd.get("marketingConsent")==="on",pageUrl:location.href,utmSource:p.get("utm_source")||"",utmMedium:p.get("utm_medium")||"",utmCampaign:p.get("utm_campaign")||""};
  if(file&&file.size){payload.fileName=file.name;payload.fileMimeType=file.type;payload.base64File=await fileToBase64(file);}
  const btn=form.querySelector("button[type=submit]");btn.disabled=true;btn.textContent="Invio in corso…";
  try{const res=await fetch(window.SITE_CONFIG.googleSheetsWebhookUrl,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify(payload)});if(!res.ok)throw new Error();statusEl.textContent="Grazie! La tua richiesta è stata inviata correttamente.";statusEl.classList.add("success");form.reset();}
  catch{statusEl.textContent="Non è stato possibile inviare la richiesta. Riprova oppure contattaci tramite WhatsApp.";statusEl.classList.add("error");}
  finally{btn.disabled=false;btn.textContent="💬 Richiedi consulenza gratuita";}
});