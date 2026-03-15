//função que faz a leitura do token
function getToken(){
    const token = localStorage.getItem("authToken");
    if(token){
        return token;
    }else{
        return null;
    }
}

//função que remove o token do localStorage
function removeToken(){
    localStorage.removeItem("authToken");
}

function isTokenValid(){
    const token = getToken();

    if(!token){
        console.log("nenhum token encontrado");
        return false
    }
    const decodedToken = jwt_decode(token);
    const currentTime = Math.floor(Date.now()/1000);

    if (decodedToken.exp < currentTime){
        console.log("Toke Expirou");
        return false
    }
    console.log("Token é valido!")
    return true
}

//Função que inicializa o sistema
if(isTokenValid()){
    const token = getToken();
    const decoded = jwt_decode(token);
    const userName = document.getElementById("user-name");
    const userEmail = document.getElementById("user-email");
    userName.innerHTML = decoded.userName;
    userEmail.innerHTML = decoded.userEmail;
}else{
    const userName = document.getElementById("user-name");
    const userLogout = document.getElementById("user-logout")
    userLogout.style = "display:none;";
    userName.style = "font-size: 2em;";
    userName.innerHTML = "Usúario não autenticado... Saindo em... 3..2..1";

    setTimeout(function(){
        window.location.href = "/front";
    }, 3000);
}

document.getElementById("user-logout").
    addEventListener("click", function(){
        removeToken();
        window.location.href = "/front"
    })
