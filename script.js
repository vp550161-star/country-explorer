
async function searchCountry() {

    const countryName = document.getElementById("countryInput").value.trim();

    if (countryName === "") {
        alert("Please enter a country name");
        return;
    }

    const result = document.getElementById("result");

    result.innerHTML = "Searching...";

    try {

        const response = await fetch(
            "/api/country/" + encodeURIComponent(countryName)
        );

        const resultData = await response.json();

        if (!response.ok || resultData.length === 0) {
            result.innerHTML = "Country not found. Please try again.";
            return;
        }

        const country = resultData[0];

        result.innerHTML = `
            <h2>${country.flag || ""} ${country.name}</h2>
            <p><b>Region:</b> ${country.region}</p>
            <p><b>Population:</b> ${country.population.toLocaleString()}</p>
            <p><b>Capital:</b> ${country.capital || "Not available"}</p>
        `;

    } catch (error) {

        result.innerHTML = "Unable to fetch country information.";

    }
}
