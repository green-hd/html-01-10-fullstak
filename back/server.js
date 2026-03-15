const express = require("express");
    const BodyParser = require("body-parser");
    const cors = require("cors");
    const userService = require("./service/userService")
    const contatoService = require("./service/contatoService")

    const app = express();

    app.use(cors());

    app.use(BodyParser.urlencoded({extended: true}));
    app.use(express.urlencoded({extended: true}));
    app.use(express.json());

    app.get("/", async(req, res) => {
        res.status(200).send("Servidor Rodando");
    })

    // Rotas para usuarios

    app.post("/auth/new", async(req, res) => {
        console.log(req.body);

        if(!userService.findUserByEmail(req.body.userEmail)){
            userService.addUser(req.body);
            res.status(200).send("Usuário Cadastrado com Sucesso!");
        }else{
            res.status(400).send("Erro! Email já existe");
        }
    })

    app.post("/auth/login", async(req,res) => {
        console.log("Login: ", req.body);

        const token = await userService.login(req.body)

        console.log("Token: ",token)

        if(token){
            res.status(200).send(token)
        } else {
            res.status(401).send("Erro: Credenciais não conferem")
        }
    });

    //Rotas para contatos
    app.get("/contato", async(req, res) => {
        const contatos = contatoService.listContatos();

        res.status(200).json(contatos);
    })
    app.post("/contato", async(req, res) =>{
        const contato = contatoService.findContatoByEmail(req.body.email);
        if(!contato){
            contatoService.addContato(req.body)
            const contatos = contatoService.listContatos();
            res.status(200).json(contatos)
        }else{
            res.status(400).send("Erro! já existe um contato com este Emaiil")
        }

    });

    app.put("/contato", async(req, res) =>{
        const contato = contatoService.findContatoByEmail(req.body.email);
        if(contato){
            contatoService.updateContato(req.body)
            const contatos = contatoService.listContatos();
            res.status(200).json(contatos)
        }else{
            res.status(400).send("Erro! não existe um contato com este Emaiil")
        }

    });

    app.delete("/contato", async(req, res) =>{
        const contato = contatoService.findContatoByEmail(req.body.email);
        if(contato){
            contatoService.deleteContato(req.body)
            const contatos = contatoService.listContatos();
            res.status(200).json(contatos)
        }else{
            res.status(400).send("Erro! não existe um contato com este Emaiil")
        }


    });
    app.listen(8000, ()=> {
        console.log("Servidor rodando na porta 8000");
    })
