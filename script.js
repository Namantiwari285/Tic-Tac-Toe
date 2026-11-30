let currentplayer="0";
let gameover = false;
function playerclick(idx){

    let cell=document.getElementsByClassName("cells");
    
    if(gameover==true){
        return;
    }
    if(cell[idx].innerHTML==""){
    
        cell[idx].innerHTML=currentplayer;
    
        cell[idx].style.fontSize="50px";
   
        if(currentplayer=='0'){
   
            currentplayer='X';
    
            document.getElementById("turns").innerHTML="X's Turn"
    
        }

    else{
    
        currentplayer='0';
         
        document.getElementById("turns").innerHTML="O's Turn"    
     
        }
     
    } 

    else {

        return;

    }
    checkwinner();

}

function gamereset(){
   window.location.reload();
}
function checkwinner(){
     let cell = document.getElementsByClassName("cells");
 if( cell[0].innerHTML == cell[1].innerHTML && cell[0].innerHTML == cell[2].innerHTML && cell[0].innerHTML != ""){
         document.getElementById("turns").innerHTML = cell[0].innerHTML + " Wins!"; 
         gameover=true;  
         confetti();    
    }
else if ( cell[3].innerHTML == cell[4].innerHTML && cell[3].innerHTML == cell[5].innerHTML && cell[3].innerHTML!=""){
        document.getElementById("turns").innerHTML = cell[3].innerHTML + " Wins!";
        gameover=true;
        confetti();  
    }
else if(cell[6].innerHTML == cell[7].innerHTML && cell[6].innerHTML == cell[8].innerHTML && cell[6].innerHTML!=""){
        document.getElementById("turns").innerHTML = cell[6].innerHTML + " Wins!";
        gameover=true;
        confetti();  
}
else if(cell[0].innerHTML == cell[3].innerHTML && cell[0].innerHTML == cell[6].innerHTML && cell[0].innerHTML!=""){
        document.getElementById("turns").innerHTML = cell[0].innerHTML + " Wins!";
        gameover=true;
        confetti();  
}
else if(cell[1].innerHTML == cell[4].innerHTML && cell[1].innerHTML == cell[7].innerHTML && cell[1].innerHTML!=""){
         document.getElementById("turns").innerHTML = cell[1].innerHTML + " Wins!";
         gameover=true;
         confetti();  
}
else if(cell[2].innerHTML == cell[5].innerHTML && cell[2].innerHTML == cell[8].innerHTML && cell[2].innerHTML!=""){
       document.getElementById("turns").innerHTML = cell[2].innerHTML + " Wins!";
       gameover=true;
       confetti();  
}
else if(cell[0].innerHTML == cell[4].innerHTML && cell[0].innerHTML == cell[8].innerHTML && cell[0].innerHTML!=""){
       document.getElementById("turns").innerHTML = cell[0].innerHTML + " Wins!";
       gameover=true;
       confetti();  
}
else if(cell[2].innerHTML == cell[4].innerHTML && cell[2].innerHTML == cell[6].innerHTML && cell[2].innerHTML!=""){
               document.getElementById("turns").innerHTML = cell[2].innerHTML + " Wins!";
               gameover=true;
               confetti();  
}
else{
      draw(); 
}
}

function draw(){
    let cell = document.getElementsByClassName("cells");
    if(cell[0].innerHTML!=""&&cell[1].innerHTML!=""&&cell[2].innerHTML!=""&&cell[3].innerHTML!=""&&cell[4].innerHTML!=""&&cell[5].innerHTML!=""&&cell[6].innerHTML!=""&&cell[7].innerHTML!=""&&cell[8].innerHTML!=""){
         document.getElementById("turns").innerHTML = " Game Draw";
    }
}

  