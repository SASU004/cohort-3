// STEP 1: Select the HTML elements we need

// Selects the field label input
const fieldLabel = document.getElementById("field-label");

// Selects the input type dropdown
const fieldType = document.getElementById("field-type");

// Selects the options input
const fieldOptions = document.getElementById("field-options");

// Selects the Add Field button
const addButton = document.getElementById("add-field-btn");

// Selects the form preview container
const formPreview = document.getElementById("form-preview");

// Selects the field count badge
const fieldCount = document.getElementById("field-count");


// STEP 2: Create an array to store all added fields

// An array is used to store multiple values
// Each field added by the user will be stored inside this array
let fields = [];


// STEP 3: Add an event listener to the Add Field button

// When the user clicks the button, the addField function will execute
addButton.addEventListener("click", addField);


// STEP 4: Create the function responsible for adding fields

function addField() {

    // Get the field name entered by the user
    const label = fieldLabel.value.trim();

    // Get the selected input type
    const type = fieldType.value;

    // Get the options entered by the user
    const optionsText = fieldOptions.value.trim();


    // Check whether the user has entered a field name
    if (label === "") {

        // Display an alert if the field name is empty
        alert("Please enter a field label.");

        // Stop the function
        return;

    }


    // Create an empty array to store checkbox or radio options
    let options = [];


    // Check whether the selected type is checkbox or radio
    if (type === "checkbox" || type === "radio") {

        // Check whether the user has entered options
        if (optionsText === "") {

            // Display an error if no options were entered
            alert("Please enter options separated by commas.");

            // Stop the function
            return;

        }

        // split(",") separates the entered text wherever a comma appears
        // map() removes unnecessary spaces from each option
        // filter() removes empty options
        options = optionsText.split(",").map(option => option.trim()).filter(option => option !== "");

        // Check whether at least one valid option exists
        if (options.length === 0) {

            // Display an error if no valid options exist
            alert("Please enter at least one valid option.");

            // Stop the function
            return;

        }

    }


    // STEP 5: Create an object representing the new field

    // An object stores related information using key-value pairs
    const newField = {

        // Stores the field name
        label: label,

        // Stores the input type
        type: type,

        // Stores the available options
        options: options

    };


    // STEP 6: Add the new field object to our fields array

    // push() adds a new element at the end of an array
    fields.push(newField);


    // STEP 7: Update the form preview

    // Calls the function that displays all fields on the webpage
    renderFields();


    // STEP 8: Clear the input fields after adding a field

    // Clears the field name input
    fieldLabel.value = "";

    // Clears the options input
    fieldOptions.value = "";

}


// STEP 9: Create a function to display the fields

function renderFields() {

    // Clears the existing preview before displaying updated fields
    formPreview.innerHTML = "";


    // Check whether the fields array is empty
    if (fields.length === 0) {

        // Creates a paragraph element for the empty message
        const emptyMessage = document.createElement("p");

        // Adds the CSS class to the paragraph
        emptyMessage.id = "empty-message";

        // Sets the message text
        emptyMessage.innerText = "Your form is empty. Add a field to get started!";

        // Adds the message to the preview container
        formPreview.appendChild(emptyMessage);

    }


    // STEP 10: Loop through every field stored in the array

    // forEach() executes the given function for every field
    fields.forEach((field, index) => {

        // Creates a new div for the current field
        const fieldDiv = document.createElement("div");

        // Adds the preview-field CSS class to the div
        fieldDiv.classList.add("preview-field");


        // Creates a label element
        const label = document.createElement("label");

        // Sets the label text using the field name
        label.innerText = field.label;

        // Adds the label to the field container
        fieldDiv.appendChild(label);


        // STEP 11: Check which type of input the user selected

        // If the field type is text, create a text input
        if (field.type === "text") {

            // Creates a new input element
            const input = document.createElement("input");

            // Sets the input type to text
            input.type = "text";

            // Sets a placeholder for the input
            input.placeholder = "Enter " + field.label;

            // Adds the text input to the field container
            fieldDiv.appendChild(input);

        }


        // If the field type is checkbox, create checkbox options
        else if (field.type === "checkbox") {

            // Loop through every checkbox option
            field.options.forEach(option => {

                // Creates a label for the checkbox
                const optionLabel = document.createElement("label");

                // Adds CSS class to the option label
                optionLabel.classList.add("option-label");


                // Creates a checkbox input
                const input = document.createElement("input");

                // Sets the input type to checkbox
                input.type = "checkbox";

                // Sets the checkbox name to the field index
                // This keeps related checkboxes grouped logically
                input.name = "field-" + index;


                // Creates a span to display the option text
                const text = document.createElement("span");

                // Sets the option name inside the span
                text.innerText = option;


                // Adds the checkbox inside its label
                optionLabel.appendChild(input);

                // Adds the option text beside the checkbox
                optionLabel.appendChild(text);

                // Adds the complete checkbox option to the field container
                fieldDiv.appendChild(optionLabel);

            });

        }


        // If the field type is radio, create radio button options
        else if (field.type === "radio") {

            // Loop through every radio button option
            field.options.forEach(option => {

                // Creates a label for the radio button
                const optionLabel = document.createElement("label");

                // Adds CSS class to the option label
                optionLabel.classList.add("option-label");


                // Creates a radio input
                const input = document.createElement("input");

                // Sets the input type to radio
                input.type = "radio";

                // Sets the radio group name
                // Radio buttons with the same name belong to one group
                input.name = "field-" + index;

                // Sets the option value
                input.value = option;


                // Creates a span to display the option text
                const text = document.createElement("span");

                // Sets the option name inside the span
                text.innerText = option;


                // Adds the radio button inside its label
                optionLabel.appendChild(input);

                // Adds the option text beside the radio button
                optionLabel.appendChild(text);

                // Adds the complete radio option to the field container
                fieldDiv.appendChild(optionLabel);

            });

        }


        // STEP 12: Add the completed field to the preview

        // Appends the current field container to the main preview
        formPreview.appendChild(fieldDiv);

    });


    // STEP 13: Update the total number of fields

    // Updates the field count badge using the length of our array
    // fields.length gives the total number of fields added
    fieldCount.innerText = fields.length + (fields.length === 1 ? " Field" : " Fields");

}