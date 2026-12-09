const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const startBtn = document.getElementById("startBtn");

//Background Load Load
const startImage = new Image();
startImage.src = "imagefolder/Backgroundimage.png";

const gameroomImage = new Image();
gameroomImage.src = "imagefolder/Gameroombackground.png";

const actualgameBgImage = new Image();
actualgameBgImage.src = "imagefolder/actualgamebackground.png";

const dealergameBgImage = new Image();
dealergameBgImage.src = "imagefolder/dealergamebackground.png";

const povgameBgImage = new Image();
povgameBgImage.src = "imagefolder/povgamebackground.png";

const YoubeenShotImage = new Image();
YoubeenShotImage.src = "imagefolder/YoubeenShotScreen.png";

const tensiongamebackgroundImage = new Image();
tensiongamebackgroundImage.src = "imagefolder/tensiongamebackground.png";

const GameOverImage = new Image();
GameOverImage.src = "imagefolder/GameOverScreen.png";

const povpausedbacckground = new Image();
povpausedbacckground.src = "imagefolder/povpausedbackground.png";

const WinScreen = new Image();
WinScreen.src = "imagefolder/WinScreen.png";

//Object Load

const cursorImage = new Image();
cursorImage.src = "imagefolder/Cursor.png";

const startplayerImage = new Image();
startplayerImage.src = "imagefolder/startplayer.png";

const interactiveTableImage = new Image();
interactiveTableImage.src = "imagefolder/interactabletable.png";

const dealerFace = new Image();
dealerFace.src = "imagefolder/DealerFace.png";

//Label Load

const LiveBlankLabel = new Image();
LiveBlankLabel.src = "labelfolder/3LiveBlankLabel.png";

const AimFireLabel = new Image();
AimFireLabel.src = "labelfolder/AimFireLabel.png";

const DealerButton = new Image();
DealerButton.src = "labelfolder/DealerButton.png";

const DL1 = new Image();
DL1.src = "labelfolder/DL1.png";

const DL2 = new Image();
DL2.src = "labelfolder/DL2.png";

const DL3 = new Image();
DL3.src = "labelfolder/DL3.png";

const PL1 = new Image();
PL1.src = "labelfolder/PL1.png";

const PL2 = new Image();
PL2.src = "labelfolder/PL2.png";

const PL3 = new Image();
PL3.src = "labelfolder/PL3.png";

const PresstoSelectLabel = new Image();
PresstoSelectLabel.src = "labelfolder/PresstoSelectLabel.png";

const UsetoSelect = new Image();
UsetoSelect.src = "labelfolder/UsetoSelect.png";

const YouButton = new Image();
YouButton.src = "labelfolder/YouButton.png";

const DealerThinkingLabel = new Image();
DealerThinkingLabel.src = "labelfolder/DealerThinkingLabel.png";

const DealerShotHimselfLabel = new Image();
DealerShotHimselfLabel.src = "labelfolder/DealerShotHimself.png";

const DealertriedShootingLabel = new Image();
DealertriedShootingLabel.src = "labelfolder/Dealeralmostshotyou.png";

const YouKilledDealerLabel = new Image();
YouKilledDealerLabel.src = "labelfolder/YoushotDealerLabel.png";

const YouMissedDealerLabel = new Image();
YouMissedDealerLabel.src = "labelfolder/YouMissedLabel.png";

const ItWasBlankLabel = new Image();
ItWasBlankLabel.src = "labelfolder/ItwasBlankLabel.png";

const StartButton = new Image();
StartButton.src = "labelfolder/Startbutton.png";

const NoButton = new Image();
NoButton.src = "labelfolder/NoButton.png";

const YesButton = new Image();
YesButton.src = "labelfolder/YesButton.png";

//Audio Load

const themeMusic = new Audio("Theme.mp3");
themeMusic.loop = true;
themeMusic.volume = 1.0; //1.0

const OneLifeMusic = new Audio("1Life.mp3");
OneLifeMusic.loop = true;
OneLifeMusic.volume = 0.0;

const TwoLifeMusic = new Audio("2Life.mp3");
TwoLifeMusic.loop = true;
TwoLifeMusic.volume = 0.0;

const ThreeLifeMusic = new Audio("3Life.mp3");
ThreeLifeMusic.loop = true;
ThreeLifeMusic.volume = 0.0;

const Livesfx = new Audio("livesfx.mp3");
Livesfx.volume = 1.0;

const Blankfx = new Audio("blanksfx.mp3");
Blankfx.volume = 1.0;

const Splatsfx = new Audio("splat.mp3");
Splatsfx.volume =1.0;


