import {shareText,type ShareContent} from './sharing';
/** Browser integrations, invoked only after a user action. */
export async function currentLocation():Promise<GeolocationCoordinates>{
  return new Promise((resolve,reject)=>{
    if(!navigator.geolocation){reject(new Error('위치 기능을 지원하지 않아요. 지역을 직접 선택해 주세요.'));return}
    navigator.geolocation.getCurrentPosition(p=>resolve(p.coords),()=>reject(new Error('위치를 가져오지 못했어요. 지역을 직접 선택해 주세요.')),{timeout:12000,maximumAge:300000,enableHighAccuracy:false});
  });
}
export async function shareMessage(content:ShareContent):Promise<'shared'|'copied'>{
 const url=new URL('/',window.location.origin);url.searchParams.set('entry',content.kind);
 const text=shareText(content,url.href);
 if(navigator.share){await navigator.share({title:content.title,text});return 'shared'}
 if(!navigator.clipboard?.writeText)throw new Error('이 브라우저에서는 공유를 지원하지 않아요.');
 await navigator.clipboard.writeText(text);return 'copied';
}
export function sharedEntry(){try{return new URL(window.location.href).searchParams.get('entry')==='fortune'?'fortune':'personality'}catch{return 'personality'}}
