const app = require("./app");

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {

    console.log("");

    console.log("==============================");

    console.log("VibeLK Backend Running");

    console.log("Port:", PORT);

    console.log("==============================");

});