//Game State Trackers
let currentBg = startImage;
let currentActorImage = startplayerImage;
let isHoveringYou = false;
let isHoveringDealer = false;
let isHoveringYes = false;
let isHoveringNo = false;
let isHoveringStart = false;
let isTouchingDealer = false;

let yourSelection = null;
let dealerSelection = null;
let yourLives = 3;
let dealerLives = 3;
let live = false;
let dealerTurnStarted = false;
let killedDealer = false;
let missedDealer = false;
let intenseSoundPlay =false;

//Player/Cursor Object
let cursor = { 
    x: 375,
    y: 175,
    width: null,
    height: null,
    speed: 5
};

//Interactive Table Object
let interactiveTable = {
    x: 500,
    y: 269,
    width: 135,
    height: 20
};

let dealerx = 350;
let dealerSpeed = 2;

let keys = {};

window.addEventListener("keydown", (e) => {
    keys[e.key.toLowerCase()] = true;
    
    // Stops Arrow keys from scrolling the webpage up and down
    if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key)) {
        e.preventDefault();
    }
});

window.addEventListener("keyup", (e) => {
    keys[e.key.toLowerCase()] = false;
});

// Update position and check interactions
function update() {
    if (yourLives===3 && intenseSoundPlay){
        ThreeLifeMusic.volume = 0.7;
        TwoLifeMusic.volume = 0.0;
        OneLifeMusic.volume = 0.0;
    }
    else if (yourLives===2 && intenseSoundPlay){
        ThreeLifeMusic.volume = 0.0;
        TwoLifeMusic.volume = 0.7;
        OneLifeMusic.volume = 0.0;
    }
    else if (yourLives===1 && intenseSoundPlay){
        ThreeLifeMusic.volume = 0.0;
        TwoLifeMusic.volume = 0.0;
        OneLifeMusic.volume = 0.7;
    }
    else{
        ThreeLifeMusic.volume = 0.0;
        TwoLifeMusic.volume = 0.0;
        OneLifeMusic.volume = 0.0;
    }

    if(currentActorImage===startplayerImage){
        cursor.width=98;
        cursor.height=156;
    }
    else if(currentActorImage===cursorImage){
        cursor.width=20;
        cursor.height=20;
    }

    // Move up with W or up arrow)
    if ((keys["w"] || keys["arrowup"]) && cursor.y > 0) {
        cursor.y -= cursor.speed;
    }
    //Move Down (S or down arrow)
    if ((keys["s"] || keys["arrowdown"]) && cursor.y < canvas.height - cursor.height) {
        cursor.y += cursor.speed;
    }
    //Move left (A or left arrow)
    if ((keys["a"] || keys["arrowleft"]) && cursor.x > 0) {
        cursor.x -= cursor.speed;
    }
    //Move righty with D or right arrow)
    if ((keys["d"] || keys["arrowright"]) && cursor.x < canvas.width - cursor.width) {
        cursor.x += cursor.speed;
    }

    if (currentBg === startImage && cursor.x >= canvas.width - cursor.width) {
        currentBg = gameroomImage;
        cursor.x = 10;
    } else if (currentBg === gameroomImage && cursor.x <= 0) {
        currentBg = startImage;
        cursor.x = 770;
    }

//-------------Game room Code----\/ \/ \/------------------------------------------------------

    //Table Collision: Game Room to Actual Game
    if (currentBg === gameroomImage) {
        const isTouchingTable = 
            cursor.x < interactiveTable.x + interactiveTable.width && cursor.x + cursor.width > interactiveTable.x && cursor.y < interactiveTable.y + interactiveTable.height && cursor.y + cursor.height > interactiveTable.y;

        if (isTouchingTable) {
            currentBg = actualgameBgImage;
            currentActorImage = cursorImage; //"switch le playerimage to the cursor for game" line
            themeMusic.volume = 0.05; //0.2
            intenseSoundPlay = true;
            cursor.x = 375;
            cursor.y = 175;
        }
    }

//--------------------Game room code ^^^^-------------------------------------------------------------

//--------------------Actual Game Code \/ \/ \/------------------------------------------------------

    if (currentBg === actualgameBgImage) {
        isHoveringYou = 
            cursor.x < 120 + 186 && cursor.x + cursor.width > 120 && cursor.y < 170 + 46 && cursor.y + cursor.height > 170;
    } else {
        isHoveringYou = false;
    }

    if (currentBg === actualgameBgImage) {
        isHoveringDealer = 
            cursor.x < 510 + 186 && cursor.x + cursor.width > 510 && cursor.y < 170 + 46 && cursor.y + cursor.height > 170;
    } else {
        isHoveringDealer = false;
    }

    if (currentBg === tensiongamebackgroundImage) {
        if (live) {
            yourLives -= 1;
            Livesfx.play();
            Splatsfx.play();
            currentBg = YoubeenShotImage;

            if (yourLives <= 0) {
                currentBg = GameOverImage;
            }
            else{
                Blankfx.play();
            //2.5 sec timer till switch to dealer turn
            setTimeout(() => {
                live = false;
                currentBg = dealergameBgImage;
        }, 2500);}
        } else {
            //Blank
            setTimeout(() => {
                currentBg = actualgameBgImage;
            }, 2500);
        }
    }
    
    if (currentBg === dealergameBgImage && !dealerTurnStarted) {
        dealerTurnStarted = true;
        setTimeout(() => {
            dealerSelection = Math.random() < 0.5;
        }, 2500); 
        live = Math.random() < 0.5;

        //Wait 2.5 seconds of tension before the dealer pulls le trigger
        setTimeout(() => {
            if (dealerSelection && live) {
                //Dealer shoots himself with LIVE
                Livesfx.play();
                Splatsfx.play();
                dealerSpeed += 2;
                setTimeout(() => {
                    dealerLives -= 1;
                    live = false;
                    dealerTurnStarted = false;
                    if (dealerLives===0){
                        currentBg = WinScreen;
                    }
                    else{
                    currentBg = actualgameBgImage; //Your turn
                    }
                }, 2500);    
            } 
            else if (dealerSelection && !live) { 
                Blankfx.play();
                //Dealer shoots himself with BLANK
                setTimeout(() => {
                    live = false;
                    dealerTurnStarted = false;
                    currentBg = dealergameBgImage; //turn for the dealer
                }, 2500);
            } 
            else if (!dealerSelection && live) {
                //Dealer shoots YOU with LIVE
                yourLives -= 1;
                currentBg = YoubeenShotImage;

                if (yourLives <= 0) {
                    Livesfx.play();
                    Splatsfx.play();
                    currentBg = GameOverImage;
                } else {
                    Livesfx.play();
                    Splatsfx.play();
                    // Show death screen  for 2.5s, then return to your turn
                    setTimeout(() => {
                        live = false;
                        dealerTurnStarted = false;
                        currentBg = actualgameBgImage;
                    }, 2500);
                }
            } 
            else if (!dealerSelection && !live) {
                Blankfx.play();
                //Dealer shoots YOU with BLANK
                setTimeout(() => {
                    live = false;
                    dealerTurnStarted = false;
                    currentBg = actualgameBgImage;
                }, 2500);
            }
        }, 2500);
    }               
//-----------------Actual Game Code ^^^^^^-------------------------------------------------

//PovGame Code \/ \/ \/--------------------------------------------------------------------------------------

    if (currentBg === povgameBgImage) {
        live = Math.random() < 0.5;
        if (dealerx <= 0 || dealerx >= canvas.width - 97) {
            dealerSpeed *= -1;
        }
        dealerx += dealerSpeed;

        //If hit dealer and live
        if (keys[" "] && cursor.x < dealerx + 97 && cursor.x + cursor.width > dealerx && cursor.y < 15 + 93 && cursor.y + cursor.height > 15 && live) {
            isTouchingDealer = true;
            keys[" "] = false;
            killedDealer = true;
            Livesfx.play();
            Splatsfx.play();
            dealerLives--;
            dealerSpeed += 2;
            currentBg = povpausedbacckground;
            //timer + reset block copy paste
            setTimeout(() => {
                killedDealer = false;
                isTouchingDealer = false;
                live = false;
                if (dealerLives===0){
                    currentBg = WinScreen;
                }
                else{
                currentBg = dealergameBgImage;
                }
            }, 2500);
        }
        //If hit dealer and blank
        else if (keys[" "] && cursor.x < dealerx + 97 && cursor.x + cursor.width > dealerx && cursor.y < 15 + 93 && cursor.y + cursor.height > 15 && !live) {
            keys[" "] = false;
            Blankfx.play();
            killedDealer = false;
            currentBg = povpausedbacckground;

            setTimeout(() => {
                killedDealer = false;
                isTouchingDealer = false;
                live = false;
                currentBg = dealergameBgImage;
            }, 2500);
        }
        //If not hit dealer at all
        else if (keys[" "] && !isTouchingDealer) {
            keys[" "] = false;
            Livesfx.play();
            Splatsfx.play();
            killedDealer = false;
            missedDealer = true;
            currentBg = povpausedbacckground;

            setTimeout(() => {
                killedDealer = false;
                isTouchingDealer = false;
                live = false;
                currentBg = dealergameBgImage;
            }, 2500);
        }
    }

//PovGame Code ^^^^^^-----------------------------------------------------------------------------------------

//---------------BUTTON CODE FOR EVERY BUTTON BUT 2 FOR SOME REASON------------------------------------------------------

    if (currentBg === GameOverImage) {
        isHoveringStart = 
            cursor.x < 290 + 190 && cursor.x + cursor.width > 290 && cursor.y < 288 + 50 && cursor.y + cursor.height > 288;
    } else {
        isHoveringStart = false;
    }

    if (currentBg === WinScreen) {
        isHoveringYes = 
            cursor.x < 120 + 186 && cursor.x + cursor.width > 120 && cursor.y < 300 + 46 && cursor.y + cursor.height > 300;
    } else {
        isHoveringYes = false;
    }

    if (currentBg === WinScreen) {
        isHoveringNo = 
            cursor.x < 510 + 186 && cursor.x + cursor.width > 510 && cursor.y < 300 + 46 && cursor.y + cursor.height > 300;
    } else {
        isHoveringNo = false;
    }
}

