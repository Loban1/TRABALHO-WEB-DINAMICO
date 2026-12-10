// Mini banco de dados local (eu inventei)
const LOCAIS = [
    "Três Lagoas, Brasil", "São Paulo, Brasil", "Curitiba, Brasil", "Recife, Brasil",
    "Lisboa, Portugal", "Berlim, Alemanha", "Munique, Alemanha", "Londres, Inglaterra",
    "Dublin, Irlanda", "Toronto, Canadá", "Austin, EUA", "Buenos Aires, Argentina",
    "Tóquio, Japão", "Seul, Coreia do Sul", "Oslo, Noruega"
]

// bio de cada usuário (número = id). Vazio = usa a frase que vem da API
const BIOS = {
    1: "living off coffee, gossip and unnecessary comments ☕ professional procrastinator, occasional internet ghost if I didn't reply, I probably fell asleep (┬┬﹏┬┬)",
    2: "he/him 🧪⚗️ | the one who knocks 🚬 say my name… or just call me your favorite chemist 💀💚",
    3: "ela/dela 💍🙇‍♀️🦇 portuguesa de coração 🇵🇹🖤",
    4: "cosplayer profissional & side quest enjoyer ✨ twitch.tv/Kattricia 💜 contato.karianne@gmail.com",
    5: "Draco dormiens nunquam titillandus would u drink tea at 2am?🦉",
    6: "Católico Apostólico Romano ✝️☦️ Ave Christus Rex 👑⚔️ Iremos retomar Jerusalém 🏰 História UFMS",
    7: "Apaixonado pelo Sociedade Esportiva Palmeiras💚🐷",
    8: "er/ihm 🇩🇪🏎️ | Data Engineer für @BMW 💻",
    9: "she/her | tabletop RPGs & late-night WoW sessions ⚔️💜🏹",
    10: "i like potato."
}

// capa de cada usuário 
const CAPAS = {
    1: "https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExMGhiZmVsbWRwMTQ3c2pzaDZzdzUxeWZxMDliZHI2YWhicXNycHBoZSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/5xtDarEGZkFhKeh0iXu/giphy.gif",
    2: "https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExMGI1NXFvaXN2cmM3dm1hN2xtYWE3OTdweW1vMWZxdGwxNTh1eHpuNiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/sxEggd8YnG7JBq6oZS/giphy.gif",
    3: "https://i.pinimg.com/736x/fa/35/de/fa35dedf48e54b7a79b7d55d9ee44372.jpg",
    4: "https://media3.giphy.com/media/v1.Y2lkPTc5MGI3NjExeDJobDlib2NubTI2YXc0c3k3aHl3ajd6OXNqN2xwdzhjOGRsMXR5ayZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/6lTw2pFYHozAmdIWHK/giphy.gif",
    5: "https://i.pinimg.com/1200x/94/85/fd/9485fd2a91a29500f9561ff48047f078.jpg",
    6: "https://media3.giphy.com/media/v1.Y2lkPTc5MGI3NjExcTQ3cmF0c3B4cWF3bjFwODg2bTdreW9tanVuZmE2bWhmd2Yxc3NjYSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/a7YkCPDPy5mE1e2NUR/giphy.gif",
    7: "https://i.pinimg.com/1200x/76/a5/f9/76a5f997f03f8bc4ed27d4005db4eaac.jpg",
    8: "https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExZ2h2N215emJ5bGs0cGNybWFtcWpsdGp2Y3RpYTgzOWdvbXB4d3luZSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/zEHqdhFz4Pk5aanxMS/giphy.gif",
    9: "https://media3.giphy.com/media/v1.Y2lkPTc5MGI3NjExb3NqMXVvbWp5bHFoYXY2a3lvY3hhdW9qMXQwbXc2bHExYXFiM3ZoMiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/QmKD87Y245tuMMvD7T/giphy.gif",
    10: "https://i.pinimg.com/1200x/17/2f/a8/172fa8dd96d6e13f4b1825594034ec78.jpg"
}
const BASE_URL = "https://jsonplaceholder.typicode.com"

