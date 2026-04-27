  // this 2-d array to fill out the table with data
        let arrTypes = [
            ["Forgotten halls", 3, "Easy", "Goblins & Simple traps", "Coins & Basic Gear", "Tutorial & Scouting"],
            ["Webbed Labyrinth", 5, "Med", "Posion, Spiders, & web traps", "Potions, light weapons, and Silk", "hunt & Rescue"],
            ["Miasma Caverns", 6, "Hard", "Posion fog, reduced vis, & Ghouls", "Ancient relics & Crystals", "Purge & Investigation"],
            ["Dwarven Forges", 6, "Hard", "Fire traps & Elite guards", "Rare metals & Dwarven Weapons", "Gathering & Recovery"],
            ["Sunken Haven", 7, "Med", "Water Elementals & Flooded paths", "Gold & Crafting materials", "Exploration"],
            ["UnderWorld", 8, "Extreme", "Boss & Elite guard", "Legendary items, weapons, & gear", "Boss hunt & Story"]
        ];

        // Loop through the different data and display it on to the table
        for (let i=0; i<arrTypes.length; i++){
            // This create a new table row
            let tr = document.createElement("tr");

            // Inner Loop with j being the counter to the nested loops
            for(let j=0; j < arrTypes[i].length; j++){
                // A new table data
                let td = document.createElement("td");

                // This'll set the data as an textcontent value
                td.textContent = arrTypes[i][j];

                // Adding the td to the tr
                tr.appendChild(td);
            }
            // This'll add the table row to the table
            document.getElementById("tblData").appendChild(tr);
        }