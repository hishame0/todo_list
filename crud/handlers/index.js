const {find,findById,create,update,deletes,verif,getData,toDo, inProgress} = require("../db/queries.js");
const getAllUser = async (req,res) => {
    try{
        const products = await find();
        return res.status(200).json({products});

    }catch (error){
        console.log(error);
        console.error(error);
        res.status(500).json({message:"error occured"});
        
    }
};
const getUser = async (req,res) => {
    const id = req.params.id;
    try{
        const products = await findById(id);
        return res.status(200).json({products});
    }catch (error){
        console.log(error)
        console.error(error);
        res.status(500).json({message:"error occured"});
    }
};
const createUser = async (req,res) => {
    try{
        const {email,password,name,firstname} = req.body;
        const product = await create(email,password,name,firstname);
        //return res.status(200).json({product});
        res.redirect("/");
    }catch (error){
        console.log(error);
        console.error(error);
        res.status(500).json({message:"error occured"});
    }
};




const updateUser = async (req,res) => {
    try{
        const {title,description,due_time,/*status,*/user_id} = req.body;
        const product = await update(title,description,due_time,/*status,*/user_id);
        return res.status(200).json({product});
    }catch (error){
        console.log(error);
        console.error(error);
        res.status(500).json({message:"error occured"});
    }
};

const deleteUser = async (req,res) => {
    try{
        //const {title,description,due_time,status,user_id} = req.body;
        const {id} = req.body;//
        //const product = await deletes(title,description,due_time,status,user_id);
        const product = await deletes(id);//
        return res.status(200).json({product});
    }catch (error){
        console.log(error);
        console.error(error);
        res.status(500).json({message:"error occured"});
    }
};

/////////////////////////////////////////////////
const path = require("path");

const home = async (req,res) => {
    try{
        res.sendFile(path.join(__dirname,"../public/home.html"));
    }catch (error){
        console.log(error);
        console.error(error);
        res.status(500).json({message:"error occured"});
    }    
};
///////////////////////////////////////////

const register = async (req,res) => {
    try{
        res.sendFile(path.join(__dirname,"../public/register.html"));
    }catch (error){
        console.log(error);
        console.error(error);
        res.status(500).json({message:"error occured"});
    }   
};
/////////////////////////////////////////////

const login = async (req,res) => {
    try{
        res.sendFile(path.join(__dirname,"../public/login.html"));
    }catch (error){
        console.log(error);
        console.error(error);
        res.status(500).json({message:"error occured"});
    }   
};
///////////////////////////////////////////////
const verifUser = async (req,res) => {
    try{
        const {email,password} = req.body;
        const products = await verif(email,password); 
        console.log(products[0].length);
        //console.log(products[0][0]["id"]);
        //vérification de l'existence de l'utilisateur 
        //faire une coondition pour renvoyer la page a l'utilisateur et rester sur la page login sin condition non vérifié
        //return res.status(200).json({products});
        //const id = products[0][0]["id"];
        if(products[0].length >= 1){
            const id = products[0][0]["id"];
            res.redirect(`/user/${id}`);
        }else{
            //res.sendFile(path.join(__dirname,"../public/login.html"));
            res.redirect("/login")
        }
    }catch (error){
        console.log(error);
        console.error(error);
        res.status(500).json({message:"error occured"});
    }   
};
const user = async (req,res) => {
    try{
        res.sendFile(path.join(__dirname,"../public/user.html"));
        console.log(req.params.id,"eeeeeeeeee");
        const id = req.params.id;
        const product = await getData(id); 
        console.log(product[0][0]);
    }catch (error){
        console.log(error);
        console.error(error);
        res.status(500).json({message:"error occured"});
    }   
};
const api = async (req, res) => {
    try {
        const id = req.params.id;
        const product = await getData(id);
        console.log(product,"eeeooooooeoooooo");//
        res.json(product); // renvoie les données en JSON
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Erreur serveur" });
    }
};

const changeTodo = async (req, res) => {
    try {
        const id = req.params.id;
        const product = await toDo(id);
        console.log(product,"eeeooooooeoooooo");//
        res.json(product); // renvoie les données en JSON
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Erreur serveur" });
    }
};

const changeProgress = async (req, res) => {
    try {
        const id = req.params.id;
        const product = await inProgress(id);
        console.log(product,"eeeooooooeoooooo");//
        res.json(product); // renvoie les données en JSON
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Erreur serveur" });
    }
};

module.exports = {
    getAllUser,
    getUser,
    createUser,
    updateUser,
    deleteUser,
    verifUser,
    home,
    register,
    login,
    user,
    api,
    changeTodo,
    changeProgress
};