let todosPosts = []
let todosUsuarios = []
let totais = { posts: 0, comments: 0, users: 0 }
let locaisUsuarios = {}
let abaAtual = "posts" // aba do perfil: "posts" ou "comentou"
const IMAGENS = {
    capa: "https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExbTV4OXBpa2N6dzhlYWo0NmV3dDNnNmZ2amJrdDBoYWdqb29tY3IwZCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/su2MUVi7oilLgO71V0/giphy.gif",
    perfil: "https://i.pinimg.com/736x/5d/96/39/5d96399d6d190dfff79bc6619fb9edd1.jpg",
    usuarios: {
        1: "https://i.pinimg.com/736x/12/41/16/124116cdda68c2ceca19cdd43773a8b9.jpg",
        2: "https://i.pinimg.com/736x/9f/1d/c6/9f1dc6e7460c652eeecaaeba60f5403a.jpg",
        3: "https://i.pinimg.com/736x/7d/14/b1/7d14b13e338119a452c929cdd1728fe5.jpg",
        4: "https://i.pinimg.com/1200x/17/fc/db/17fcdba22a86981b9d23b974e70b04fc.jpg",
        5: "https://i.pinimg.com/736x/80/fc/fa/80fcfaa1b9ded12975443ee1f4bb829e.jpg",
        6: "https://i.pinimg.com/736x/7f/8b/09/7f8b0952c7e0870eec4b1ab98305247d.jpg",
        7: "https://i.pinimg.com/1200x/33/88/3b/33883bad732e9f2231092d28575bf723.jpg",
        8: "https://i.pinimg.com/736x/ba/02/5b/ba025bfc3b96dbdfb2ddd1a7b530c7e9.jpg",
        9: "https://i.pinimg.com/736x/bc/66/07/bc66078a0e66188286fe8ef8172a6285.jpg",
        10: "https://i.pinimg.com/1200x/f0/f7/08/f0f708a7e71da3c4a9a48307161df3ee.jpg",
        11: "https://i.pinimg.com/736x/5d/96/39/5d96399d6d190dfff79bc6619fb9edd1.jpg"
    }
};

// ---------- 1. BUSCAR OS DADOS 
async function buscarRecurso(recurso) {
    let resposta

    try {
        resposta = await fetch(`${BASE_URL}/${recurso}`)
    } catch (erro) {
        throw new Error(`Sem conexão ao buscar ${recurso}`)
    }

    if (!resposta.ok) {
        throw new Error(`Erro HTTP ${resposta.status} ao buscar ${recurso}`)
    }

    return await resposta.json()
}
//retirado de um comentario buscado na API -- problema: nao sei quem comentou
// { postId: 1, id: 1, name: "id labore ex...", email: "Eliseo@gardner.biz", body: "laudantium enim..." }

// usa o que já está salvo no localStorage se não tiver, faz a requisição
async function carregarRecurso(recurso) {
    const chave = "dados_" + recurso
    const salvo = localStorage.getItem(chave)

    if (salvo) {
        return JSON.parse(salvo)
    }

    const dados = await buscarRecurso(recurso)
    localStorage.setItem(chave, JSON.stringify(dados))
    return dados
}

async function carregarDados() {
    const recursos = ["posts", "users", "comments"]

    // allSettled espera as 3 terminarem, mesmo que alguma falhe
    const resultados = await Promise.allSettled(recursos.map(carregarRecurso))

    const dados = { posts: [], 
        users: [], 
        comments: [] }

    const erros = []

    resultados.forEach((resultado, i) => {
        const recurso = recursos[i]

        if (resultado.status === "fulfilled") {
            dados[recurso] = resultado.value
        } else {
            console.log(`Erro em ${recurso}:`, resultado.reason)
            erros.push({ recurso, mensagem: resultado.reason.message })
        }
    })

    return { dados, erros }
}

// ---------- 2. CONECTAR OS RESOURCES (map) 
//algoritmo fisher-yattes
function embaralhar(lista) {
    const copia = [...lista]

    for (let i = copia.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1))

        ;[copia[i], copia[j]] = [copia[j], copia[i]]
    }

    return copia
}

// a ordem fica no sessionStorage
// nova ordem se abreir dnv o navegador
function obterOrdemPosts(posts) {
    let ids = JSON.parse(sessionStorage.getItem("ordemPosts"))

    if (!ids) {
        ids = embaralhar(posts).map(post => post.id)
        sessionStorage.setItem("ordemPosts", JSON.stringify(ids))
    }

    return [...posts].sort((a, b) => ids.indexOf(a.id) - ids.indexOf(b.id))
}

const USUARIO_INDISPONIVEL = { id: 0, name: "Usuário indisponível", username: "indisponivel", email: "" }

// sorteia quem fez cada comentário e salva, para o perfil não mudar no F5
function sortearComentaristas(comments, users) {
    const salvos = JSON.parse(localStorage.getItem("comentaristas")) || {}

    if (users.length > 0) {
        comments.forEach(comentario => {
            if (!salvos[comentario.id]) {
                salvos[comentario.id] = users[Math.floor(Math.random() * users.length)].id
            }
        })
        localStorage.setItem("comentaristas", JSON.stringify(salvos))
    }

    return salvos
}

// cada usuario recebe um local do mini banco, sem repeticao
function sortearLocais(users) {
    const salvos = JSON.parse(localStorage.getItem("locaisUsuarios")) || {}
    const livres = embaralhar(LOCAIS.filter(local => !Object.values(salvos).includes(local)))

    users.forEach(usuario => {
        if (!salvos[usuario.id]) salvos[usuario.id] = livres.pop()
    })

    localStorage.setItem("locaisUsuarios", JSON.stringify(salvos))
    return salvos
}

