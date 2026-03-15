let editando = null;

// Refatorar função para enviar os dados para o back-end
document.getElementById("btn-salvar").addEventListener("click", async function(){
    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;
    const telefone = document.getElementById("telefone").value;

    if(nome === "" || email === "" || telefone === ""){
        alert("Preencha todos os campos");
        return;
    } else{
        if(editando !== null){

            const response = await fetch("http://localhost:8000/contato",{
                method:"PUT",
                headers:{
                    "Content-Type":"application/json",
                },
                body : JSON.stringify({nome,email,telefone})
            });

            if(response.status == 200){
                editando.children[0].textContent = nome;
                editando.children[1].textContent = email;
                editando.children[2].textContent = telefone;
            } else{
                const errorMessage = await response.text();
                alert("Erro: "+errorMessage); 
            }
        }else{
            const response = await fetch("http://localhost:8000/contato",{
                method:"POST",
                headers:{
                    "Content-Type":"application/json",
                },
                body : JSON.stringify({nome,email,telefone})
            });

            if(response.status == 200){
                adicionarLinhaTabela(nome, email, telefone);
            } else{
                const errorMessage = await response.text();
                alert("Erro: "+errorMessage); 
            }
        }


        limparformulario();
    }

})

function adicionarLinhaTabela(nome, email, telefone){
    const CorpoTabela = document.getElementById("tabela-contato");
    const novalinha = document.createElement("tr");

    novalinha.innerHTML = `
        <td>${nome}</td>
        <td>${email}</td>
        <td>${telefone}</td>
        <td>
            <button class="btn-acao btn-editar">Editar</button>
            <button class="btn-acao btn-excluir">Excluir</button>
        </td>    
    `
    novalinha.querySelector(".btn-editar").addEventListener("click", function(){
        editarRegistro(novalinha);
    });
    novalinha.querySelector(".btn-excluir").addEventListener("click", function(){
        excluirRegistros(novalinha);
    });

    CorpoTabela.appendChild(novalinha);
}

function limparformulario(){
    document.getElementById("nome").value = "";
    document.getElementById("email").value = "";
    document.getElementById("telefone").value = "";
}

function excluirRegistros(linha){
    if(confirm("Tem certeza que deseja excluir esta linha?")){
        linha.remove();
    }
}


function editarRegistro(linha){
    document.getElementById("nome").value = linha.children[0].textContent;
    document.getElementById("email").value = linha.children[1].textContent;
    document.getElementById("telefone").value = linha.children[2].textContent;

    editando = linha;
}


// Refatoração - Acessar o Back End
 async function  getContatos(){
    const response = await fetch("http://localhost:8000/contato",{
        method:"get",
        headers:{
            "Content-Type":"application/json",
        },

    });

    if(response.status == 200){
        const data = await response.json();

        for(contato of data){
            adicionarLinhaTabela(contato.nome , contato.email , contato.telefone);
        }

        console.log("Sucesso: ",response);
    }else{
        console.log("Erro: ", response);
    }
}

getContatos();