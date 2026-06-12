let indexes=document.querySelectorAll(".index");
let turn=true;
let msg=document.querySelectorAll(".hidden")
let restBtn=document.querySelector(".resetgame")
let newGameBtn=document.querySelector("#newgame")
let count=0;


const showWinner=(mg)=>{
    msg[0].innerText=mg
    msg[0].classList.remove('hidden')
    msg[1].classList.remove('hidden')

    StopGame()
}
StopGame=()=>{
    for(let index of indexes){
        index.disabled=true
    }
}

const enable=()=>{
   for(let index of indexes){
        index.disabled=false
        index.innerText=""
    }
}

const reset=()=>{
    count=0;
    turn=true;
     enable();
     msg[0].classList.add('hidden')
    msg[1].classList.add('hidden')
     
}


const winPattern=[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6],
]
indexes.forEach((index)=>{
    index.addEventListener('click',()=>{
       if(turn){
        index.innerText="O"
        turn=false
       }
       else{
          index.innerText="X"
          turn=true
       }
       index.disabled=true
         
       count++;
       checkWinner()
       
       
    })
})

const checkWinner=()=>{
    
  for(pattern of winPattern){
    
  
  
    console.log(count ,"count");
    
    let pos1 = indexes[pattern[0]].innerText;
    let pos2 = indexes[pattern[1]].innerText;
    let pos3 = indexes[pattern[2]].innerText;

    if (pos1 !== "" && pos2 !== "" && pos3 !== "") {

      if (pos1 === pos2 && pos2 === pos3) {
        console.log("Winner ",pos1);
        
      
      
        let mg=`Congratulation ${pos1} Wins`
        
        showWinner(mg)
      }

    }else if(count==9){
         let mg="Game tie"
        
        showWinner(mg)

    }
    
  }
}


restBtn.addEventListener('click',reset)
newGameBtn.addEventListener('click',reset)