function montarPosts({ posts, comments, users }) {
    const comentaristas = sortearComentaristas(comments, users)

    return posts.map(post => {
        const autor = users.find(usuario => usuario.id === post.userId) || USUARIO_INDISPONIVEL

        const comentarios = comments
            .filter(comentario => comentario.postId === post.id)
            .map(comentario => {
                const usuarioComentario =
                    users.find(usuario => usuario.id === comentaristas[comentario.id]) || USUARIO_INDISPONIVEL

                return { ...comentario, usuarioComentario }
            })

        return { ...post, autor, comentarios }
    })
}

// { userId: 1, id: 1, title: "...", body: "...",
//   autor: { id: 1, name: "Leanne Graham", username: "Bret", ... },
//   comentarios: [ { id: 1, ..., usuarioComentario: { name: "Ervin Howell", ... } }, ... ] }

// ---------- 3. BUSCA (filter)
function comecaCom(texto, busca) {
    return texto.toLowerCase().startsWith(busca)
}

// uma busca só: número = ID do post ou @texto(que é o username) ou e-mail
function filtrarPosts(lista, busca) {
    if (busca === "") return lista

    if (/^\d+$/.test(busca)) {
        return lista
            .filter(post => String(post.id).startsWith(busca))
            .sort((a, b) => a.id - b.id)
    }

    const soUsername = busca.startsWith("@")
    const termo = busca.replace(/^@/, "")
    const combina = usuario =>
        comecaCom(usuario.username, termo) || (!soUsername && comecaCom(usuario.email, termo))

    return lista
        .map(post => {
            // o autor combina? mostra o post inteiro
            if (combina(post.autor)) return post

            //senao, mostra so os comentarios que combinam
            const comentarios = post.comentarios.filter(c => combina(c.usuarioComentario))
            return comentarios.length > 0 ? { ...post, comentarios, filtrado: true } : null
        })
        .filter(post => post !== null)
}

// -------- 4. RENDER
function criar(tag, classe, texto) {
    const elemento = document.createElement(tag)
    if (classe) elemento.className = classe
    if (texto !== undefined) elemento.textContent = texto
    return elemento
}

// circulo com a foto ou, se nao tiver a foto, mostra a inicial do nome
function criarAvatar(nome, foto) {
    const avatar = criar("span", "avatar", nome.trim().charAt(0).toUpperCase())
    if (foto) {
        avatar.classList.add("tem-foto")
        avatar.style.backgroundImage = `url(${JSON.stringify(foto)})`
    }
    return avatar
}


// ---------- LINKS E IMAGES
function criarImagem(src) {
    const imagem = criar("img", "anexo")
    imagem.src = src
    imagem.alt = "Imagem anexada"
    return imagem
}

// endereços http viram links link de imagem vira própria imagem
function criarTextoRico(tag, classe, texto) {
    const elemento = criar(tag, classe)

    texto.split(/(https?:\/\/\S+)/).forEach(parte => {
        if (!/^https?:\/\//.test(parte)) {
            elemento.append(parte)
            return
        }

        const link = criar("a", "link-externo")
        link.href = parte
        link.target = "_blank"
        link.rel = "noopener noreferrer"
        const ehImagem = /\.(png|jpe?g|gif|webp)(\?\S*)?$/i.test(parte)
        link.append(ehImagem ? criarImagem(parte) : parte)
        elemento.append(link)
    })

    return elemento
}

// diminui a imagem colada para caber no localStorage
async function reduzirImagem(arquivo) {
    const bitmap = await createImageBitmap(arquivo)
    const escala = Math.min(1, 800 / Math.max(bitmap.width, bitmap.height))
    const canvas = document.createElement("canvas")
    canvas.width = Math.round(bitmap.width * escala)
    canvas.height = Math.round(bitmap.height * escala)
    canvas.getContext("2d").drawImage(bitmap, 0, 0, canvas.width, canvas.height)
    return canvas.toDataURL("image/webp", 0.8)
}

// posts antigos guardavam uma só imagem mas os novos guardam uma lista de imagens
function imagensDo(post) {
    return post?.imagens || (post?.imagem ? [post.imagem] : [])
}

