const fs = require("fs");
const path = require("path");

let contatos = [];

const filepath = path.resolve("db/", "contatos.json");

// Função que sala a lista de usuário na pasta
const saveContatosToFile = () => {
    fs.writeFile(filepath, JSON.stringify(contatos, null, 2), (err) => {
        if (err){
            console.error("Erro ao Salvar contatos no arquivo:", err);
        } else{
            console.log("Contatos Salvos com sucesso")
        }
    })
}

const loadContatosFromFile = () => {
    if(fs.existsSync(filepath)){
        fs.readFile(filepath, 'utf-8',(err, data) => {
            if(err){
                console.error("Erro ao ler o arquivo de contatos", err);
            } else if (data.trim() === ""){
                contatos = [];
                console.log("Arquivo de contatos está vazios")
            } else{
                try{
                    contatos = JSON.parse(data);
                    console.log("Contatos carregados com sucesso")
                } catch (parseError) {
                    console.error("erro ao interpretar o JSON", parseError);
                }
            }
        })
    }
}

const addContato = (value) => {
    const contato = {
        nome : value.nome,
        email : value.email,
        telefone : value.telefone,
    }

    contatos.push(contato);
    saveContatosToFile();
    console.log("Contato Cadastrado: ", contato);
    return contato
}

const findContatoByEmail = (email) =>{
    return contatos.find(contato => contato.email === email) || null;
}

const updateContato = (value) => {
    const contato = findContatoByEmail(value.email);
    if(contato){
        contato.nome = value.nome;
        contato.telefone = value.telefone;
        contato.email = value.email;

        saveContatosToFile();
        console.log("Contatos atualizado: ", contato);
        
        return contato;
    } else{
        return null;
    }
}

const deleteContato = (email) => {
    const index = contatos.findIndex(contato => contato.email === email);

    if(index !== -1){
        contatos.splice(index, 1); //remove o contato da lista
        saveContatosToFile();
        console.log("Contato Deletado:");
        return true;
    }else{
        return false;
    }
}
//Função que devolve a lista de contatos
const listContatos = () => {
    return contatos;
}

// Carrega os contatos salvos no arquivo ao iniciar
loadContatosFromFile();


// Exportamos as funçoes para poder utilizar nos outros módulos
exports.findContatoByEmail = findContatoByEmail;
exports.addContato = addContato;
exports.updateContato = updateContato;
exports.deleteContato = deleteContato;
exports.listContatos = listContatos;