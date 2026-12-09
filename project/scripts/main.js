// ========================================
// Navigation for Mobile screen
// ========================================

const menuButton = document.querySelector("#menu-button");
const mainNav = document.querySelector("#main-nav");

if (menuButton && mainNav) {
    menuButton.addEventListener("click", function () {
        mainNav.classList.toggle("open");

        const isOpen = mainNav.classList.contains("open");

        menuButton.setAttribute("aria-expanded", isOpen);

        if (isOpen) {
            menuButton.setAttribute("aria-label", "Close navigation menu");
        } else {
            menuButton.setAttribute("aria-label", "Open navigation menu");
        }

        menuButton.classList.toggle("open", isOpen);
    });
}


// ========================================
// Current Year
// ========================================

const currentYear = document.querySelector("#current-year");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}


// ========================================
// Show More
// ========================================

function setupProgressiveCards(containerSelector, buttonSelector, hiddenCardSelector) {

    const cardContainer = document.querySelector(containerSelector);
    const showMoreButton = document.querySelector(buttonSelector);

    const cardsToShow = 3;

    if (!cardContainer || !showMoreButton) {
        return null;
    }

    const additionalCards =
        cardContainer.querySelectorAll(hiddenCardSelector);

    // Hide additional cards when the page first loads
    additionalCards.forEach(function (card) {
        card.hidden = true;
    });


    // Check if there's more hidden cards remaining
    function updateShowMoreButton() {

        const hiddenCards =
            cardContainer.querySelectorAll(`${hiddenCardSelector}[hidden]`);

        if (hiddenCards.length === 0) {
            showMoreButton.hidden = true;
        }

    }


    // Reveal the next three cards
    showMoreButton.addEventListener("click", function () {

        let cardsShown = 0;

        additionalCards.forEach(function (card) {

            if (card.hidden && cardsShown < cardsToShow) {
                card.hidden = false;
                cardsShown++;
            }

        });

        updateShowMoreButton();

    });


    // Reveal a specific card when it is opened through search
    function revealCard(card) {

        if (
            card &&
            cardContainer.contains(card) &&
            card.matches(hiddenCardSelector)
        ) {
            card.hidden = false;
        }

        updateShowMoreButton();

    }

    updateShowMoreButton();

    return revealCard;

}


// ========================================
// Places page - Show More
// ========================================

const revealDestination = setupProgressiveCards(
    "#destination-cards",
    "#show-more-destinations",
    ".additional-destination"
);

if (revealDestination) {
    window.revealDestination = revealDestination;
}


// ========================================
// Food and Culture - Show More
// ========================================

const revealFood = setupProgressiveCards(
    "#food-cards",
    "#show-more-foods",
    ".additional-food"
);

if (revealFood) {
    window.revealFood = revealFood;
}


// ========================================
// Reveal Searched cards when page loads
// ========================================

if (window.location.hash) {

    const itemId = window.location.hash.substring(1);
    const item = document.getElementById(itemId);

    if (window.revealDestination) {
        window.revealDestination(item);
    }

    if (window.revealFood) {
        window.revealFood(item);
    }

}


// ========================================
// Search Index
// ========================================

