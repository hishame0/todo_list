require("dotenv").config();  

const express = require("express");
const router = require("./routes/index.js");
const app = express();
const PORT = process.env.PORT || 5000;





app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/", router);
app.use(express.static("public"));


const pool  = require("./db/index.js");


const db = pool;


app.listen(PORT, () => {
      console.log("server is listening on port", PORT)});

// Connexion SQL puis démarrage du serveur
// connectToDatabase()
//   .then(() => {
//     app.listen(PORT, () => {
//       console.log("server is listening on port", PORT);
//     });
//   })
//   .catch(err => {
//     console.log("error occurred with SQL connection:", err);
//     process.exit(1);
//   });


app.use("/bug",async () => {
  const sql = "SELECT * FROM user where id = ?"
  const [result] = await db.query(sql,[1]);
  console.log(result);

});