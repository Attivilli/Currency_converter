/* 
   Base URL of the Currency API
   This URL contains all currency rate files.
   Example:
   If base is USD → it will fetch:
   https://latest.currency-api.pages.dev/v1/currencies/usd.json
 */
const BASE_URL =
  "https://latest.currency-api.pages.dev/v1/currencies";



/* Selecting Elements from HTML */

// Select all dropdown <select> elements inside elements having class "dropdown"
const dropdowns = document.querySelectorAll(".dropdown select");

// Selects the button inside the form (Convert button)
const btn = document.querySelector("form button");

// Selects the "from currency" dropdown
const fromCurr = document.querySelector(".from select");

// Select the "to currency" dropdown
const toCurr = document.querySelector(".to select");

// Select the message area where final result will be shown
const msg = document.querySelector(".msg");


/*  Dropdowns with Currency Codes */
for (let select of dropdowns) {
  
  // for in loop in Java script 
  for (let currCode in countryList) {

    // Create a new <option> element
    let newOption = document.createElement("option");

    // Display currency code text (example: USD, INR)
    newOption.innerText = currCode;

    // Set value of option
    newOption.value = currCode;

    // Set default selected values
    // If dropdown name is "from" then default USD
    if (select.name === "from" && currCode === "USD") {
      newOption.selected = true;
    } 
    // If dropdown name is "to" then default INR
    else if (select.name === "to" && currCode === "INR") {
      newOption.selected = true;
    }

    // Add option to dropdown
    select.append(newOption);
  }

  // When user changes dropdown selection to update flag
  select.addEventListener("change", (evt) => {
    updateFlag(evt.target);
  });
}


/* Function to Fetch and Update Exchange Rate */
/* asyn() : It handles many request many responses at a single stretch */
const updateExchangeRate = async () => {

  // Get amount input field
  let amount = document.querySelector(".amount input");

  // Get entered value
  let amtVal = amount.value;

  // If input is empty OR less than 1
  // Set default value to 1
  if (amtVal === "" || amtVal < 1) {
    amtVal = 1;
    amount.value = "1";
  }

  // Build API URL dynamically
  // Example:
  // If fromCurr = USD → usd.json
  const URL = `${BASE_URL}/${fromCurr.value.toLowerCase()}.json`;

  // Send request to API
  let response = await fetch(URL);

  // Convert response into JSON
  let data = await response.json();

  // Extract exchange rate
  // Example:
  // data["usd"]["inr"]
  let rate =
    data[fromCurr.value.toLowerCase()][toCurr.value.toLowerCase()];

  // Multiply amount by rate
  let finalAmount = amtVal * rate;

  // Show result in UI (rounded to 2 decimal places)
  msg.innerText = `${amtVal} ${fromCurr.value} = ${finalAmount.toFixed(2)} ${toCurr.value}`;
};


/* Function to Update Flag Image */

const updateFlag = (element) => {

  // Get selected currency code (example: USD)
  let currCode = element.value;

  // Get corresponding country code from object
  // Example: USD → US
  let countryCode = countryList[currCode];

  // Build flag image URL
  let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;

  // Select image inside same dropdown container
  let img = element.parentElement.querySelector("img");

  // Change image source
  img.src = newSrc;
};


/* Button Click Event */

// When user clicks Convert button
btn.addEventListener("click", (evt) => {

  // Prevent form from refreshing page
  evt.preventDefault();

  // Call exchange rate function
  updateExchangeRate();
});


/* When Page Loads */
// When website loads for first time
// Automatically calculate default USD → INR rate
window.addEventListener("load", () => {
  updateExchangeRate();
});