const exploreData = [

    // Places
    {
        name: "Ndibe Beach",
        keywords: "ndibe beach afikpo ebonyi beach nature tourism southeastern nigeria",
        page: "places.html",
        section: "ndibe-beach"
    },
    {
        name: "Awhum Waterfall",
        keywords: "awhum waterfall udi enugu waterfall nature southeastern nigeria",
        page: "places.html",
        section: "awhum-waterfall"
    },
    {
        name: "Ogbunike Cave",
        keywords: "ogbunike cave anambra cave heritage nature southeastern nigeria",
        page: "places.html",
        section: "ogbunike-cave"
    },
    {
        name: "Olumirin Waterfalls",
        keywords: "olumirin erin ijesha waterfalls osun state waterfall southwestern nigeria",
        page: "places.html",
        section: "olumirin-waterfalls"
    },
    {
        name: "Obudu Mountain Resort",
        keywords: "obudu mountain resort cross river mountains nature south south nigeria",
        page: "places.html",
        section: "obudu-mountain-resort"
    },
    {
        name: "Yankari National Park",
        keywords: "yankari national park bauchi wildlife wikki warm springs northeastern nigeria",
        page: "places.html",
        section: "yankari-national-park"
    },
    {
        name: "Ikogosi Warm Springs",
        keywords: "ikogosi warm springs ekiti state warm cold spring southwestern nigeria",
        page: "places.html",
        section: "ikogosi-warm-springs"
    },
    {
        name: "Gurara Falls",
        keywords: "gurara falls niger state waterfall north central nigeria",
        page: "places.html",
        section: "gurara-falls"
    },
    {
        name: "Ngwo Pine Forest",
        keywords: "ngwo pine forest enugu udi cave waterfall forest southeastern nigeria",
        page: "places.html",
        section: "ngwo-pine-forest"
    },


    // Food and Culture
    {
        name: "Ukwa",
        keywords: "ukwa breadfruit african breadfruit igbo food traditional dish",
        page: "culture.html",
        section: "ukwa"
    },
    {
        name: "Okpa",
        keywords: "okpa bambara nut pudding flour enugu food traditional dish",
        page: "culture.html",
        section: "okpa"
    },
    {
        name: "Abacha",
        keywords: "abacha african salad cassava salad igbo food traditional dish",
        page: "culture.html",
        section: "abacha"
    },
    {
        name: "Ekpang Nkukwo",
        keywords: "ekpang nkukwo cocoyam cross river akwa ibom food",
        page: "culture.html",
        section: "ekpang-nkukwo"
    },
    {
        name: "Edikang Ikong",
        keywords: "edikang ikong vegetable soup waterleaf fluted pumpkin ugu akwa ibom cross river food",
        page: "culture.html",
        section: "edikang-ikong"
    },
    {
        name: "Banga Soup",
        keywords: "banga soup palm nut soup delta urhobo itsekiri niger delta food",
        page: "culture.html",
        section: "banga-soup"
    },
    {
        name: "Tuwo Shinkafa",
        keywords: "tuwo shinkafa rice swallow northern hausa food",
        page: "culture.html",
        section: "tuwo-shinkafa"
    },
    {
        name: "Masa",
        keywords: "masa waina rice cake fermented rice northern hausa food",
        page: "culture.html",
        section: "masa"
    },
    {
        name: "Miyan Taushe",
        keywords: "miyan taushe pumpkin soup groundnut northern hausa food",
        page: "culture.html",
        section: "miyan-taushe"
    },
    {
        name: "Amala and Ewedu",
        keywords: "amala ewedu yam flour jute leaves yoruba southwest food",
        page: "culture.html",
        section: "amala-ewedu"
    },
    {
        name: "Ofada Rice",
        keywords: "ofada rice local rice ayamase designer stew yoruba southwestern food",
        page: "culture.html",
        section: "ofada-rice"
    },
    {
        name: "Acha Porridge",
        keywords: "acha fonio porridge hungry rice plateau north central food",
        page: "culture.html",
        section: "acha-porridge"
    },
    {
        name: "Indigenous Nigerian Foods",
        keywords: "food foods indigenous food traditional dishes cuisine cooking",
        page: "culture.html",
        section: "indigenous-foods"
    },
    {
        name: "Nigerian Traditions and Heritage",
        keywords: "culture traditions heritage festivals celebrations music dance clothing storytelling",
        page: "culture.html",
        section: "traditions-heritage"
    },
    {
        name: "Celebrating Nigerian Heritage",
        keywords: "nigerian heritage cultural celebrations traditional clothing ceremonies",
        page: "culture.html",
        section: "celebrating-heritage"
    },


    // Home page
    {
        name: "Hidden Gems",
        keywords: "hidden gems destinations places tourist attractions nigeria",
        page: "places.html",
        section: "hidden-gems"
    },
    {
        name: "Explore Nigeria",
        keywords: "explore nigeria discover beauty home",
        page: "index.html",
        section: "home-hero"
    },
    {
        name: "Discover Nigeria",
        keywords: "discover nigeria different places destinations food culture",
        page: "index.html",
        section: "discover-nigeria"
    }

];


