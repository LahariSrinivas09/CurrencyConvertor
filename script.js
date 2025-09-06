const dropdowns = document.querySelectorAll(".select-container select");
const btn = document.querySelector("form button");
const fromCurr = document.querySelector(".from select"); // Selects the 'from' <select> element
const toCurr = document.querySelector(".to select");   
const msg = document.querySelector(".msg");  // Selects the 'to' <select> element

// Function to update flag image
const updateFlag = (element) => {
    let currCode = element.value;
    // Ensure countryList has the currCode as a key
    if (countryList[currCode]) {
        let countryCode = countryList[currCode];
        let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
        let img = element.parentElement.querySelector("img");
        if (img) { // Check if img element exists to prevent errors
            img.src = newSrc;
        } else {
            console.warn(`No img element found for ${element.name} dropdown.`);
        }
    } else {
        console.warn(`Country code not found for currency: ${currCode}`);
    }
};


// Populate dropdowns and attach change listeners
for (let select of dropdowns) {
    for (let currCode in countryList) {
        let newOption = document.createElement("option");
        newOption.innerText = currCode;
        newOption.value = currCode;

        // Set default selected options
        if (select.name === 'from' && currCode === "USD") {
            newOption.selected = true; // Use boolean true
        } else if (select.name === 'to' && currCode === 'INR') {
            newOption.selected = true; // Use boolean true
        }
        select.append(newOption);
    }
    // Attach event listener after options are appended
    select.addEventListener("change", (evt) => {
        updateFlag(evt.target);
    });
}

// Ensure initial flags are set when the page loads
window.addEventListener("load", () => {
    updateFlag(fromCurr);
    updateFlag(toCurr);
});


// Event listener for the conversion button
btn.addEventListener("click", async (evt) => {
    evt.preventDefault(); // Prevents default form submission

    let amountInput = document.querySelector("form input"); // Renamed for clarity
    let amtVal = amountInput.value;

    // Validate and set default amount
    if (amtVal === "" || parseFloat(amtVal) < 1) { // Use parseFloat for numerical comparison
        amtVal = 1;
        amountInput.value = "1"; // Set input value as a string
    }

    // Get selected currency codes from the dropdowns
    const fromCurrencyCode = fromCurr.value; 
    const toCurrencyCode = toCurr.value;     

    // Construct the API URL dynamically
    const API_KEY = "0c64cd6c8b5f8f1e388fb307"; // Your API key
    const URL = `https://v6.exchangerate-api.com/v6/${API_KEY}/pair/${fromCurrencyCode}/${toCurrencyCode}`;
     let response = await fetch(URL);
     let data = await response.json();
     let rate = data.conversion_rate;
     console.log(rate);

     let finalAmount = amtVal * rate;
     msg.innerText = `${amtVal} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`;
});