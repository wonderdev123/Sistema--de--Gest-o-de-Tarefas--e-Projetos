let projetos = JSON.parse(localStorage.getItem("projetos")) || [];
let projetoAtual = 0;

/* CRIAR PROJETO INICIAL */
if(projetos.length === 0){
    projetos.push({
        nome:"Meu Projeto",
        tarefas:[]
    });
}

/* SALVAR */
function salvar(){
    localStorage.setItem("projetos", JSON.stringify(projetos));
    renderizarProjetos();
    renderizar();
}

/* CRIAR PROJETO */
function criarProjeto(){

    let nome = document.getElementById("nomeProjeto").value;
    if(!nome) return;

    projetos.push({
        nome,
        tarefas:[]
    });

    projetoAtual = projetos.length - 1;

    salvar();
}

/* SELECIONAR PROJETO */
function selecionarProjeto(i){
    projetoAtual = i;
    renderizar();
}

/* ADICIONAR TAREFA */
function adicionarTarefa(){

    let texto = document.getElementById("tarefa").value;
    let data = document.getElementById("data").value;
    let prioridade = document.getElementById("prioridade").value;

    if(!texto) return;

    projetos[projetoAtual].tarefas.push({
        id:Date.now(),
        texto,
        data,
        prioridade,
        status:"pendente"
    });

    salvar();
}

/* MOVER TAREFA */
function mover(id,status){

    projetos[projetoAtual].tarefas.forEach(t=>{
        if(t.id === id){
            t.status = status;
        }
    });

    salvar();
}

/* APAGAR TAREFA */
function apagar(id){

    projetos[projetoAtual].tarefas =
    projetos[projetoAtual].tarefas.filter(t => t.id !== id);

    salvar();
}

/* RENDER PROJETOS */
function renderizarProjetos(){

    let div = document.getElementById("listaProjetos");
    div.innerHTML = "";

    projetos.forEach((p,i)=>{

        let btn = document.createElement("button");
        btn.innerText = "📁 " + p.nome;
        btn.onclick = ()=> selecionarProjeto(i);

        div.appendChild(btn);
    });
}

/* PROGRESSO */
function atualizarProgresso(){

    let tarefas = projetos[projetoAtual]?.tarefas || [];

    let total = tarefas.length;
    let concluidas = tarefas.filter(t => t.status === "concluido").length;

    let percent = total ? (concluidas / total) * 100 : 0;

    document.getElementById("barraProgresso").style.width = percent + "%";

    let restantes = total - concluidas;

    document.getElementById("textoProgresso").innerText =
        `${percent.toFixed(0)}% concluído — ${restantes} restantes`;
}

/* RENDER */
function renderizar(){

    ["pendente","andamento","concluido"].forEach(c=>{
        document.getElementById(c).innerHTML = "";
    });

    let tarefas = projetos[projetoAtual]?.tarefas || [];

    let busca = document.getElementById("busca")?.value || "";

    tarefas
    .filter(t => t.texto.toLowerCase().includes(busca.toLowerCase()))
    .forEach(t=>{

        let div = document.createElement("div");
        div.className = "tarefa";

        div.innerHTML = `
            <b>${t.texto}</b><br>
            <small>${t.data || ""} | ${t.prioridade}</small><br>

            <button onclick="mover(${t.id},'pendente')">P</button>
            <button onclick="mover(${t.id},'andamento')">A</button>
            <button onclick="mover(${t.id},'concluido')">C</button>
            <button onclick="apagar(${t.id})">🗑</button>
        `;

        document.getElementById(t.status).appendChild(div);
    });

    atualizarProgresso();
}

renderizarProjetos();
renderizar();