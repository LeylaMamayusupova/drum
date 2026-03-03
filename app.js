"use strict";
const drum = document.querySelectorAll(".drum");
let pressed = document.querySelector(".pressed");

drum.forEach((btn) => {
  btn.addEventListener("click", () => {
const key = btn.textContent.trim();
  addStyle(key);
  addsound(key);
  });
});
const addStyle = (info) => {
  const tag = document.querySelector(`.${info}`);
  console.log(tag);
  tag.classList.add("pressed");
  setTimeout(() => {
    tag.classList.remove("pressed");
  }, 300);
};

const addsound = (info) => {
  if (info == "w") {
    const music = new Audio("./sounds/crash.mp3");
    music.play();
  }else if(info==="a"){
    const music = new Audio("./sounds/kick-bass.mp3");
    music.play();
  }else if(info==="s"){
       const music = new Audio("./sounds/snare.mp3");
    music.play();
  }else if(info==="d"){
        const music = new Audio("./sounds/tom-1.mp3");
    music.play();
  }else if(info==="j"){
       const music = new Audio("./sounds/tom-2.mp3");
    music.play();
  }else if(info==="k"){
       const music = new Audio("./sounds/tom-3.mp3");
    music.play();
  }else if(info==="l"){
      const music = new Audio("./sounds/tom-4.mp3");
    music.play();
  }
};

window.addEventListener("keydown",(e)=>{
    console.log(e.key);
    addStyle(e.key)
     addsound(e.key)
    
})