//------------------^^^^^^^^^^BUTTON CODE(x1,x2 and y1,y2 coords)---------------------------------------------------------------------------------

//Note to self: Draw everything in layer order (back to front)
function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    //Background
    ctx.drawImage(currentBg, 0, 0, canvas.width, canvas.height);
    
    //Objects that sppear only in game room
    if (currentBg === gameroomImage) {
        ctx.drawImage(interactiveTableImage, interactiveTable.x, interactiveTable.y, interactiveTable.width, interactiveTable.height);
    }

        if (currentBg === actualgameBgImage) {

            if (yourLives===3 && intenseSoundPlay){
            ThreeLifeMusic.volume = 0.7;
            TwoLifeMusic.volume = 0.0;
            OneLifeMusic.volume = 0.0;
            }
            else if (yourLives===2 && intenseSoundPlay){
                ThreeLifeMusic.volume = 0.0;
                TwoLifeMusic.volume = 0.7;
                OneLifeMusic.volume = 0.0;
            }
            else if (yourLives===1 && intenseSoundPlay){
                ThreeLifeMusic.volume = 0.0;
                TwoLifeMusic.volume = 0.0;
                OneLifeMusic.volume = 0.7;
            }
            else{
                ThreeLifeMusic.volume = 0.0;
                TwoLifeMusic.volume = 0.0;
                OneLifeMusic.volume = 0.0;
            }
            ctx.drawImage(LiveBlankLabel, 245, 0, 333, 43);

            //Lives Label updating
            if (yourLives === 3) {
                ctx.drawImage(PL3, 0, 0, 180, 45);
            } else if (yourLives === 2) {
                ctx.drawImage(PL2, 0, 0, 180, 45);
            } else if (yourLives === 1) {
                ctx.drawImage(PL1, 0, 0, 180, 45);
            }

            if (dealerLives === 3) {
                ctx.drawImage(DL3, 620, 0, 180, 45);
            } else if (dealerLives === 2) {
                ctx.drawImage(DL2, 620, 0, 180, 45);
            } else if (dealerLives === 1) {
                ctx.drawImage(DL1, 620, 0, 180, 45);
            }
        //Hover State of dealer button
        if (isHoveringDealer) {
            ctx.drawImage(DealerButton, 508, 168, 190, 50);
        } else {
            ctx.drawImage(DealerButton, 510, 170, 186, 46);
        }

        //Hover State of YOU buton
        if (isHoveringYou) {
            ctx.drawImage(YouButton, 118, 168, 190, 50);
        } else {
            ctx.drawImage(YouButton, 120, 170, 186, 46);
        }

        //Bottom Label immortality
        if (isHoveringDealer || isHoveringYou) {
            ctx.drawImage(PresstoSelectLabel, 250, 352, 343, 46);
        } else {
            ctx.drawImage(UsetoSelect, 250, 352, 343, 46);
        }

        //your buttons to choose
        if (keys["enter"] && (isHoveringDealer)) {
            keys["enter"] = false;
            yourSelection = "dealer";
            currentBg = povgameBgImage;
        } else if (keys["enter"] && (isHoveringYou)) {    
            keys["enter"] = false;
            yourSelection = "you";
            live = Math.random() < 0.5;
            currentBg = tensiongamebackgroundImage;
    }
}
//---------------------------------------------------------------------------------------------------------------
        
    if (currentBg === povgameBgImage) {
        ctx.drawImage(AimFireLabel, 250, 352, 343, 46);
        ctx.drawImage(dealerFace, dealerx, 15, 97, 93);
    }

    if (currentBg === dealergameBgImage) {
        ctx.drawImage(DealerThinkingLabel, 250, 180, 343, 46);
        if (dealerSelection && !live) {
            ctx.drawImage(DealerShotHimselfLabel, 250, 180, 343, 46);
        }
        else if (dealerSelection && live){
            ctx.drawImage(DealerShotHimselfLabel, 250, 180, 343, 46);
        }
        else if (!dealerSelection && !live){
            ctx.drawImage(DealertriedShootingLabel, 250, 180, 343, 46);
        }
    }

    if (currentBg === povpausedbacckground){
        if (killedDealer) {
            ctx.drawImage(YouKilledDealerLabel, 250, 352, 343, 46);
        }
        else if (!killedDealer && !missedDealer) {
            missedDealer = false;
            ctx.drawImage(ItWasBlankLabel, 250, 352, 343, 46);
        }
        else if (!killedDealer && missedDealer) {
            ctx.drawImage(YouMissedDealerLabel, 250, 352, 343, 46);
        }
    }

    if (currentBg === GameOverImage){
        intenseSoundPlay = false;
        if (isHoveringStart) {
            ctx.drawImage(StartButton, 284, 284, 202, 58);
        } else {
            ctx.drawImage(StartButton, 290, 288, 190, 50);  
        }

        if (keys["enter"] || keys[" "] && (isHoveringStart)) {
            keys["enter"] = false;
            keys[" "] = false;
            currentBg = startImage;
            themeMusic.volume = 1.0;
            currentActorImage = startplayerImage;
            isHoveringYou = false;
            isHoveringDealer = false;
            isHoveringYes = false;
            isHoveringNo = false;
            isHoveringStart = false;
            isTouchingDealer = false;

            yourSelection = null;
            dealerSelection = null;
            yourLives = 3;
            dealerLives = 3;
            live = false;
            dealerTurnStarted = false;
            killedDealer = false;
            missedDealer = false;
        }
    }

