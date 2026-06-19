
function login(){
 const u=document.getElementById('username');
 if(!u) return;
 localStorage.setItem('ps99user',u.value);
 alert('Welcome '+u.value);
}
window.onload=()=>{
 const e=document.getElementById('savedUser');
 if(e){e.textContent=localStorage.getItem('ps99user')||'Guest';}
}
