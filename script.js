
var user_1 = document.getElementById("user_1")
var u_score1 = document.getElementById("user_1_score")
var user_2 = document.getElementById("user_2")
var u_score2 = document.getElementById("user_2_score")
var user_3 = document.getElementById("user_3")
var u_score3 = document.getElementById("user_3_score")
var user_4 = document.getElementById("user_4")
var u_score4 = document.getElementById("user_4_score")

var body = document.querySelector("body")

let playerPosition_1 = 1;
let playerPosition_2 = 1;
let playerPosition_3 = 1;
let playerPosition_4 = 1;

function die(whoRoll) {
    let dice = Math.floor(Math.random() * 5) + 1;

    console.log(dice, whoRoll);

    if (playerPosition_1 === 100) {
        alert("you won🤩🎉🎊👑🎖️🤩")
    }





    if (playerPosition_1 > 100) {
        playerPosition_1 = 100;
    }
    if (playerPosition_2 > 100) {
        playerPosition_2 = 100;
    }
    if (playerPosition_3 > 100) {
        playerPosition_3 = 100;
    }
    if (playerPosition_4 > 100) {
        playerPosition_4 = 100;

    }

    if (whoRoll == 1) {
        playerPosition_1 += dice;
        movePlayer(playerPosition_1, 1);
        u_score1.textContent = playerPosition_1;
    }
    else if (whoRoll == 2) {
        playerPosition_2 += dice;
        movePlayer(playerPosition_2, 2);
        u_score2.textContent = playerPosition_2;
    }
    else if (whoRoll == 3) {
        playerPosition_3 += dice;
        movePlayer(playerPosition_3, 3);
        u_score3.textContent = playerPosition_3;
    }
    else if (whoRoll == 4) {
        playerPosition_4 += dice;
        movePlayer(playerPosition_4, 4);
        u_score4.textContent = playerPosition_4;
    }



}


function movePlayer(position, whoMove) {

    console.log(position);
    let box = document.getElementById("box" + position);

    console.log(box);

    let boxloc = box.getBoundingClientRect();
    let boardloc = document.querySelector(".boxes").getBoundingClientRect();

    console.log(boxloc);
    console.log(boardloc);

    if (whoMove == 1) {
        body.style.backgroundColor = "#2b93fb75";

        user_1.style.backgroundColor = "dodgerblue";
        user_1.style.display = "block";
        user_1.style.transition = "all 1s ease-in-out";
        user_1.style.position = "absolute";
        user_1.style.left = (boxloc.left - boardloc.left + 20) + "px";
        user_1.style.top = (boxloc.top - boardloc.top + 20) + "px";
    }
    else if (whoMove == 2) {
        body.style.backgroundColor = "#fb2b2b75";

        user_2.style.backgroundColor = "red";
        user_2.style.display = "block";
        user_2.style.transition = "all 0.5s ease-in-out";
        user_2.style.position = "absolute";
        user_2.style.left = (boxloc.left - boardloc.left + 20) + "px";
        user_2.style.top = (boxloc.top - boardloc.top + 20) + "px";
    }
    else if (whoMove == 3) {
        body.style.backgroundColor = "#10f54275";

        user_3.style.backgroundColor = "lightgreen";
        user_3.style.display = "block";
        user_3.style.transition = "all 0.5s ease-in-out";
        user_3.style.position = "absolute";
        user_3.style.left = (boxloc.left - boardloc.left + 20) + "px";
        user_3.style.top = (boxloc.top - boardloc.top + 20) + "px";
    }
    else if (whoMove == 4) {
        body.style.backgroundColor = "#ffff0060";

        user_4.style.backgroundColor = "yellow";
        user_4.style.display = "block";
        user_4.style.transition = "all 0.5s ease-in-out";
        user_4.style.position = "absolute";
        user_4.style.left = (boxloc.left - boardloc.left + 20) + "px";
        user_4.style.top = (boxloc.top - boardloc.top + 20) + "px";
    }


    console.log(playerPosition_1);
    console.log(playerPosition_2);
    console.log(playerPosition_3);
    console.log(playerPosition_4);
    // for ladders
    // if (playerPosition_1 || playerPosition_2 || playerPosition_3 || playerPosition_4 == 8){
    //     playerPosition_1 = 69;
    //     movePlayer(playerPosition_1, 1);
    //     u_score1.textContent = playerPosition_1;

    // }

    if(playerPosition_1 == 8){
        playerPosition_1 = 69;
        movePlayer(playerPosition_1, 1);
        u_score1.textContent = playerPosition_1;
    }
    if(playerPosition_2 == 8){
        playerPosition_2 = 69;
        movePlayer(playerPosition_2, 2);
        u_score2.textContent = playerPosition_2;
    }
    if(playerPosition_3 == 8){
        playerPosition_3 = 69;
        movePlayer(playerPosition_3, 3);
        u_score3.textContent = playerPosition_3;
    }
    if(playerPosition_4 == 8){
        playerPosition_4 = 69;
        movePlayer(playerPosition_4, 4);
        u_score4.textContent = playerPosition_4;
    }

    if(playerPosition_1 == 28){
        playerPosition_1 = 77;
        movePlayer(playerPosition_1, 1);
        u_score1.textContent = playerPosition_1;
    }
    if(playerPosition_2 == 28){
        playerPosition_2 = 77;
        movePlayer(playerPosition_2, 2);
        u_score2.textContent = playerPosition_2;
    }
    if(playerPosition_3 == 28){
        playerPosition_3 = 77;
        movePlayer(playerPosition_3, 3);
        u_score3.textContent = playerPosition_3;
    }
    if(playerPosition_4 == 28){
        playerPosition_4 = 77;
        movePlayer(playerPosition_4, 4);
        u_score4.textContent = playerPosition_4;
    }


    if(playerPosition_1 == 15){
        playerPosition_1 = 4;
        movePlayer(playerPosition_1, 1);
        u_score1.textContent = playerPosition_1;
    }
    if(playerPosition_2 == 15){
        playerPosition_2 = 4;
        movePlayer(playerPosition_2, 2);
        u_score2.textContent = playerPosition_2;
    }
    if(playerPosition_3 == 15){
        playerPosition_3 = 4;
        movePlayer(playerPosition_3, 3);
        u_score3.textContent = playerPosition_3;
    }
    if(playerPosition_4 == 15){
        playerPosition_4 = 4;
        movePlayer(playerPosition_4, 4);
        u_score4.textContent = playerPosition_4;
    }


}