//Yes and No buttons on win screen controls---------------------------------------------------------------

    if (currentBg === WinScreen){
        themeMusic.volume = 0.0;
        intenseSoundPlay = false;
        ThreeLifeMusic.volume = 0.0;
        TwoLifeMusic.volume = 0.0;
        OneLifeMusic.volume = 0.0
        if (isHoveringYes) {
            ctx.drawImage(YesButton, 118, 298, 190, 50);
        } else {
            ctx.drawImage(YesButton, 120, 300, 186, 46);
        }
        if (isHoveringNo) {
            ctx.drawImage(NoButton, 508, 298, 190, 50);
        } else {
            ctx.drawImage(NoButton, 510, 300, 186, 46);
        }
        
        if (keys["enter"] || keys[" "] && (isHoveringYes)) {
            keys["enter"] = false;
            keys[" "] = false;
            currentBg = actualgameBgImage;
            intenseSoundPlay = true;
            themeMusic.volume = 0.05;
            ThreeLifeMusic.volume = 0.8;
            TwoLifeMusic.volume = 0.0;
            OneLifeMusic.volume = 0.0
            yourSelection = null;
            dealerSelection = null;
            yourLives = 3;
            dealerLives = 3;
            live = false;
            dealerTurnStarted = false;
            killedDealer = false;
            missedDealer = false;
        }
        else if (keys["enter"] || keys[" "] && (isHoveringNo)){
            keys["enter"] = false;
            keys[" "] = false;
            currentBg = startImage;
            themeMusic.volume = 1.0;
            ThreeLifeMusic.volume = 0.0;
            TwoLifeMusic.volume = 0.0;
            OneLifeMusic.volume = 0.0
            yourSelection = null;
            dealerSelection = null;
            yourLives = 3;
            dealerLives = 3;
            live = false;
            dealerTurnStarted = false;
            killedDealer = false;
            missedDealer = false;
        }
        
    }

//Yes and No buttons ^^^^^^^^^^^^^^-------------------------------------------------------------------------

    //Active thing controlled by keys
    if(currentActorImage===startplayerImage){
        ctx.drawImage(startplayerImage, 375, 175, 98, 156);
    }
    if(currentActorImage===cursorImage){
        ctx.drawImage(cursorImage, 375, 175, 80, 20);
    }
}

// Main Game Loop
function gameLoop() {
    update();
    draw();
    requestAnimationFrame(gameLoop);
}

startBtn.onclick = function() {
    startBtn.style.display = "none";
    OneLifeMusic.play();
    TwoLifeMusic.play();
    ThreeLifeMusic.play();
    themeMusic.play();
    gameLoop();
};