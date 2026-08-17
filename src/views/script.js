const formularioTarefa = document.getElementById("formulario-tarefa");
const listaTarefas = document.getElementById("lista-tarefas");
const campoTitulo = document.getElementById("titulo-tarefa");
const campoDescricao = document.getElementById("descricao-tarefa");
const campoIdTarefa = document.getElementById("id-tarefa");
const botaoCancelar = document.getElementById("botao-cancelar");
const botaoEnviar = document.getElementById("botao-enviar");


async function buscartarefa(){
    const response = await fetch("/tarefas")
        const dados = await response.json()
        let cardtarefas = document.createElement("div")
        for(let i = 0;i< dados.tarefas.length;i++){
            const card = document.createElement("div")
            const id = dados.tarefas[i].id
            card.id=`card-${id}`
            card.innerHTML=`
            <p>------------------------------</p>
            <h3 id="id-tarefa">ID:${id}</h3>
            <h1 id="titulo-meu">${dados.tarefas[i].titulo}</h1>
            <p id="desc">${dados.tarefas[i].descricao}</p>
            <button  class="botao-editar" onclick="Delete(${id})"> Excluir</button>
            <button  class="botao-excluir" onclick="UPDATE(${id})"> Editar</button>
            `
            cardtarefas.appendChild(card)
        }
        listaTarefas.innerHTML= ``
        listaTarefas.appendChild(cardtarefas)
}
async function Criartarefa(){
    const dados = {}
    formularioTarefa.addEventListener('submit',async (e)=>{
        e.preventDefault()
        dados.titulo = campoTitulo.value
        dados.descricao = campoDescricao.value
        dados.feito = 0
        console.log(dados.titulo)
        const response = await fetch("/tarefas",{
            method:'POST',
            headers:{'Content-Type': 'application/json'},
            body:JSON.stringify({"titulo": dados.titulo,"descricao":dados.descricao,"feito":dados.feito},)
        })
    })
    location.reload()
    alert("Criou tarefa")

    buscartarefa()
    
}
async function Delete(ID) {
    console.log("id",ID)   
    const response = await fetch(`/tarefas/${ID}`,{
        method: "DELETE"
    })
    const dados = await response.json()
    console.log(dados)
    location.reload()

    
}
    async function UPDATE(ID) {
        const card = document.getElementById(`card-${ID}`);
        const titulo = await document.getElementById('titulo-meu')
        const desc =  await document.getElementById("desc")
         card.innerHTML=`
        --------------------------------------------------
        <h3 id="id-tarefa">ID:${ID}</h3>      
        <input id="new-titulo" type="text" value="${titulo.innerHTML}"/>
        <input id="new-desc" type="text" value="${desc.innerText}"/>
        <button  class="botao-editar" onclick="dados(${ID})"> Salvar</button>
        `
        
        console.log("teste")   
    }
    async function dados(ID) {
             const newtitulo = document.getElementById("new-titulo").value
            const newdesc = document.getElementById("new-desc").value
            const feito = 1
            const response = await fetch(`/tarefas/${ID}`,{
                method:"PUT",
                headers:{'Content-Type': 'application/json'},
                body:JSON.stringify({"titulo": newtitulo,"descricao":newdesc,"feito":feito},)
            })
            const data = await response.json()
            alert("dados atualizados")
            location.reload()
        }


buscartarefa()


