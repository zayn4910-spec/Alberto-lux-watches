// nav bar code

function toggleMenu() {

    let navLinks = document.getElementById("navLinks");

    navLinks.classList.toggle("active");

}


// DROPDOWN MENU


function toggleDropdown() {

    let dropdown = document.getElementById("dropdownMenu");

    dropdown.classList.toggle("show");

}


// CLOSE DROPDOWN ON OUTSIDE CLICK


document.addEventListener("click", function(event) {

    let dropdown = document.getElementById("dropdownMenu");

    let button = document.querySelector(".drop-btn");

    if (!dropdown.contains(event.target) &&
        !button.contains(event.target)) {

        dropdown.classList.remove("show");

    }

});
//navbar code end

// compare code starts


const watches = [
    {
        id: "rolex",
        name: "Rolex Submariner",
        brand: "Rolex",
        image: "images/rolex.jpg",
        price: 250000,
        movement: "Automatic",
        material: "Stainless Steel",
        water: 300,
        glass: "Sapphire Crystal",
        warranty: "5 Years",
        quality: 10,
        value: 7,
        durability: 10,
        style: 10
    },

    {
        id: "michael",
        name: "Michael Kors Lexington",
        brand: "Michael Kors",
        image: "images/Michael Kors.jpg",
        price: 45000,
        movement: "Quartz",
        material: "Stainless Steel",
        water: 50,
        glass: "Mineral Glass",
        warranty: "2 Years",
        quality: 7,
        value: 8,
        durability: 7,
        style: 9
    },

    {
        id: "bulova",
        name: "Bulova Classic",
        brand: "Bulova",
        image: "images/bulova.jpg",
        price: 65000,
        movement: "Quartz",
        material: "Stainless Steel",
        water: 30,
        glass: "Mineral Glass",
        warranty: "3 Years",
        quality: 8,
        value: 9,
        durability: 8,
        style: 8
    },

    {
        id: "citizen",
        name: "Citizen Eco-Drive",
        brand: "Citizen",
        image: "images/citizen.jpg",
        price: 55000,
        movement: "Eco-Drive",
        material: "Stainless Steel",
        water: 100,
        glass: "Mineral Glass",
        warranty: "3 Years",
        quality: 9,
        value: 10,
        durability: 9,
        style: 8
    }
];

const watchOne = document.getElementById("watchOne");
const watchTwo = document.getElementById("watchTwo");

const comparisonResults = document.getElementById("comparisonResults");
const comparisonTable = document.getElementById("comparisonTable");


// Fill both dropdowns

function loadWatches() {

    watches.forEach(watch => {

        const optionOne = document.createElement("option");
        optionOne.value = watch.id;
        optionOne.textContent = watch.name;

        const optionTwo = optionOne.cloneNode(true);

        watchOne.appendChild(optionOne);
        watchTwo.appendChild(optionTwo);

    });

    watchOne.value = "rolex";
    watchTwo.value = "citizen";

    updateImages();

}


// Update selected watch images

function updateImages() {

    const firstWatch = watches.find(w => w.id === watchOne.value);
    const secondWatch = watches.find(w => w.id === watchTwo.value);

    document.getElementById("imageOne").src = firstWatch.image;
    document.getElementById("imageTwo").src = secondWatch.image;

}


// Format prices

function formatPrice(price) {

    return "Rs. " + price.toLocaleString("en-PK");

}


// Compare selected watches

function compareWatches() {

    const firstWatch = watches.find(w => w.id === watchOne.value);
    const secondWatch = watches.find(w => w.id === watchTwo.value);

    const errorMessage = document.getElementById("errorMessage");

    if (firstWatch.id === secondWatch.id) {

        errorMessage.textContent = "Please select two different watches.";
        comparisonResults.style.display = "none";
        return;

    }

    errorMessage.textContent = "";

    showWatchCards(firstWatch, secondWatch);
    showComparisonTable(firstWatch, secondWatch);
    showWinner(firstWatch, secondWatch);

    comparisonResults.style.display = "block";

    comparisonResults.scrollIntoView({
        behavior: "smooth"
    });

}


// Show selected watch cards

