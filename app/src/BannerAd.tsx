import {useEffect,useRef,useState} from 'react';
import {adSenseConfig} from './ads';

const config=adSenseConfig(import.meta.env);
let loading:Promise<void>|undefined;
function loadAdSense(){
 if(loading)return loading;
 loading=new Promise<void>((resolve,reject)=>{
  const script=document.createElement('script');script.async=true;script.crossOrigin='anonymous';
  script.src='https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client='+config.client;
  script.onload=()=>resolve();script.onerror=()=>{script.remove();loading=undefined;reject(new Error('AdSense unavailable'))};
  document.head.append(script);
 });
 return loading;
}

/** Inline ads never grant or restrict access to moon content. */
export function BannerAd(){
 const ref=useRef<HTMLModElement>(null);
 const [failed,setFailed]=useState(false);
 const allowed=config.enabled&&import.meta.env.PROD&&['mea-luna.com','www.mea-luna.com'].includes(window.location.hostname);
 useEffect(()=>{
  const target=ref.current;if(!allowed||!target)return;
  let disposed=false;
  const status=new MutationObserver(()=>{if(target.dataset.adStatus==='unfilled')setFailed(true)});
  status.observe(target,{attributes:true,attributeFilter:['data-ad-status']});
  const visible=new IntersectionObserver(entries=>{
   if(!entries.some(entry=>entry.isIntersecting))return;
   visible.disconnect();
   void loadAdSense().then(()=>{
    if(disposed||target.dataset.requested)return;
    target.dataset.requested='true';
    const adsWindow=window as Window&{adsbygoogle?:Record<string,never>[]};
    (adsWindow.adsbygoogle??=[]).push({});
   }).catch(()=>{if(!disposed)setFailed(true)});
  },{rootMargin:'200px'});
  visible.observe(target);
  return()=>{disposed=true;visible.disconnect();status.disconnect()};
 },[allowed]);
 if(!allowed)return null;
 return <aside className="web-ad" aria-label="광고" hidden={failed}>
  <span className="web-ad-label">광고</span>
  <ins ref={ref} className="adsbygoogle" style={{display:'block'}} data-ad-client={config.client} data-ad-slot={config.slot} data-ad-format="auto" data-full-width-responsive="true"/>
 </aside>;
}
