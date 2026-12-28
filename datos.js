const {projectId,apiKey}=window.FIREBASE_CONFIG;
const ready=Boolean(projectId&&apiKey);
const endpoint='https://firestore.googleapis.com/v1/projects/'+encodeURIComponent(projectId)+'/databases/(default)/documents/';
let token='';
async function request(url,options={}){
 const response=await fetch(url,{...options,referrerPolicy:'no-referrer',cache:'no-store',signal:AbortSignal.timeout(22000)});
 const data=await response.json();
 if(!response.ok)throw Object.assign(new Error('Solicitud rechazada'),{status:response.status});
 return data
}
function db(path,fields){
 if(!ready)throw Error('Falta configuración');
 const headers={'Content-Type':'application/json'};
 if(token)headers.Authorization='Bearer '+token;
 return request(endpoint+path,{headers,...(fields?{method:'POST',body:JSON.stringify({fields:Object.fromEntries(Object.entries(fields).map(([k,v])=>[k,{stringValue:v}]))})}:{})})
}
const validKey=k=>/^[a-f0-9]{40}$/.test(k);
