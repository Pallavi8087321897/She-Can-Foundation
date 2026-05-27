const express = require("express");
const bodyParser = require("body-parser");
const sql = require("mssql");
const path = require("path");

const app = express();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));


// SQL Server Configuration
const config = {
    user: "Pallavi",
    password: "Pallavi@24",
    server: "localhost",
    database: "SheCanFoundation",
    options: {
        trustServerCertificate: true
    }
};


// Connect Database
sql.connect(config)
.then(() => {
    console.log("Connected to SQL Server");
})
.catch(err => {
    console.log(err);
});

app.get("/", (req, res) => {
  res.sendFile(__dirname + "/public/login.html");
});

// Form Submit API
app.post("/submit", async (req, res) => {



    const { name, email, message } = req.body;

    try {

        await sql.query`
            INSERT INTO ContactForm (name, email, message)
            VALUES (${name}, ${email}, ${message})
        `;

        res.send(`
            <h2 style="text-align:center;
                       margin-top:50px;
                       color:green;
                       font-family:Arial;">
                Form Submitted Successfully
            </h2>
        `);

    } catch (err) {
        console.log(err);

        res.send("Database Error");
    }

});


// Server
app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});