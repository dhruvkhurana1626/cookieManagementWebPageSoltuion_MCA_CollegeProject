// --- Core Cookie Functions ---

/**
 * Sets a cookie.
 * @param {string} name - The name of the cookie.
 * @param {string} value - The value of the cookie.
 * @param {number} days - The number of days until the cookie expires.
 */
function setCookie(name, value, days) {
    const d = new Date();
    d.setTime(d.getTime() + (days * 24 * 60 * 60 * 1000));
    let expires = "expires=" + d.toUTCString();
    document.cookie = name + "=" + value + ";" + expires + ";path=/";
    alert(`Cookie Set: ${name} = ${value}`);
}

/**
 * Gets the value of a specific cookie.
 * @param {string} name - The name of the cookie to retrieve.
 * @returns {string|null} The cookie value, or null if not found.
 */
function getCookie(name) {
    const cname = name + "=";
    const decodedCookie = decodeURIComponent(document.cookie);
    const ca = decodedCookie.split(';');
    for(let i = 0; i <ca.length; i++) {
        let c = ca[i];
        while (c.charAt(0) === ' ') {
            c = c.substring(1);
        }
        if (c.indexOf(cname) === 0) {
            return c.substring(cname.length, c.length);
        }
    }
    return null; // Return null if cookie is not found
}

/**
 * Deletes a cookie by setting its expiration date to the past.
 * @param {string} name - The name of the cookie to delete.
 */
function deleteCookie(name) {
    document.cookie = name + "=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/";
    alert(`Cookie Deleted: ${name}`);
    // Clear display outputs if the corresponding cookie was deleted
    if (name === 'cookie1') document.getElementById('output1').innerHTML = '';
    if (name === 'cookie2') document.getElementById('output2').innerHTML = '';
    // Re-run displayAllCookies to update the list immediately
    displayAllCookies();
}


// --- Functions to Meet Question Requirements ---

/**
 * Displays the value of a specific cookie in the designated output element.
 * Fulfills the "stored cookie value will be displayed on pressing Get CookieX button" requirement.
 * @param {string} cookieName - The name of the cookie to display ('cookie1' or 'cookie2').
 * @param {string} outputId - The ID of the HTML element to write the output to ('output1' or 'output2').
 */
function displayCookieValue(cookieName, outputId) {
    const value = getCookie(cookieName);
    const outputElement = document.getElementById(outputId);
    
    if (value !== null) {
        outputElement.innerHTML = `**${cookieName}**: ${value}`;
        outputElement.style.color = 'green';
    } else {
        outputElement.innerHTML = `**${cookieName}** is not set.`;
        outputElement.style.color = 'red';
    }
    
    // Also update the full list
    displayAllCookies();
}

/**
 * Displays all currently stored cookies.
 * Fulfills the "Display all cookies button will show all the stored cookies" requirement.
 */
function displayAllCookies() {
    const allCookies = document.cookie;
    const outputElement = document.getElementById('outputAll');
    
    if (allCookies.length > 0) {
        // Format cookies for cleaner display
        const cookiesArray = allCookies.split(';').map(c => c.trim());
        outputElement.innerHTML = cookiesArray.join('<br>');
        outputElement.style.color = 'blue';
    } else {
        outputElement.innerHTML = "No cookies are currently stored in the browser.";
        outputElement.style.color = 'red';
    }
}