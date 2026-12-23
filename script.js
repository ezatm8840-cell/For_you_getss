const canvas=document.getElementById("stars"),ctx=canvas.getContext("2d");
let stars=[];
function resize(){canvas.width=innerWidth*devicePixelRatio;canvas.height=innerHeight*devicePixelRatio;ctx.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0);stars=Array.from({length:Math.min(150,Math.floor(innerWidth/5))},()=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:Math.random()*1.3+.2,a:Math.random()*.7+.15,s:Math.random()*.012+.003}))}
function draw(){ctx.clearRect(0,0,innerWidth,innerHeight);for(const p of stars){p.a+=Math.sin(Date.now()*p.s)*.003;ctx.fillStyle=`rgba(255,220,239,${Math.max(.08,Math.min(.8,p.a))})`;ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fill()}requestAnimationFrame(draw)}
addEventListener("resize",resize);resize();draw();

const roseArt = [
"                 .-=====-.                 ",
"             .-==  @@@@@  ==-.             ",
"           .==  @@  @@@  @@  ==.           ",
"          /  @@  @@@@@@@  @@   \\          ",
"         / @@  @@@@@@@@@@@  @@  \\         ",
"        | @@  @@@@@@@@@@@@@  @@  |        ",
"        | @@  @@@@@@@@@@@@@  @@  |        ",
"         \\  @@  @@@@@@@@@  @@   /         ",
"          \\   @@  @@@@@  @@    /          ",
"            '==.  @@@  .=='               ",
"                '-----'                   ",
"                   ||                     ",
"              //// || \\\\                 ",
"            ///    ||    \\\\               ",
"                  ||                      ",
"             _____||_____                 ",
"          __/     ||     \\__              ",
"        _/        ||        \\_            ",
"                  ||                      ",
"                  ||                      ",
"                  ||                      "
].join("\\n");
const rose=document.getElementById("rose");
rose.textContent=roseArt;
setTimeout(()=>{rose.classList.add("show");document.querySelector(".glow").classList.add("on")},450);
setTimeout(()=>document.querySelector(".for-you").classList.add("visible"),2600);
setTimeout(()=>document.getElementById("hint").textContent="Something beautiful, made just for you.",1800);
document.getElementById("reveal").addEventListener("click",()=>{
 const msg=document.getElementById("message");msg.hidden=false;
 document.getElementById("reveal").textContent="رسالتك وصلت ♡";
 document.getElementById("hint").textContent="A message from the heart";
 msg.scrollIntoView({behavior:"smooth",block:"nearest"});
});
