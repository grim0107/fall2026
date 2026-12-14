/*
<!-- js -->
<!-- IT 102 Document Object Model Assignment -->
<!-- Matt Grimm -->
<!-- -->
*/


// SELECT HTML elements
// FROM index.html
//
// input - three textboxes
let firstNameInput = document.getElementById("firstName_Input");
let lastNameInput = document.getElementById("lastName_Input");
let favoriteLanguageInput = document.getElementById("favoriteLanguage_Input");
//
// button - Submit button
let submitButton = document.getElementById("submitButton");
//
// output - three output elements
let firstNameOutput = document.getElementById("firstNameOutput");
let lastNameOutput = document.getElementById("lastNameOutput");
let favoriteLanguageOutput = document.getElementById("favoriteLanguageOutput");


// event - Submit Button Click Event
submitButton.addEventListener("click", function buttonClick() {
    // 1. Retrieve the information entered into the first name textbox
    let firstName = firstNameInput.value;
    // 2. Retrieve the information entered into the last name textbox
    let lastName = lastNameInput.value;
    // 3. Retrieve the information entered into the favorite programming language textbox
    let favoriteLanguage = favoriteLanguageInput.value;
    // 4. Display each piece of information in its corresponding output element on the webpage.
    // uses .textContent to a
    firstNameOutput.textContent = firstName;
    lastNameOutput.textContent = lastName;
    favoriteLanguageOutput.textContent = favoriteLanguage;
}
);