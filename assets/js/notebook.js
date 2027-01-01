const notes = [
  [
    "বিশেষ একজনের জন্য",
    "এই বইটি পৃথিবীর সবার জন্য নয়, শুধু একজন বিশেষ মানুষের জন্য—যার উপস্থিতি অনেক সাধারণ মুহূর্তকেও সুন্দর করে তোলে।",
    ""
  ],
  [
    "এই শোনো",
    "এই শোনো, জীবনে যত দূরেই যাও না কেন, নিজের হাসি, সরলতা আর সুন্দর মনটা কখনো হারিয়ে ফেলো না।",
    ""
  ],
  [
    "তোমার মনের সৌন্দর্য",
    "জানো, মানুষের আসল সৌন্দর্য তার চেহারায় নয়, তার মনের মধ্যে লুকিয়ে থাকে। আর তোমার সুন্দর মনটাই তোমাকে সবার থেকে আলাদা করে।",
    ""
  ],
  [
    "নিজের যত্ন নিও",
    "সবাইকে ভালো রাখতে গিয়ে নিজের যত্ন নিতে ভুলে যেয়ো না। তোমার ভালো থাকাটাও ভীষণ গুরুত্বপূর্ণ।",
    ""
  ],
  [
    "তোমার ছোট ছোট আনন্দ",
    "তোমার জীবনে ছোট ছোট আনন্দগুলো কখনো হারিয়ে না যাক। প্রতিদিন এমন কিছু ঘটুক, যা তোমার মুখে একটুখানি হাসি এনে দেয়।",
    ""
  ],
  [
    "কিছু মানুষ ভীষণ আপন",
    "সব সম্পর্কের নাম দিতে হয় না। কিছু মানুষ থাকে, যাদের জন্য মনের ভেতর এমনিতেই আলাদা একটা জায়গা তৈরি হয়ে যায়।",
    ""
  ],
  [
    "তোমার মায়া",
    "জানো, তোমার মধ্যে এমন কিছু সুন্দর ব্যাপার আছে, যা হয়তো তুমি নিজেও খেয়াল করো না। তোমার ছোট ছোট অভ্যাস, কথা বলার ধরন আর মায়াভরা উপস্থিতি",
    ""
  ],
  [
    "তোমার চোখ",
    "তোমার চোখ দুটো ভীষণ মায়াবী, জানো? এই চোখের দিকে তাকালে শুধু সৌন্দর্য নয়, এক অদ্ভুত মমতা অনুভব হয়। ইচ্ছে করে, তোমার চোখের এই মায়াভরা হাসিটা যেন কখনো হারিয়ে না যায়। ❤️",
    ""
  ],
  [
    "তোমার হাসি",
    "তুমি জানো, তোমার হাসিটা আমার ভীষণ প্রিয়! তোমাকে হাসতে দেখলে মনে হয়, তোমার সব আনন্দ যেন এভাবেই অটুট থাকে। তুমি সবসময় এমন হাসিখুশি থেকো, কারণ তোমার হাসির চেয়ে সুন্দর উপহার আমার কাছে আর কিছুই হতে পারে না। ❤️",
    ""
  ],
  [
    "কিছু অনুভূতি শুধু তোমার জন্য",
    "এই ছোট্ট বইয়ের প্রতিটি পাতায় তোমাকে নিয়ে কিছু না বলা অনুভূতি সাজিয়ে রেখেছি। তোমার সুন্দর মন, সরলতা, ছোট ছোট অভ্যাস, মায়াভরা চোখ আর মিষ্টি হাসি—সবকিছুই আমার কাছে ভীষণ বিশেষ। হয়তো কখনো মুখে বলা হয়নি, কিন্তু তোমার ভালো থাকা, স্বপ্নগুলো পূরণ হওয়া আর মুখের হাসিটুকু অটুট থাকুক—এটাই মন থেকে চাই। তুমি কখনো নিজের সৌন্দর্য আর মূল্য ভুলে যেয়ো না। তুমি যেমন, ঠিক তেমনভাবেই অনেক সুন্দর।\n\nএই বইয়ের শেষ পাতায় এসে শুধু এটুকুই বলতে চাই—সবসময় ভালো থেকো, নিজের যত্ন নিয়ো, আর তোমার চারপাশটা তোমার মতোই সুন্দর করে রেখো। ❤️",
    ""
  ]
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
const sealedEnding=document.getElementById("sealedEnding");
const sealedScene=document.getElementById("sealedScene");
const letterReveal=document.getElementById("letterReveal");
const letterText=document.getElementById("letterText");
const openLetter=document.getElementById("openLetter");

let index=0,locked=false,startX=0;

function render(){
  const n=notes[index];
  title.textContent=n[0];
  paper.classList.toggle("final-page",index===notes.length-1);
  sealedEnding.hidden=index!==notes.length-1;
  sealedScene.hidden=false;
  letterReveal.hidden=true;
  letterText.textContent=notes[notes.length-1][1];
  bn.textContent=n[1];
  en.textContent=""; en.hidden=true;
  number.textContent=String(index+1).padStart(2,"0")+" / 10";
  counter.textContent="পৃষ্ঠা "+(index+1)+" / ১০";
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

openLetter.addEventListener("click",()=>{
  sealedScene.hidden=true;
  letterReveal.hidden=false;
});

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
