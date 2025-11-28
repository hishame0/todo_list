const { getAllUser, getUser, createUser, updateUser, deleteUser, verifUser, home, register, login, user, api, changeTodo, changeProgress } = require("../handlers");
const express =  require("express");
const router = express.Router();

//test
router.get("/test/",getAllUser);
router.get("/test/:id",getUser);
router.post("/test/create",createUser); 
router.put("/test/update/:id",updateUser);
router.delete("/test/delete/:id",deleteUser);

router.put("/test/todo/:id", changeTodo);
router.put("/test/progress/:id",changeProgress);

// // // // // // // // // // // // // // 


router.post("/test/verif",verifUser);

router.get("/",home);
router.get("/register",register);
router.get("/login",login);
router.get("/user/:id",user);
router.get("/api/user/:id",api)

module.exports = router;