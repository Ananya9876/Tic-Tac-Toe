let boxes=document.querySelectorAll(".box");
let resetbtn=document.querySelector("#reset");
let newbtn=document.querySelector("#newgame");
let newcontainar=document.querySelector(".msg-containar");
let msg=document.querySelector("#msg");

//playerX playerO tic tac toe game

let turnO=true;


//win patterns

const winPatterns=[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];



//resetting the game

const resetgame=()=>{
    turnO=true;
    enablebtm();
    newcontainar.classList.add("hide");

};




boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        console.log("Button is clicked");
        if(turnO){
            box.style.color="black";
            box.innerText="O"; //player1
            turnO=false;
        } else {
            box.style.color="red";
            box.innerText="X"; //player2
            turnO=true;
        }
        box.disabled=true;

        checkWinner();
    });
});





const disableBoxes=()=> {
    for(let box of boxes){
        box.disabled=true;
    }
};

const enablebtm=()=> {
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
    }
};




//to show who is winner

const showWinner=(winner)=>{
    msg.innerText=`Congratulations!,Winner is ${winner}`;
    newcontainar.classList.remove("hide");
    disableBoxes();
};


//To check winner

const checkWinner=()=>{
    for(let pattern of winPatterns){
            let pos1val=boxes[pattern[0]].innerText;
            let pos2val=boxes[pattern[1]].innerText;
            let pos3val=boxes[pattern[2]].innerText;


            if(pos1val!="" && pos2val!="" && pos3val!=""){
                if(pos1val===pos2val && pos2val===pos3val){
                    showWinner(pos1val);
                }
            }
    }
};


newbtn.addEventListener("click",resetgame);
resetbtn.addEventListener("click",resetgame);





