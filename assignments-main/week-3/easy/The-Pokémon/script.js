// Stores the base URL of the Pokémon API so we don't have to write it repeatedly
const API_URL = "https://pokeapi.co/api/v2";


// Selects the number input element from HTML using its ID
const countInput = document.getElementById("pokemon-count");

// Selects the category dropdown from HTML
const categoryInput = document.getElementById("pokemon-category");

// Selects the search button from HTML
const searchButton = document.getElementById("search-btn");

// Selects the div where Pokémon cards will be displayed
const container = document.getElementById("pokemon-container");

// Selects the paragraph where loading and error messages will appear
const message = document.getElementById("message");


// Adds a click event listener to the search button
// Whenever the user clicks the button, the getPokemon function will execute
searchButton.addEventListener("click", getPokemon);


// Defines an asynchronous function because API requests take time
async function getPokemon() {

    // Reads the value entered by the user and converts it from string to number
    const count = Number(countInput.value);

    // Reads the currently selected Pokémon category
    const category = categoryInput.value;


    // Checks whether the entered number is a valid integer between 1 and 30
    if (!Number.isInteger(count) || count < 1 || count > 30) {

        // Displays an error message if the number is invalid
        message.innerText = "Please enter a number between 1 and 30.";

        // Clears any previously displayed Pokémon cards
        container.innerHTML = "";

        // Stops the function from executing further
        return;
    }


    // Clears previously displayed cards before showing new results
    container.innerHTML = "";

    // Displays a loading message while API requests are running
    message.innerText = "Loading Pokémon...";


    // try block contains code that might produce an error
    try {

        // Creates an empty array where we will store the Pokémon list
        let pokemonList = [];


        // STEP 1: Fetch Pokémon according to the selected category

        // Checks whether the user selected All Pokémon
        if (category === "all") {

            // Sends a request to the API to get the first 1025 Pokémon
            const response = await fetch(`${API_URL}/pokemon?limit=1025`);

            // Converts the API response into a JavaScript object
            const data = await response.json();

            // Stores the list of Pokémon returned by the API inside our array
            pokemonList = data.results;

        }

        // Executes this block if the user selected a specific Pokémon type
        else {

            // Sends a request to get all Pokémon belonging to the selected type
            const response = await fetch(`${API_URL}/type/${category}`);

            // Converts the API response into a JavaScript object
            const data = await response.json();

            // Uses map() to extract the Pokémon objects from the API response
            pokemonList = data.pokemon.map(item => item.pokemon);

        }


        // STEP 2: Randomly shuffle the Pokémon list

        // sort() rearranges the array and Math.random() helps randomise its order
        pokemonList.sort(() => Math.random() - 0.5);


        // STEP 3: Select the required number of Pokémon

        // slice(0, count) extracts the first 'count' Pokémon from the shuffled array
        const selectedPokemon = pokemonList.slice(0, count);


        // STEP 4: Fetch complete details of each selected Pokémon

        // Promise.all() waits for all the API requests to finish
        const pokemonDetails = await Promise.all(

            // map() goes through every selected Pokémon and starts an API request
            selectedPokemon.map(async (pokemon) => {

                // Extracts the Pokémon ID from its API URL
                // split("/") divides the URL into parts
                // filter(Boolean) removes empty parts
                // pop() extracts the last part, which is the Pokémon ID
                const id = pokemon.url.split("/").filter(Boolean).pop();


                // Sends a request to get complete details of this Pokémon using its ID
                const response = await fetch(`${API_URL}/pokemon/${id}`);


                // Converts the response into a JavaScript object and returns it
                // return sends this Pokémon's data back to Promise.all()
                return await response.json();

            })

        );


        // STEP 5: Display the Pokémon cards on the webpage

        // forEach() loops through every Pokémon in the pokemonDetails array
        pokemonDetails.forEach(pokemon => {

            // Gets the official Pokémon artwork from the API response
            // If official artwork is unavailable, uses the default sprite instead
            const image = pokemon.sprites.other["official-artwork"].front_default
                || pokemon.sprites.front_default;


            // map() extracts the type of each Pokémon
            // For example, Pikachu will return "electric"
            const types = pokemon.types.map(item => {

                // Creates an HTML span element for each Pokémon type
                return `<span class="type">${item.type.name}</span>`;

            }).join(""); // join("") combines all type elements into one string


            // Creates a new div element for the Pokémon card
            const card = document.createElement("div");


            // Adds the CSS class "pokemon-card" to the newly created div
            // This allows our CSS to style the card
            card.classList.add("pokemon-card");


            // Inserts Pokémon information into the newly created card
            // Backticks allow us to write multiple lines of HTML
            // ${} allows us to insert JavaScript variables directly into HTML
            card.innerHTML = `

                <!-- Displays Pokémon ID -->
                <span class="pokemon-id">
                    #${pokemon.id}
                </span>

                <!-- Displays Pokémon image -->
                <img src="${image}" alt="${pokemon.name}">

                <!-- Displays Pokémon name -->
                <h2>${pokemon.name}</h2>

                <!-- Displays Pokémon type badges -->
                <div class="types">
                    ${types}
                </div>

                <!-- Displays additional Pokémon information -->
                <div class="details">

                    <!-- Height is converted from decimetres to metres -->
                    <p>Height: ${pokemon.height / 10} m</p>

                    <!-- Weight is converted from hectograms to kilograms -->
                    <p>Weight: ${pokemon.weight / 10} kg</p>

                    <!-- Displays base experience; shows N/A if the value is null -->
                    <p>Base Experience: ${pokemon.base_experience ?? "N/A"}</p>

                </div>

            `;


            // Adds the completed Pokémon card to the main container in HTML
            container.appendChild(card);

        });


        // Displays the total number of Pokémon successfully loaded
        message.innerText = `Showing ${pokemonDetails.length} Pokémon!`;

    }


    // catch block executes if an error occurs inside the try block
    catch (error) {

        // Prints the actual error in the browser console for debugging
        console.error("Error fetching Pokémon:", error);

        // Displays an error message on the webpage
        message.innerText = "Something went wrong. Please try again.";

    }

}