// deixa usar Ctrl+V de imagens e mostra como fica cada uma
function prepararAnexo(campo, maximo = 1) {
    const previa = criar("div", "previa")
    let imagens = []
    campo.before(previa)
    campo.required = false

    function definir(lista) {
        imagens = lista.slice(0, maximo)

        previa.replaceChildren(...imagens.map((src, indice) => {
            const item = criar("div", "previa__item")
            const remover = criar("button", "botao", "Remover")
            remover.type = "button"
            remover.addEventListener("click", () => definir(imagens.filter((_, i) => i !== indice)))
            item.append(criarImagem(src), remover)
            return item
        }))
    }

    campo.addEventListener("paste", async evento => {
        const arquivos = [...evento.clipboardData.files].filter(f => f.type.startsWith("image/"))
        if (arquivos.length === 0) return // texto e links colam normalmente

        evento.preventDefault()
        const novas = await Promise.all(arquivos.map(reduzirImagem))

        // com limite 1 (chat) a imagem nova substitui a anterior
        if (maximo === 1) return definir(novas)

        if (imagens.length + novas.length > maximo) alert(`Máximo de ${maximo} imagens por post.`)
        definir([...imagens, ...novas])
    })

    return { pegar: () => imagens, definir }
}

// ---------- tres pontinhos
function fecharMenus() {
    document.querySelectorAll(".menu__opcao").forEach(opcao => opcao.hidden = true)
}

function criarMenuExcluir(aoExcluir) {
    const menu = criar("div", "menu")
    const pontos = criar("button", "menu__pontos", "⋮")
    const opcao = criar("button", "menu__opcao", "Excluir comentário")
    pontos.type = opcao.type = "button"
    pontos.setAttribute("aria-label", "Opções do comentário")
    opcao.hidden = true

    pontos.addEventListener("click", () => {
        const abrir = opcao.hidden
        fecharMenus() //só um menu aberto por vez
        opcao.hidden = !abrir
    })
    opcao.addEventListener("click", () => {
        fecharMenus()
        aoExcluir()
    })

    menu.append(pontos, opcao)
    return menu
}

// clicar fora ou apertar esc fecha o menu
document.addEventListener("click", evento => {
    if (!evento.target.closest(".menu")) fecharMenus()
})
document.addEventListener("keydown", evento => {
    if (evento.key === "Escape") fecharMenus()
})

// link para o perfil (usuario indisponivel fica sem link
function criarLink(usuario, classe, texto) {
    const link = criar("a", classe, texto)
    if (usuario.id) link.href = usuario.id === EU.id ? "#eu" : "#usuario-" + usuario.id
    return link
}

function criarLinkAvatar(usuario) {
    const link = criarLink(usuario, "link-avatar")
    link.setAttribute("aria-label", "Perfil de " + usuario.name)
    link.append(criarAvatar(usuario.name, IMAGENS.usuarios[usuario.id]))
    return link
}

function criarCard(post) {
    const card = criar("article", "post")
    card.dataset.id = post.id

    // 1) nome do post
    const cabecalho = criar("header", "post__cabecalho")
    cabecalho.append(
    criar("h2", "post__titulo", post.title),
    criar("span", "post__id", "Post " + post.id)
    )      

    // 2) quem publicou o post
    const autor = criar("div", "post__autor")
    const autorTexto = criar("div", "autor__texto")

    autorTexto.append(
        criarLink(post.autor, "autor__nome", post.autor.name),
        criarLink(post.autor, "autor__usuario", "@" + post.autor.username),
        criar("span", "autor__email", post.autor.email)
    )

    autor.append(
        criarLinkAvatar(post.autor),
        autorTexto
    )

    // 3) texto do post
    const corpo = criarTextoRico("p", "post__corpo", post.body)

    // 4) comentarios (se filtrou, abre)
    const detalhes = criar("details", "comentarios")
    detalhes.open = post.filtrado === true

    const resumo = criar("summary")
    resumo.append(
        "Comentários ",
        criar("span", "badge", String(post.comentarios.length))
    )

    const listaComentarios = criar("ul", "comentarios__lista")

    post.comentarios.forEach(comentario => {
        const item = criar("li", "comentario")
        const usuario = comentario.usuarioComentario

        const autorComentario = criar("div", "comentario__autor")
        autorComentario.append(
            criarLink(usuario, "comentario__nome", usuario.name),
            criarLink(usuario, "comentario__usuario", "@" + usuario.username),
            criar("span", "comentario__email", usuario.email)
        )

        item.append(
            criarLinkAvatar(usuario),
            autorComentario,
            criar("p", "comentario__corpo", comentario.body)
        )

        // o meu posso excluir em qualquer tela mas os dos outros, só em modo "Meu perfil"
        const meuComentario = usuario.id === EU.id
        if (meuComentario || location.hash === "#eu") {
            item.append(criarMenuExcluir(() => {
                const excluir = meuComentario ? excluirMeuComentario : excluirComentario
                excluir(comentario.id, post.id)
            }))
        }

        listaComentarios.append(item)
    })

    detalhes.append(resumo, listaComentarios)
    // em lista filtrada o campo nao aparece, para o comentario novo nao "sumir"
    if (!post.filtrado) detalhes.append(criarFormComentario(post))
    card.append(cabecalho, autor, corpo, detalhes)
    const imagens = imagensDo(post)
    if (imagens.length > 0) {
        const galeria = criar("div", "galeria")
        galeria.append(...imagens.map(criarImagem))
        detalhes.before(galeria)
    }
    if (location.hash === "#eu") card.append(criarAcoes(post))

    return card
}

