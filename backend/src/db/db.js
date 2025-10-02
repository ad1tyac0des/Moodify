const mongoose = require("mongoose");

function connectToDB() {
    mongoose
        .connect(process.env.MONGODB_URL)
        .then(() => console.log("Connected to DB!"))
        .catch((error) => console.log("Error Conneting to DB" + error));
}

module.exports = connectToDB;
