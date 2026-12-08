const DURATION=2600;
function runBasicDownload(){
  const button=document.querySelector("#basicDownloadBtn");
  if(button.classList.contains("downloading"))return;
  button.classList.remove("completed");
  button.classList.add("downloading");
  const label=button.querySelector(".basic-btn-text");
  const percent=button.querySelector(".basic-percent");
  const icon=button.querySelector(".download-icon");
  const check=button.querySelector(".basic-check");
  label.textContent="Download";
  icon.style.display="none";check.style.display="none";
  const started=performance.now();
  function tick(now){
    const value=Math.min(100,Math.floor((now-started)/DURATION*100));
    button.style.setProperty("--progress",`${value}%`);
    percent.textContent=`${value}%`;
    if(value<100){requestAnimationFrame(tick);return;}
    button.classList.remove("downloading");
    button.classList.add("completed");
    label.textContent="Download";
    icon.style.display="none";check.style.display="block";
  }
  requestAnimationFrame(tick);
}
function runPremiumDownload(){
  const wrap=document.querySelector("#premiumDownloadWrap");
  const button=document.querySelector("#premiumDownloadBtn");
  const circle=document.querySelector("#premiumProgressCircle");
  const counter=document.querySelector("#premiumProgressCounter");
  if(wrap.classList.contains("downloading"))return;
  wrap.classList.remove("completed");
  wrap.classList.add("downloading");
  button.setAttribute("aria-label","Download in progress");
  const circumference=2*Math.PI*76;
  const started=performance.now();
  function tick(now){
    const value=Math.min(100,Math.floor((now-started)/DURATION*100));
    const offset=circumference-(value/100)*circumference;
    circle.style.strokeDasharray=String(circumference);
    circle.style.strokeDashoffset=String(offset);
    counter.textContent=`${value}%`;
    if(value<100){requestAnimationFrame(tick);return;}
    wrap.classList.remove("downloading");
    wrap.classList.add("completed");
    button.setAttribute("aria-label","Download complete");
    counter.textContent="100%";
  }
  requestAnimationFrame(tick);
}
document.querySelector("#basicDownloadBtn").addEventListener("click",runBasicDownload);
document.querySelector("#premiumDownloadBtn").addEventListener("click",runPremiumDownload);