function render(lista) {
    const area = document.getElementById("lista-posts")
    area.replaceChildren()

    if (lista.length === 0) {
        area.append(criar("p", "estado", "Nenhum post encontrado para essa busca."))
    } else {
        lista.forEach(post => area.append(criarCard(post)))
    }

    // reduce: soma os comentários
    const totalComentarios = lista.reduce((total, post) => total + post.comentarios.length, 0)

    document.getElementById("contador-numero").textContent = lista.length
    document.getElementById("contador-texto").textContent =
        `posts encontrados, com ${totalComentarios} comentários`
}

// capa do usuário 
function preencherCapa(usuario) {
    const link = usuario ? CAPAS[usuario.id] : IMAGENS.capa
    const cor = usuario ? usuario.id * 36 : 220

    document.getElementById("capa").style.backgroundImage = link
        ? `url(${JSON.stringify(link)})`
        : `linear-gradient(120deg, hsl(${cor} 70% 22%), hsl(${cor + 60} 80% 50%))`
}

function criarStat(rotulo, valor) {
    const item = criar("li")
    item.append(criar("span", undefined, rotulo), criar("strong", undefined, valor))
    return item
}

// topo e coluna esquerda
function mostrarCabecalho(usuario) {
    preencherCapa(usuario)
    const nome = usuario ? usuario.name : "lobanturing"
    const foto = usuario ? IMAGENS.usuarios[usuario.id] : IMAGENS.perfil

    const avatar = document.getElementById("perfil-avatar")
    avatar.textContent = nome.charAt(0).toUpperCase()
    avatar.classList.toggle("tem-foto", Boolean(foto))
    avatar.style.backgroundImage = foto ? `url(${JSON.stringify(foto)})` : ""

    document.getElementById("perfil-nome").textContent = nome
    document.getElementById("perfil-usuario").textContent = "@" + (usuario ? usuario.username : "lobanturing")
    document.getElementById("perfil-bio").textContent = usuario
        ? BIOS[usuario.id] || usuario.company?.catchPhrase || "Sem bio ainda."
        : "Student of JavaScript || Web Developer"

    document.getElementById("perfil-local").hidden = !usuario
    document.getElementById("perfil-local-texto").textContent = usuario ? locaisUsuarios[usuario.id] : ""
    document.getElementById("perfil-info").hidden = Boolean(usuario)
    document.getElementById("abas").hidden = !usuario

    const stats = document.getElementById("stats")

    if (!usuario) {
        stats.replaceChildren(
            criarStat("Posts", todosPosts.length),
            criarStat("Comentários", todosPosts.reduce((total, post) => total + post.comentarios.length, 0)),
            criarStat("Usuários", totais.users)
        )
        return
    }

    const seusPosts = todosPosts.filter(post => post.userId === usuario.id)
    const seusComentarios = todosPosts
        .flatMap(post => post.comentarios)
        .filter(c => c.usuarioComentario.id === usuario.id)
    const postsComentados = new Set(seusComentarios.map(c => c.postId))

    stats.replaceChildren(
        criarStat("Posts", seusPosts.length),
        criarStat("Comentários", seusComentarios.length),
        criarStat("Posts comentados", postsComentados.size)
    )
}

// ---------- 5. NAVEGACAO, BUSCA E EVENTOS 
const campoBusca = document.getElementById("busca")
const campoOrdem = document.getElementById("ordem")
campoOrdem.addEventListener("change", () => atualizar())

function usuarioDaRota() {
    const id = Number(location.hash.replace("#usuario-", ""))
    return todosUsuarios.find(usuario => usuario.id === id)
}

function postsDaTela(usuario) {
    if (location.hash === "#eu") {
        return abaAtual === "posts" ? todosPosts.filter(post => post.userId === EU.id) : todosPosts
    }

    if (!usuario) return todosPosts

    if (abaAtual === "posts") {
        return todosPosts.filter(post => post.userId === usuario.id)
    }

    // onde comentou: so os comentarios dele, abertos
    return todosPosts
        .map(post => ({
            ...post,
            comentarios: post.comentarios.filter(c => c.usuarioComentario.id === usuario.id),
            filtrado: true
        }))
        .filter(post => post.comentarios.length > 0)
}

function atualizar() {
    const busca = campoBusca.value.trim().toLowerCase()
    let lista = filtrarPosts(postsDaTela(usuarioDaRota()), busca)

    const ordem = campoOrdem.value // "" = ordem normal, "az" ou "za"
    if (ordem !== "") {
        const sentido = ordem === "az" ? 1 : -1
        lista = [...lista].sort((a, b) => a.title.localeCompare(b.title) * sentido)
    }

    render(lista)
}

