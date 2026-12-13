'use strict';
window.PL = (() => {
 const endpoint='https://script.google.com/macros/s/AKfycbyudwNWmqJOYeYX_-K384hH3aIbgC8cZeWMcPA0P48a-y32oTv_o5LPTad5XdzUH4V5KA/exec', key='3pl.session.v2';
 const session=()=>{try{return JSON.parse(localStorage.getItem(key))||null}catch{return null}};
 const setSession=s=>localStorage.setItem(key,JSON.stringify(s));
 const logout=()=>{localStorage.removeItem(key);sessionStorage.removeItem(key);sessionStorage.removeItem("3pl.initialHome");location.replace('index.html')};
 async function request(action,params={},timeout=45000){const ctl=new AbortController(),timer=setTimeout(()=>ctl.abort(),timeout);try{if(!navigator.onLine)throw Error('You’re offline. Connect to the internet and try again.');const body={...params,action};if(action!=='login'&&session()?.token)body.token=session().token;const res=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'text/plain;charset=UTF-8'},body:JSON.stringify(body),redirect:'follow',signal:ctl.signal,credentials:'omit',cache:'no-store'});if(!res.ok)throw Error('Server returned HTTP '+res.status);const data=await res.json();if(data.result!=='success'){const e=Error(data.message||'Request failed');e.code=data.code;e.retryable=data.retryable;throw e}return data}catch(e){if(e.name==='AbortError')throw Error('Request timed out. Check saved picks before trying again.');throw e}finally{clearTimeout(timer)}}
 return {request,session,setSession,logout};
})();