// ========================================
// Find Search items that match
// ========================================

function searchExploreNaija(searchTerm) {

    const term = searchTerm.toLowerCase().trim();

    const result = exploreData.find(function (item) {

        const searchableText = `${item.name} ${item.keywords}`;

        return searchableText.toLowerCase().includes(term);

    });

    return result;

}


// ========================================
// Not found message for search
// ========================================

function displayNotFound(searchTerm) {

    const searchResults = document.querySelector("#search-results");

    if (searchResults) {

        searchResults.hidden = false;

        const message = document.createElement("p");

        message.classList.add("search-message");

        message.textContent =
            `Sorry, we couldn't find "${searchTerm}" on ExploreNaija. Please try another search.`;

        searchResults.textContent = "";

        searchResults.appendChild(message);

        searchResults.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    }

}


// ========================================
// Search Form
// ========================================

const searchForm = document.querySelector("#search-form");
const searchInput = document.querySelector("#site-search");

if (searchForm && searchInput) {

    searchForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const searchTerm = searchInput.value.trim();

        if (searchTerm !== "") {

            const result = searchExploreNaija(searchTerm);

            if (result) {

                const currentPage = window.location.pathname.split("/").pop();

                if (currentPage === result.page) {

                    const destination = document.getElementById(result.section);

                    if (destination) {

                        // Reveal a hidden destination or food card before scrolling
                        if (window.revealDestination) {
                            window.revealDestination(destination);
                        }

                        if (window.revealFood) {
                            window.revealFood(destination);
                        }

                        destination.scrollIntoView({
                            behavior: "smooth",
                            block: "start"
                        });

                    }

                } else {

                    window.location.href = `${result.page}#${result.section}`;

                }

            } else {

                displayNotFound(searchTerm);

            }

        }

    });

}


// ========================================
// Suggestion form
// ========================================

const destinationForm = document.querySelector("#destination-form");
const suggestionMessage = document.querySelector("#suggestion-message");
const suggestionList = document.querySelector("#suggestion-list");

const storageKey = "exploreNaijaSuggestions";


// Get saved suggestions from localStorage
function getSavedSuggestions() {

    const savedSuggestions = localStorage.getItem(storageKey);

    if (savedSuggestions) {
        return JSON.parse(savedSuggestions);
    } else {
        return [];
    }

}


// Display saved Suggestions
function displaySavedSuggestions() {

    const suggestions = getSavedSuggestions();

    suggestionList.textContent = "";

    if (suggestions.length === 0) {

        suggestionMessage.textContent =
            "You haven't saved any destination suggestions yet.";

    } else {

        suggestionMessage.textContent =
            "Here are the destinations you've suggested.";

        suggestions.forEach(function (suggestion) {

            const listItem = document.createElement("li");

            listItem.textContent =
                `${suggestion.destination} — ${suggestion.state}. ${suggestion.description} Suggested by ${suggestion.name}.`;

            suggestionList.appendChild(listItem);

        });

    }

}


// Handle form Submission
if (destinationForm && suggestionMessage && suggestionList) {

    // Show previously saved suggestions when the page loads
    displaySavedSuggestions();

    destinationForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const visitorName =
            document.querySelector("#visitor-name").value.trim();

        const destinationName =
            document.querySelector("#destination-name").value.trim();

        const destinationState =
            document.querySelector("#destination-state").value;

        const destinationDescription =
            document.querySelector("#destination-description").value.trim();


        // Create an object for the new suggestion
        const newSuggestion = {
            name: visitorName || "Anonymous",
            destination: destinationName,
            state: destinationState,
            description: destinationDescription
        };


        // Get existing suggestions
        const suggestions = getSavedSuggestions();


        // Add the new suggestion
        suggestions.push(newSuggestion);


        // Save suggestions in the browser
        localStorage.setItem(storageKey, JSON.stringify(suggestions));


        // Clear the form
        destinationForm.reset();


        // Update the displayed suggestions
        displaySavedSuggestions();


        // Show submission confirmation
        suggestionMessage.textContent =
            "Thank you! Your destination suggestion has been saved.";

    });

}