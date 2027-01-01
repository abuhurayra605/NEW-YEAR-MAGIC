const notes = [
["A Beautiful Beginning","নতুন বছরের এই যাত্রা শুরু হোক সুন্দর কিছু মুহূর্ত দিয়ে।","May this journey begin with beautiful moments and endless hope."],
["A Little Smile","তোমার ছোট্ট একটি হাসিও চারপাশের দিনটাকে সুন্দর করে তুলতে পারে।","A little smile can make an ordinary day feel special."],
["Dream Big","তোমার প্রতিটি স্বপ্ন সাহস আর যত্ন নিয়ে এগিয়ে যাক।","May every dream find its way through courage and patience."],
["Stay Strong","কঠিন সময়েও নিজের ওপর বিশ্বাস রেখো।","Keep believing in yourself, even when the road feels long."],
["Beautiful Memories","জীবনের ছোট ছোট মুহূর্তগুলোই একদিন সবচেয়ে সুন্দর স্মৃতি হয়ে থাকে।","The little moments often become the memories we treasure most."],
["You Matter","তোমার উপস্থিতি, কথা আর kindness অনেক মূল্যবান।","Your presence and kindness matter more than you may know."],
["A Fresh Start","প্রতিটি সকাল নতুন করে শুরু করার একটি সুযোগ।","Every sunrise brings another chance to begin again."],
["Keep Shining","নিজের আলোয় এগিয়ে চলো, তোমার পথ আরও উজ্জ্বল হোক।","Keep shining in your own way. Your journey is worth celebrating."],
["Warm Wishes","তোমার দিনগুলো ভরে উঠুক শান্তি, আনন্দ আর ভালোবাসায়।","Wishing you days filled with peace, joy and warmth."],
["One Last Note","এই বইয়ের প্রতিটি পাতার মতো তোমার সামনের দিনগুলোও হোক সুন্দর।","May the pages ahead be filled with wonderful new stories."]
];

const paper=document.getElementById("paper");
const title=document.getElementById("noteTitle");
const bn=document.getElementById("noteBn");
const en=document.getElementById("noteEn");
const number=document.getElementById("pageNumber");
const counter=document.getElementById("counter");
const prev=document.getElementById("prev");
const next=document.getElementById("next");
const finish=document.getElementById("finish");

let index=0,locked=false,startX=0;

function render(){
  const n=notes[index];
  title.textContent=n[0];
  bn.textContent=n[1];
  en.textContent=n[2];
  number.textContent=String(index+1).padStart(2,"0")+" / 10";
  counter.textContent=(index+1)+" of 10";
  prev.disabled=index===0;
  next.hidden=index===notes.length-1;
  finish.hidden=index!==notes.length-1;
}

function turn(step){
  if(locked)return;

  const target=index+step;
  if(target<0||target>=notes.length)return;

  locked=true;
  paper.classList.remove("turn-next","turn-prev");
  paper.classList.add(step>0?"turn-next":"turn-prev");

  setTimeout(()=>{
    index=target;
    render();

    setTimeout(()=>{
      paper.classList.remove("turn-next","turn-prev");
      locked=false;
    },260);
  },240);
}

prev.addEventListener("click",()=>turn(-1));
next.addEventListener("click",()=>turn(1));

paper.addEventListener("touchstart",e=>{
  startX=e.changedTouches[0].clientX;
},{passive:true});

paper.addEventListener("touchend",e=>{
  const dx=e.changedTouches[0].clientX-startX;
  if(Math.abs(dx)>45)turn(dx<0?1:-1);
},{passive:true});

document.addEventListener("keydown",e=>{
  if(e.key==="ArrowRight")turn(1);
  if(e.key==="ArrowLeft")turn(-1);
});

render();
