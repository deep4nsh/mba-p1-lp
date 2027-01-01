'use strict';
const mode=new URLSearchParams(location.search).get('mode');
if(mode==='preview'){
 const note=document.getElementById('preview-notice');note.hidden=false;note.textContent='Preview complete. Your details have not been sent because the guidance form is not connected yet.';
}else if(mode==='submitted'){
 document.getElementById('thanks-title').textContent='Your guidance request is received.';
 document.getElementById('thanks-message').textContent='The MBA Wallah team will contact you using the mobile number you provided. Meanwhile, you can keep exploring the faculty and teaching previews.';
}
