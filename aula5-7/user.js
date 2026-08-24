
//Document é a página toda
//Get = pegar
var users = JSON.parse( localStorage.getItem("users") )  || [];     //get é pegar e parse é transformar de texto para obj(vttor)
                                   
var loggeded =  JSON.parse( localStorage.getItem("loggeded") )  || {};

var Bemvindo = document.getElementById("Bemvindo"); 
if(Bemvindo && loggeded ) Bemvindo.innerHTML = "Olá " + loggeded.nome

var todosUsuarios = document.getElementById("todosUsuarios")
if(todosUsuarios)
    todosUsuarios.innerHTML = JSON.stringify(users,null,4)


var formR = document.getElementById("formRegister")                //Adicionando escutar o evento

 formR?.addEventListener("submit", (e) => {                       //e é o parâmetro do evento      // if(formR) = ? 

    e.preventDefault()                                           //Impede atualizar a tela

    let name = document.getElementById("idName").value
    let email = document.getElementById("idEmail").value
    let pass = document.getElementById("idPass").value
    let birth = document.getElementById("idDate").value


    const user = {
        nome: name,
        email: email,
        senha: pass,
        nascimento: birth
    }

    users.push(user)
    localStorage.setItem("users", JSON.stringify(users)) //string é texto
})


var users = JSON.parse( localStorage.getItem("users") )  || []; 

var formRlogin = document.getElementById("formLogin");

if(formRlogin) formRlogin.addEventListener("submit", (e) => {

    e.preventDefault(); 


    let email = document.getElementById("iloginEmail").value;
    let pass = document.getElementById("iloginPass").value;

    let user = users.find(u => {
        return u.email == email              //comparação - se for verdadeiro irá retornar
    
    })

    if(! user){                         // ! not usuário
        console.log("usuário não encontrado")
        return
    }                 


    if(user.senha == pass){
        console.log("usuário logado")
        localStorage.setItem("loggeded", JSON.stringify(user))
        window.location.href = "painel.html"



    }else{
        console.log("senha inválida")
    }
        
    
})


    


    