let buttonColours = ["red","blue","green","yellow"];
let gamePattern = [];
let userClickedPattern = [];
let level = 0;
let started = false;

$(document).on("keypress touchstart",function(){
    if(started === false){

        started = true;
        nextSequence();  
    }
});


function playSound(name){
    let sound = new Audio('sounds/'+name+".mp3");
    sound.play();
}


function nextSequence(){
    userClickedPattern = [];
    level++;
    $("h1").text("Level "+ level);
    let randomNumber = Math.floor(Math.random()*4);
    let randomChosenColour = buttonColours[randomNumber];
    gamePattern.push(randomChosenColour);
    animation(randomChosenColour);
   
    playSound(randomChosenColour);

}


function animation(color){
     $("#"+color).addClass("pressed");
    setTimeout(function(){
        $("#"+color).removeClass("pressed");
    },100);
}



$(".btn").click(function (){
    let userChosenColour = $(this).attr("id");
    userClickedPattern.push(userChosenColour);
    
    playSound(userChosenColour);
    animation(userChosenColour);    
    checkAnswer(userClickedPattern.length-1);
})


function checkAnswer (currentLevel){
    if(gamePattern[currentLevel] === userClickedPattern[currentLevel]){
        if(userClickedPattern.length === gamePattern.length){
         setTimeout(function (){
            nextSequence();
         },1000);   
        }
    }
    else{
        playSound("wrong");
        $("body").addClass("game-over");

        $("h1").text("Game Over, Press Any Key to Restart");

        setTimeout(function(){
            $("body").removeClass("game-over");
        },200);
        startover();
    }
}

function startover(){
    level = 0;
    gamePattern = [];
    started = false;
}