function trocarAba(aba) {
    abaAtual = aba
    document.querySelectorAll("#abas button").forEach(botao => {
        botao.setAttribute("aria-pressed", botao.dataset.aba === aba)
    })
    atualizar()
}

campoBusca.addEventListener("input", atualizar)
document.getElementById("form-busca").addEventListener("submit", evento => evento.preventDefault())
document.querySelectorAll("#abas button").forEach(botao => {
    botao.addEventListener("click", () => trocarAba(botao.dataset.aba))
})

// ---------- 6. INICIAR

//avisa na tela qual requisicao falhou (acima da lista de posts pra nao apagar se filtrar ou limpar)
function mostrarAvisos(erros) {
    if (erros.length === 0) return

    const aviso = criar("div", "aviso")
    erros.forEach(erro => {
        aviso.append(criar("p", undefined,
            `Não foi possível carregar os ${erro.recurso}. (${erro.mensagem})`
        ))
    })
    aviso.append(criar("p", undefined, "Recarregue a página para tentar de novo; o que já carregou fica salvo."))

    document.getElementById("lista-posts").before(aviso)
}

async function iniciar() {
    try {
        const { dados, erros } = await carregarDados()

        mostrarAvisos(erros)
        totais = { posts: dados.posts.length, comments: dados.comments.length, users: dados.users.length }
        todosUsuarios = dados.users
        locaisUsuarios = sortearLocais(dados.users)
        mostrarCabecalho()

        // sem os posts não tem o que mostrar
        if (dados.posts.length === 0) {
            const area = document.getElementById("lista-posts")
            area.replaceChildren(criar("p", "estado", "Sem os posts não há o que mostrar."))
            return
        }

        postsDaApi = montarPosts(dados)
        montarFeed()
        navegar()
    } catch (erro) {
        console.log("Algo deu errado: ", erro)
        const area = document.getElementById("lista-posts")
        area.replaceChildren(criar("p", "estado", "Não foi possível carregar os dados. Veja o console (F12)."))
    }
}

// -------- MEU PERFIL 
const EU = { id: 11, name: "lobanturing", username: "lobanturing", email: "lobanturing@gmail.com" }
IMAGENS.usuarios[EU.id] = IMAGENS.perfil

let postsDaApi = []
let editandoId = null

function ler(chave, padrao) {
    return JSON.parse(localStorage.getItem(chave)) || padrao
}

function salvar(chave, valor) {
    try {
        localStorage.setItem(chave, JSON.stringify(valor))
        return true
    } catch (erro) {
        alert("Sem espaço para salvar. Use uma imagem menor ou um link.")
        return false
    }
}

// excluidos ficam no sessionStorage mas voltam ao fechar o navegador
function lerExcluidos() {
    return JSON.parse(sessionStorage.getItem("excluidos")) || []
}

// comentarios excluidos também voltam se fechar o navegador
function lerComentariosExcluidos() {
    return JSON.parse(sessionStorage.getItem("comentariosExcluidos")) || []
}

function excluirComentario(idComentario, idPost) {
    if (!confirm("Excluir este comentário?")) return

    const lista = [...lerComentariosExcluidos(), idComentario]
    sessionStorage.setItem("comentariosExcluidos", JSON.stringify(lista))
    redesenharAberto(idPost)
}

function redesenharAberto(idPost) {
    montarFeed()
    mostrarCabecalho(usuarioDaRota())
    if (location.hash === "#eu") mostrarCabecalhoMeu()
    atualizar()

    // reabre os comentarios do post onde eu estava
    const detalhes = document.querySelector(`.post[data-id="${idPost}"] details`)
    if (detalhes) detalhes.open = true
}

// meus comentarios ficam no localStorage se exclui, some e nao volta
function excluirMeuComentario(idComentario, idPost) {
    if (!confirm("Excluir seu comentário? Isso é permanente.")) return

    salvar("meusComentarios", ler("meusComentarios", []).filter(c => c.id !== idComentario))
    redesenharAberto(idPost)
}

function criarFormComentario(post) {
    const form = criar("form", "form-comentario")
    const campo = criar("input")
    campo.placeholder = "Escreva um comentário"
    campo.setAttribute("aria-label", "Comentário")
    campo.autocomplete = "off"
    campo.required = true
    form.append(campo, criar("button", "botao", "Comentar"))

    form.addEventListener("submit", evento => {
        evento.preventDefault()
        const body = campo.value.trim()
        if (!body) return

        const novo = { id: Date.now(), postId: post.id, body }
        if (!salvar("meusComentarios", [...ler("meusComentarios", []), novo])) return
        redesenharAberto(post.id)
    })

    return form
}

