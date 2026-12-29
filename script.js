// Coloque aqui o link do Instagram da empresa para exibir o botão
const INSTAGRAM = "";
const $ = id => document.getElementById(id);
const servicos = [
 ["Sites","Desenvolvimento de sites","Páginas rápidas e responsivas, com identidade própria e contato fácil.",["Visual com a cara da marca","Funciona no celular e no computador","Botões de contato e orçamento"]],
 ["Design","Design e experiências digitais","Interfaces bonitas e claras, com animações que ajudam o visitante a se encontrar.",["Cores, fontes e logo","Protótipo das telas","Efeitos Liquid Glass"]],
 ["Sistemas","Sistemas personalizados","Painéis e cadastros feitos para o jeito que a sua empresa trabalha.",["Cadastro de clientes","Controle de pedidos","Painel administrativo"]],
 ["Automações","Automações inteligentes","Ferramentas conectadas para reduzir tarefas repetitivas.",["Chega um novo contato","Os dados são registrados","A equipe recebe um aviso"]]
];
const passos = [["Conversa","Entendemos seu negócio, seu público e seu objetivo."],["Design","Desenhamos o visual e você aprova antes do código."],["Desenvolvimento","Transformamos o design em um site ou sistema funcionando."],["Testes","Conferimos telas, links, formulários e velocidade."],["No ar","Publicamos e mostramos como usar."]];
function botao(pai,nome,acao){const b=document.createElement("button");b.textContent=nome;b.setAttribute("aria-pressed","false");b.onclick=()=>acao(b);$(pai).append(b);return b}
if($("abas")){
var abas = servicos.map((s,i)=>botao("abas",s[0],()=>mostrar(i)));
var mostrar=function(i){
 abas.forEach((b,n)=>b.setAttribute("aria-pressed",n===i));
 $("titulo").textContent=servicos[i][1];$("texto").textContent=servicos[i][2];
 $("demo").replaceChildren(...servicos[i][3].map(t=>{const e=document.createElement("i");e.textContent=t;return e}));
}
mostrar(+location.hash.slice(1) || 0);
}
if($("etapa")){
function passo(){const p=passos[$("etapa").value];$("pt").textContent=p[0];$("pp").textContent=p[1]}
$("etapa").oninput=passo;passo();
}
if($("opcoes")){
const escolhas=new Set();
function mensagem(){$("msg").value="Olá, Morpheus! "+(escolhas.size?"Tenho interesse em: "+[...escolhas].join(", ")+".":"Quero conversar sobre um projeto.")}
servicos.forEach(s=>botao("opcoes",s[0],b=>{const on=!escolhas.has(s[0]);on?escolhas.add(s[0]):escolhas.delete(s[0]);b.setAttribute("aria-pressed",on);mensagem()}));
$("copiar").onclick=async()=>{
 try{await navigator.clipboard.writeText($("msg").value);$("aviso").textContent="Mensagem copiada."}
 catch(e){$("msg").select();$("aviso").textContent="Texto selecionado. Copie manualmente."}
};
if(INSTAGRAM){$("insta").href=INSTAGRAM;$("insta").hidden=false}
mensagem();
}
document.querySelectorAll(".vidro").forEach(c=>c.onpointermove=e=>{const r=c.getBoundingClientRect();c.style.setProperty("--x",e.clientX-r.left+"px");c.style.setProperty("--y",e.clientY-r.top+"px")});
