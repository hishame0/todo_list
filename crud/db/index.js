const mysql = require("mysql2/promise");

// let pool = mysql.createPool({
//     port: process.env.MYSQL_PORT,
//     password: process.env.MYSQL_PASSWORD,
//     host: process.env.MYSQL_HOST,
//     database: process.env.MYSQL_DATABASE_NAME,
//     user: process.env.MYSQL_USER,
// });

//const connectToDatabase = async () => {
//     console.log(pool);
//     try {
//         const conn = await pool.promise().getConnection();
//         console.log("connection to database !");
//         conn.release();
//     } catch (error) {
//         console.log("database connection error");
//         console.log(error);
//         throw error;
//     }
// };

console.log(process.env.MYSQL_HOST);
const pool = mysql.createPool({
    port: process.env.MYSQL_PORT,
    password: process.env.MYSQL_PASSWORD,
    host: process.env.MYSQL_HOST,
    database: process.env.MYSQL_DATABASE,
    user: process.env.MYSQL_USER,    
});



module.exports=pool;


//module.exports = {
//    connectToDatabase,
    // pool,
   // db: pool.promise()
//};