// junta os posts da API com o que eu criei, editei e exclui
function montarFeed() {
    const excluidos = lerExcluidos()
    const editados = ler("editados", {})
    const comentariosFora = lerComentariosExcluidos()
    const meusComentarios = ler("meusComentarios", [])
        .map(comentario => ({ ...comentario, usuarioComentario: EU }))
    const meus = ler("meusPosts", []).map(post => ({ ...post, autor: EU, comentarios: [] }))

    todosPosts = [...meus, ...postsDaApi]
        .filter(post => !excluidos.includes(post.id))
        .map(post => ({
            ...post,
            ...editados[post.id],
            comentarios: [
                ...post.comentarios.filter(c => !comentariosFora.includes(c.id)),
                ...meusComentarios.filter(c => c.postId === post.id)
            ]
        }))

    todosPosts = obterOrdemPosts(todosPosts)
}

// ---------- EDITAR e EXCLUIR
function criarAcoes(post) {
    const acoes = criar("div", "acoes")
    const editar = criar("button", "botao", "Editar")
    const excluir = criar("button", "botao", "Excluir")

    editar.addEventListener("click", () => {
        editandoId = post.id
        location.hash = "#criar"
    })

    excluir.addEventListener("click", () => {
        const meu = post.userId === EU.id
        const aviso = meu ? "Isso é permanente." : "Ele volta ao reabrir o navegador."
        if (!confirm("Excluir o post " + post.id + "? " + aviso)) return

        if (meu) {
            salvar("meusPosts", ler("meusPosts", []).filter(p => p.id !== post.id))
            const editados = ler("editados", {})
            delete editados[post.id]
            salvar("meusComentarios", ler("meusComentarios", []).filter(c => c.postId !== post.id))
            salvar("editados", editados)
        } else {
            sessionStorage.setItem("excluidos", JSON.stringify([...lerExcluidos(), post.id]))
        }

        montarFeed()
        mostrarCabecalhoMeu()
        atualizar()
    })

    acoes.append(editar, excluir)
    return acoes
}

// ---------- CRIAR POST 
const campoTitulo = document.getElementById("post-titulo")
const campoTexto = document.getElementById("post-texto")
const anexoPost = prepararAnexo(campoTexto, 3)
const anexoChat = prepararAnexo(document.getElementById("mensagem-texto"))

function preencherForm() {
    const post = todosPosts.find(p => p.id === editandoId)

    document.getElementById("form-titulo").textContent = post ? "Editar post " + post.id : "Criar post"
    campoTitulo.value = post ? post.title : ""
    campoTexto.value = post ? post.body : ""
    anexoPost.definir(imagensDo(post))
}

document.getElementById("form-post").addEventListener("submit", evento => {
    evento.preventDefault()
    const dados = { title: campoTitulo.value.trim(), body: campoTexto.value.trim(), imagens: anexoPost.pegar() }
    if (!dados.title || (!dados.body && dados.imagens.length === 0)) return

    if (editandoId) {
        if (!salvar("editados", { ...ler("editados", {}), [editandoId]: dados })) return
    } else {
        const meus = ler("meusPosts", [])
        const id = Math.max(100, ...meus.map(post => post.id)) + 1
        if (!salvar("meusPosts", [{ id, userId: EU.id, ...dados }, ...meus])) return

        const ordem = JSON.parse(sessionStorage.getItem("ordemPosts")) || []
        sessionStorage.setItem("ordemPosts", JSON.stringify([id, ...ordem.filter(i => i !== id)]))
    }

    montarFeed()
    location.hash = "#eu"
})

// ---------CHAT 
const chat = document.getElementById("chat")
let contatoAtual = null // null = mostra a lista de conversas

// aceita tbm as mensagens antigas, salvas so como texto
function mensagensDe(id) {
    const lista = ler("mensagens", {})[id] || []
    return lista.map(m => typeof m === "string" ? { texto: m, hora: "" } : m)
}

// foto + nome + uma linha embaixo
function criarPessoa(usuario, detalhe) {
    const textos = criar("span", "chat__textos")
    textos.append(criar("strong", undefined, usuario.name), criar("small", undefined, detalhe))
    return [criarAvatar(usuario.name, IMAGENS.usuarios[usuario.id]), textos]
}

function abrirChat(contato = null) {
    contatoAtual = contato
    anexoChat.definir([])
    chat.hidden = false
    mostrarChat()
}

