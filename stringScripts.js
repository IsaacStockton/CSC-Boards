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

        // This function is to generate a random number between what ever 2 numbers
        function getRandomNumber(){
            let number = Math.random() * 20;

            number = Math.ceil(number);

            return number;
        }


         // The purpose of this function is to validate the users input based on the requirments based on the clients
        function validate(){
            // Fist name
            let firstName = document.getElementById("txtFirstName").value;

            // Testing to show the first name is showing in console
            console.log("firstName=" + firstName);

            // Last Name
            let lastName = document.getElementById("txtLastName").value;

            // Testing to show the first name is showing in the console
            console.log("lastName=" + lastName);

            // Zip Code
            let zip = document.getElementById("txtZip").value;
            
            //Testing to make sure the zip is showing in the console
            console.log("zip=" + zip); 

            // this variable will hold both the first and last name
            let fullName = firstName + " " + lastName;

            console.log("fullName=" + fullName);

            // A variable to show a message that will show up for the user
            let message = "";

            // This'll make sure the full name doesn't exceed 20 characters
            if (fullName.length == 1 || fullName.length > 20){
                message = "Please enter a name shorter than 20 Characters.";
            }
            // Making sure the zip code only excepts 5 digit
            else if (zip.length != 5){
                message = "Enter a valid 5 digit zip code. ";
            }

            // A message for the user if they've enter they're name and zip correctly
            else{
                message = "The Passcode is Great Scott!";
            }

            console.log("message=" + message);

            // this will display the messages on the screen
            document.getElementById("divMessage").textContent = message;
        }