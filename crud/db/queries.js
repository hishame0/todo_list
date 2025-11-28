const db = require("./index.js");

const find = async () => {
    const rows = await db.query("SELECT * FROM user");
    return rows;
};

const findById = async (id) => {
    const rows = await db.query("SELECT * FROM user WHERE id = ?",[id]);
    return rows[0];
}

const create = async (email,password,name,firstname) => {
    const rows = await db.query("INSERT INTO user (email,password,name,firstname) VALUES (?,?,?,?)",[email,password,name,firstname]);
    return rows;
}

const update = async (title,description,due_time,/*status,*/user_id) => {
    const rows = await db.query("INSERT INTO todo (title,description,due_time,user_id) VALUES (?,?,?,?)",[title,description,due_time,user_id]);
    return rows;
}

const deletes = async (id/*title,description,due_time,status,user_id*/) => {
   // const rows = await db.query("DELETE FROM todo WHERE title = ? AND description = ? AND due_time = ? AND status = ? AND user_id = ? LIMIT 1",[title,description,due_time,status,user_id]);
    const rows = await db.query("DELETE FROM todo WHERE id = ?",[id]);
    return rows;
}

const verif = async (email,password) => {
    const rows = await db.query("SELECT * FROM user WHERE email= ? AND password = ?",[email,password]);
    return rows;
}

const getData = async (id) => {
    const rows = await db.query("SELECT * FROM todo WHERE user_id = ?",[id]);
    return rows;
}

const toDo = async (id) => {
    const rows = await db.query(`UPDATE todo SET status = ? WHERE id = ?`,["todo",id]);
    return rows;
}

const inProgress = async (id) => {
    const rows = await db.query('UPDATE todo SET status = ? WHERE id = ?',["in_progress",id]);
    return rows;
}

module.exports = {find,findById,create,update,deletes,verif,getData,toDo,inProgress};