function mostrarChat() {
    const contatos = document.getElementById("contatos")
    const conversa = document.getElementById("conversa")
    const quem = document.getElementById("chat-quem")
    const naLista = !contatoAtual

    contatos.hidden = !naLista
    conversa.hidden = naLista
    document.getElementById("form-mensagem").hidden = naLista
    document.getElementById("chat-voltar").hidden = naLista
    document.getElementById("chat-limpar").hidden = naLista

    if (naLista) {
        quem.replaceChildren(criar("strong", undefined, "Mensagens"))

        // da conversa mais recente para a mais antiga
        const dataDaUltima = id => {
            const ultima = mensagensDe(id).at(-1)
            return ultima ? ultima.quando || 1 : 0 // mensagens antigas não têm data completa
        }
        const ordenados = [...todosUsuarios].sort((a, b) => dataDaUltima(b.id) - dataDaUltima(a.id))

        contatos.replaceChildren(...ordenados.map(usuario => {
            const ultima = mensagensDe(usuario.id).at(-1)
            const botao = criar("button", "chat__contato")
            botao.type = "button"
            botao.append(...criarPessoa(usuario, ultima ? "Você: " + (ultima.texto || "imagem") : "@" + usuario.username))
            botao.addEventListener("click", () => abrirChat(usuario))
            return botao
        }))
        return
    }

    // foto e nome que levam ao perfil
    const perfil = criarLink(contatoAtual, "chat__perfil")
    perfil.append(...criarPessoa(contatoAtual, "@" + contatoAtual.username))
    quem.replaceChildren(perfil)

    const mensagens = mensagensDe(contatoAtual.id)
    const baloes = mensagens.map(mensagem => {
        const balao = criarTextoRico("p", "balao", mensagem.texto)
        if (mensagem.imagem) balao.append(criarImagem(mensagem.imagem))
        balao.append(criar("small", undefined, mensagem.hora))
        return balao
    })
    if (baloes.length === 0) baloes.push(criar("p", "estado", "Nenhuma mensagem ainda. Diga oi!"))

    conversa.replaceChildren(...baloes)
    conversa.scrollTop = conversa.scrollHeight // rola ate a mais nova
}

document.getElementById("form-mensagem").addEventListener("submit", evento => {
    evento.preventDefault()
    const campo = document.getElementById("mensagem-texto")
    const texto = campo.value.trim()
    const imagem = anexoChat.pegar()[0]
    if (!contatoAtual || (!texto && !imagem)) return

    const hora = new Date().toLocaleString("pt-BR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" })
    const todas = ler("mensagens", {})
    todas[contatoAtual.id] = [...mensagensDe(contatoAtual.id), { texto, hora, imagem, quando: Date.now() }]
    if (!salvar("mensagens", todas)) return
    anexoChat.definir([])

    campo.value = ""
    mostrarChat()
})

document.getElementById("chat-limpar").addEventListener("click", () => {
    if (!confirm("Apagar a conversa com " + contatoAtual.name + "? Isso é permanente.")) return

    const todas = ler("mensagens", {})
    delete todas[contatoAtual.id]
    salvar("mensagens", todas)
    mostrarChat()
})

document.getElementById("menu-chat").addEventListener("click", () => abrirChat())
document.getElementById("chat-voltar").addEventListener("click", () => abrirChat())
document.getElementById("chat-fechar").addEventListener("click", () => chat.hidden = true)
document.getElementById("btn-mensagem").addEventListener("click", () => abrirChat(usuarioDaRota()))

document.getElementById("menu-explorar").addEventListener("click", () => {
    if (location.hash === "#criar") location.hash = ""
    setTimeout(() => campoBusca.focus(), 50)
})

// ---------- NAVEGACAO
function mostrarCabecalhoMeu() {
    document.getElementById("stats").replaceChildren(
        criarStat("Meus posts", todosPosts.filter(post => post.userId === EU.id).length),
        criarStat("Posts no feed", todosPosts.length)
    )
}

function navegar() {
    if (postsDaApi.length === 0) return

    const rota = location.hash
    const usuario = usuarioDaRota()
    const meu = rota === "#eu"
    const criando = rota === "#criar"
    const esconder = (seletor, valor) => document.querySelector(seletor).hidden = valor

    if (!criando) editandoId = null
    campoBusca.value = ""
    mostrarCabecalho(usuario)
    if (meu) mostrarCabecalhoMeu()

    ;["#capa", ".faixa", ".busca", "#caixa-posts"].forEach(s => esconder(s, criando))
    esconder("#caixa-form", !criando)
    esconder("#abas", !usuario && !meu)
    esconder("#btn-mensagem", !usuario)
    document.querySelectorAll(".lateral a").forEach(link => {
        link.toggleAttribute("aria-current", link.getAttribute("href") === (rota || "#"))
    })

    const [primeira, segunda] = document.querySelectorAll("#abas button")
    primeira.textContent = meu ? "Meus posts" : "Posts"
    segunda.textContent = meu ? "Gerenciar todos" : "Replies"

    if (criando) preencherForm()
    trocarAba("posts")
    window.scrollTo(0, 0)
}

window.addEventListener("hashchange", navegar)

iniciar()