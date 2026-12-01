
const express = require("express");
const path = require("path");

const app = express();

app.use(express.static(path.join(__dirname, "../frontend")));

app.get("/api/country/:name", async (req, res) => {

    try {
        const countryName = req.params.name.trim();

        const response = await fetch(
            "https://countries.dev/name/" + encodeURIComponent(countryName)
        );

        if (!response.ok) {
            return res.status(404).json({
                message: "Country not found"
            });
        }

        const countries = await response.json();

        const country = countries.find(
            item => item.name.toLowerCase() === countryName.toLowerCase()
        );

        if (!country) {
            return res.status(404).json({
                message: "Exact country name not found. Please enter the full name."
            });
        }

        res.json([country]);

    } catch (error) {
        res.status(500).json({
            message: "Something went wrong"
        });
    }

});

const PORT = process.env.PORT || 8000;

app.listen(PORT, () => {
    console.log("Server started on port " + PORT);
});
