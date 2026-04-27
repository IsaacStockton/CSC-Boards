 function PlayDiceGame(){
            // The different variables to hold the different dice rolls and the sum of the rolls
            let roll1 = getRandomNumber();
            console.log("roll1 = " + roll1)

            let roll2 = getRandomNumber();
                console.log("roll2 = " + roll2)

            let rollSum = roll1 + roll2;
                console.log("rollSum=" + rollSum)

                // This allows us to test for a win for a duplicated even number
            if (roll1 == roll2 && roll1 % 2 == 0){
                // This is the message that players will get if they have a winning roll
                document.getElementById("divMessage").textContent = "You're a Winner!";
            }
            // This is the message for losing rolls
            else if(rollSum == 3 || rollSum == 5 || rollSum == 9){
                document.getElementById("divMessage").textContent = "You've been Vanquished, Go back!";
            }

            else {
                document.getElementById("divMessage").textContent = "Roll again!";
            }

            // This'll display the dice roll to the player and the outcome
            document.getElementById("divRoll1").textContent = "Dice roll 1:" + roll1;
            document.getElementById("divRoll2").textContent = "Dice roll 2:" + roll2;
            document.getElementById("divSum").textContent = "Sum:" + rollSum;
        }
// The code for the moving Image

        // This function is to generate a random number between what ever 2 numbers
        function getRandomNumber(){
            let number = Math.random() * 20;

            number = Math.ceil(number);

            return number;
        }

                // This variable is to track the current interval id
        let intervalID = 0;

        function StartImageMove(){
            // This variable is a shortcut for the HTML image elemnet
            let memeImage = document.getElementById("memeImage");
            // setInterval allows us to repeatedly run code
            intervalID = setInterval(function(){

                // this gets a random number for the top and left cords
                let topCord = getRandomMovement();
                let leftCord = getRandomMovement();

                memeImage.style.left = leftCord + "px";
                memeImage.style.top = topCord + "px";

            }, 300);  // 1000 miliseconds = 1 second 

            // This'll enable the stop button 
            document.getElementById("btnStop").disabled = false;

            // Disable the start button
            document.getElementById("btnStart").disabled = true;
        }

        // The purpose of this function is to stop the image from moving
        function StopImageMove(){
            clearInterval(intervalID);

             // This'll Disable the stop button 
            document.getElementById("btnStop").disabled = true;

            // Enable the start button
            document.getElementById("btnStart").disabled = false;
        }

        // Function to generate random number for the movement
        function getRandomMovement(){
            return Math.floor(Math.random() * 800);
        }

        // Palindrome checker functions
         function checkPalin(event){
            // This is to prevent the form from submitting
            event.preventDefault();

            // A variable to store the words that the user has typed
            let wordToTest = document.getElementById("txtWord").value;

            console.log("wordToTest=" + wordToTest);
            // Print out the result to the user
            let bPalin = isPalin(wordToTest);

            // A shortcut to the message div
            let divMessage = document.getElementById("divMessage");

            // This will create a message on the valuse of the bPalin
            if(bPalin == true){
                // Message to user
                divMessage.textContent = "The word Seems to be a palindrome!"
            }
            else{
                divMessage.textContent = "Wrong, why would you think this was a palindrome!"
            }
        }

        // A new function to test to see if a string is the same as backwards and forwards.
        function isPalin(strToTest){
            // I want the string to be converted to all lowercase that that is more fair comparison
            strToTest = strToTest.toLowerCase();
            // This will replace any spaces within user entry 
            strToTest = strToTest.replace(/\s/g, "");

            console.log("strToTest=" + strToTest);

            // A new variavle to keep the original string for testing
            let strReverse = strToTest;

            // Convert the reverse in an array
            // The test would become tset and then converted to the array.
            strReverse = strReverse.split("").reverse().join("");

            console.log("strReverse=" + strReverse);

            // This will compare the original string with the reversed string
            // If the they do not match then it will responed as a false word
            if (strReverse == strToTest){
                return true;
            }
            else{
                return false;
            }
        }



        // A new function to add sound to a page
                // The purpose of this function is to all a audio element to the page to be able to lisen to a sound clip
        function addAudio(){
            let divAudio = document.getElementById("divAudio");

            // This HTML element will us JAVAscript
            let audioElement = document.createElement("audio");
            // This will set the attributes of the new html element
            audioElement.setAttribute("id", "myAudio");
            // Add the file name as the source of audio file
            audioElement.setAttribute("src", "DMC5.mp3");

            // adding controls
            audioElement.setAttribute("controls", "controls");

            // This will add the html audio element to the div host
            divAudio.appendChild(audioElement);

            // This will stop the user from clicking the add audio button add the same sound pick over and over
            document.getElementById("btnAddAudio").hidden = true;
            document.getElementById("btnPlayAudio").hidden = false;
            document.getElementById("btnPauseAudio").hidden = false;
        }
        // This is the function to add the ability to play and pause the sound clip
        function playAudio(){
            let myAudio = document.getElementById("myAudio");
            myAudio.play();
        
        }

        function pauseAudio(){
            let myAudio = document.getElementById("myAudio");
            myAudio.pause();
        }
