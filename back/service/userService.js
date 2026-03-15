const fs = require("fs");
const path = require("path");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

let users = [];

const filepath = path.resolve("db/", "users.json");

//Chave Secreta para assinar o JWT
const secretKey = "@ads_senai_sesi_2024";


// Função que sala a lista de usuário na pasta
const saveUserToFile = () => {
    fs.writeFile(filepath, JSON.stringify(users, null, 2), (err) => {
        if (err){
            console.error("Erro ao Salvar usuário no arquivo:", err);
        } else{
            console.log("Usuários Salvos com sucesso")
        }
    })
}
// Função que carrega os usuários salvos na pasta

const login = async (value) => {
    const user = findUserByEmail(value.userEmail);

    console.log("usuario: ", user)

    if(user){
        const isPasswordValid = await bcrypt.compare(
            value.password,
            user.password
        );



        if(isPasswordValid){
            const token = jwt.sign(
                {userEmail: user.userEmail , userName: user.userName},
                 secretKey,
                 {expiresIn: "1h"}
            );


            return token;
        } else{
            return null;
        }
    }else{
        return null;
    }
}

const loadUsersFromFile = () => {
    if(fs.existsSync(filepath)){
        fs.readFile(filepath, 'utf-8',(err, data) => {
            if(err){
                console.error("Erro ao ler o arquivo de usuário", err);
            } else if (data.trim() === ""){
                users = [];
                console.log("Arquivo de usuários está vazios")
            } else{
                try{
                    users = JSON.parse(data);
                    console.log("Usuário carregados com sucesso")
                } catch (parseError) {
                    console.error("erro ao interpretar o JSON", parseError);
                }
            }
        })
    }
}



//Função que procura usuário pelo e-mail
const findUserByEmail = (value) => {
    return users.find(user => user.userEmail === value) || null;
}

//Função que cadastra um novo usuário
const  addUser = async (value) => {
    const hashedPassword = await bcrypt.hash(value.password, 10);





    const user = {
        userName : value.userName,
        userEmail : value.userEmail,
        password : hashedPassword,
    }

    users.push(user);

    saveUserToFile();
    console.log("Usuario Cadastrado", user);
    return user;
}

loadUsersFromFile();

exports.findUserByEmail = findUserByEmail;
exports.addUser = addUser;
exports.login = login;  