const app = require("./app");


const PORT = 5000;


app.listen(PORT, () => {
    console.log("DATABASE:", process.env.DATABASE_URL);

    console.log(
        `Server running on ${PORT}`
    );

});