function showWatchCards(first, second) {

    document.getElementById("comparisonCards").innerHTML = `

        <div class="col-md-6">
            <div class="watch-result-card">

                <img src="${first.image}"
                     alt="${first.name}"
                     onerror="this.style.display='none'">

                <h3>${first.name}</h3>

                <p>${first.brand}</p>

                <h4 style="color:#d6b66e">
                    ${formatPrice(first.price)}
                </h4>

            </div>
        </div>

        <div class="col-md-6">
            <div class="watch-result-card">

                <img src="${second.image}"
                     alt="${second.name}"
                     onerror="this.style.display='none'">

                <h3>${second.name}</h3>

                <p>${second.brand}</p>

                <h4 style="color:#d6b66e">
                    ${formatPrice(second.price)}
                </h4>

            </div>
        </div>

    `;

}


// Show specification differences

function showComparisonTable(first, second) {

    document.getElementById("tableWatchOne").textContent = first.name;
    document.getElementById("tableWatchTwo").textContent = second.name;

    const specifications = [
        ["Price", formatPrice(first.price), formatPrice(second.price)],
        ["Movement", first.movement, second.movement],
        ["Material", first.material, second.material],
        ["Water Resistance", first.water + "m", second.water + "m"],
        ["Glass", first.glass, second.glass],
        ["Warranty", first.warranty, second.warranty]
    ];

    comparisonTable.innerHTML = "";

    specifications.forEach(item => {

        const row = document.createElement("tr");

        const firstValue = item[1];
        const secondValue = item[2];

        let firstClass = "";
        let secondClass = "";

        if (item[0] === "Price") {

            firstClass = first.price < second.price ? "better-value" : "";
            secondClass = second.price < first.price ? "better-value" : "";

        }

        if (item[0] === "Water Resistance") {

            firstClass = first.water > second.water ? "better-value" : "";
            secondClass = second.water > first.water ? "better-value" : "";

        }

        row.innerHTML = `
            <td>${item[0]}</td>
            <td class="${firstClass}">${firstValue}</td>
            <td class="${secondClass}">${secondValue}</td>
        `;

        comparisonTable.appendChild(row);

    });

}


// Calculate buying recommendation

function showWinner(first, second) {

    const priority = document.getElementById("priority").value;

    let firstScore = 0;
    let secondScore = 0;

    if (priority === "overall") {

        firstScore =
            first.quality + first.value + first.durability + first.style;

        secondScore =
            second.quality + second.value + second.durability + second.style;

    }

    else if (priority === "value") {

        firstScore = first.value;
        secondScore = second.value;

    }

    else if (priority === "quality") {

        firstScore = first.quality;
        secondScore = second.quality;

    }

    else if (priority === "durability") {

        firstScore = first.durability;
        secondScore = second.durability;

    }

    else if (priority === "style") {

        firstScore = first.style;
        secondScore = second.style;

    }

    let winner;

    if (firstScore > secondScore) {
        winner = first;
    }

    else if (secondScore > firstScore) {
        winner = second;
    }

    else if (first.price < second.price) {
        winner = first;
    }

    else if (second.price < first.price) {
        winner = second;
    }

    else {
        winner = first;
    }

    const score = Math.round(
        (Math.max(firstScore, secondScore) /
        (priority === "overall" ? 40 : 10)) * 100
    );

    document.getElementById("winnerName").textContent = winner.name;

    document.getElementById("winnerScore").textContent = score + "%";

    document.getElementById("winnerReason").textContent =
        winner.name + " scores higher for your selected buying priority. " +
        "Its price is " + formatPrice(winner.price) +
        ", with a " + winner.movement + " movement and " +
        winner.water + "m water resistance.";

    const otherWatch = winner.id === first.id ? second : first;

    document.getElementById("otherReason").textContent =
        otherWatch.name + " may still be the better choice if its design, " +
        "features or price better suit your personal needs.";

}


// Event listeners

watchOne.addEventListener("change", updateImages);
watchTwo.addEventListener("change", updateImages);

document.getElementById("compareButton")
    .addEventListener("click", compareWatches);


// Start the page

loadWatches();

// compare code ends