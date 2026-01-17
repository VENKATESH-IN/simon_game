let divs=["div1","div2","div3","div4"];
level =0;
start =false;
let gameseq =[];
let userseq =[];
let h2=document.querySelector("h2");
document.addEventListener("keypress",function(){
    if(start == false){
     levelUP();
    }
    start=true;
})

function blinkbutton(btn){
    btn.classList.add("blink");
    setTimeout(function(){
       btn.classList.remove("blink"); 
    },300)
}
function levelUP(){
    userseq=[];
    level++;
    h2.innerText =`level ${level}`;
    let random =Math.floor(Math.random()*4);
    let divselect =divs[random];
    let divpost =document.querySelector(`.${divselect}`);
    blinkbutton(divpost);
    gameseq.push(divselect)
    console.log("game",gameseq)
}
function checkseq(idx){
      if(userseq[idx]==gameseq[idx]){
        if(userseq.length == gameseq.length){
            setTimeout(levelUP,1000);
        }
      }else{
         h2.innerHTML =`game over! <strong>your score was ${level-1}</strong> <br>press any key to start.`;
         document.body.style.backgroundColor="red";
         setTimeout(function(){
            document.body.style.backgroundColor="white";
         },150)
         reset();
      }
}
function buttonpress(){
    btn=this;
    blinkbutton(btn);
    userdiv =this.getAttribute("id")
    userseq.push(userdiv);
    console.log("user",userseq);
    checkseq(userseq.length-1);
}
let allbtn =document.querySelectorAll(".box")
for(btn of allbtn){
    btn.addEventListener("click",buttonpress)
}
function reset(){
    level =0;
    start =false;
    let gameseq =[];
    let userseq =[];
}