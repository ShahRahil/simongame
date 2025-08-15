gamePattern = [];
userClickedPattern = [];
buttonColours = ["red", "blue", "green", "yellow"];
var started = false;
var level = 0;

//function for restarting game
function startOver(){
    level = 0;
    started = false;
    gamePattern = [];
}

$(document).keypress(function() {
  if (!started) {

    //3. The h1 title starts out saying "Press A Key to Start", when the game has started, change this to say "Level 0".
    $("#level-title").text("Level " + level);
    nextSequence();
    started = true;
  }
});




//function that generates the next sequence automatically
function nextSequence(){
    userClickedPattern = [];
    randomNumber = Math.floor(Math.random()*4);
    randomChosenColour = buttonColours[randomNumber];
    gamePattern.push(randomChosenColour);
    var chosenElement = "#"+randomChosenColour;
    // var chosenSoundElement = "sounds/" + randomChosenColour + ".mp3";
    $(chosenElement).fadeOut(100).fadeIn(100);
    console.log(gamePattern);
    playSound("sounds/" + randomChosenColour + ".mp3");
    level += 1;
    $("h1").text("Level "+level);
}

//user's click handler
$(".btn").click(function() {

  var userChosenColour = $(this).attr("id");
  userClickedPattern.push(userChosenColour);

  playSound("sounds/"+userChosenColour+".mp3");
  animatePress("#" + userChosenColour);
  checkAnswer(userClickedPattern.length);
});


//function that plays sound
function playSound(name){
    var audio = new Audio(name);
    audio.play();
    
}

//function that animates for button press
function animatePress(currentColour){
    $(currentColour).addClass("pressed");
    setTimeout(function(){
        $(currentColour).removeClass("pressed");
    },100);
}

function checkAnswer(currentLevel){
    if(userClickedPattern[currentLevel-1] === gamePattern[currentLevel-1]){
        if (userClickedPattern.length == gamePattern.length){
            setTimeout(nextSequence, 1000);
        }
    }else{
        playSound("sounds/wrong.mp3");
        $("body").addClass("game-over");
        setTimeout(function(){
            $("body").removeClass("game-over");
        },200);
        $("h1").text("Game Over, Press Any Key to Restart");
        startOver();
    }
}



