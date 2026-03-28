function buildItem(item) {
    return {
        ...item,
        image: `https://img.youtube.com/vi/${item.trailerId}/hqdefault.jpg`,
        trailerUrl: `https://www.youtube.com/watch?v=${item.trailerId}`
    };
}

export const categories = [
    {
        id: "em-alta",
        title: "Ação e espionagem",
        description: "Filmes de missão impossível, operações secretas e perseguições em escala global.",
        items: [
            buildItem({
                title: "Extraction 2",
                subtitle: "Ação brutal",
                meta: ["Filme", "2023", "Netflix"],
                match: "98% relevante",
                tags: ["Ação", "Resgate", "Mercenário"],
                synopsis: "Tyler Rake volta ao limite para retirar uma família de dentro de uma prisão dominada por criminosos.",
                trailerId: "Y274jZs5s7s",
                badge: { text: "Explosivo", tone: "red" },
                progress: 72
            }),
            buildItem({
                title: "Triple Frontier",
                subtitle: "Heist militar",
                meta: ["Filme", "2019", "Netflix"],
                match: "95% relevante",
                tags: ["Roubo", "Militares", "Cartel"],
                synopsis: "Ex-operativos das forças especiais se reúnem para roubar a fortuna de um chefão do narcotráfico.",
                trailerId: "Fo3yRLLrXQA",
                badge: { text: "Tensão máxima", tone: "gold" }
            }),
            buildItem({
                title: "The Gray Man",
                subtitle: "Spy thriller",
                meta: ["Filme", "2022", "Netflix"],
                match: "93% relevante",
                tags: ["Espionagem", "CIA", "Perseguição"],
                synopsis: "Após descobrir segredos da agência, um agente da CIA vira alvo de uma caçada internacional.",
                trailerId: "m2v0eP3qdLs",
                badge: { text: "Blockbuster", tone: "blue" }
            })
        ]
    },
    {
        id: "series",
        title: "Séries e mundos expansivos",
        description: "Grandes universos, personagens marcantes e histórias feitas para continuar episódio após episódio.",
        items: [
            buildItem({
                title: "Wednesday",
                subtitle: "Mistério gótico",
                meta: ["Série", "2022", "Netflix"],
                match: "97% relevante",
                tags: ["Nevermore", "Mistério", "Fantasia"],
                synopsis: "Wednesday Addams tenta dominar seus poderes enquanto investiga uma sequência de crimes em Nevermore.",
                trailerId: "i4zddv7l2IQ",
                badge: { text: "Fenômeno", tone: "red" },
                progress: 45
            }),
            buildItem({
                title: "The Witcher",
                subtitle: "Fantasia sombria",
                meta: ["Série", "2019", "Netflix"],
                match: "92% relevante",
                tags: ["Monstros", "Destino", "Fantasia"],
                synopsis: "Geralt de Rívia cruza reinos violentos onde os humanos podem ser mais perigosos que as criaturas.",
                trailerId: "RSFd2nvFuLY",
                badge: { text: "Cultuada", tone: "blue" }
            }),
            buildItem({
                title: "ONE PIECE",
                subtitle: "Aventura live-action",
                meta: ["Série", "2023", "Netflix"],
                match: "90% relevante",
                tags: ["Piratas", "Aventura", "Tripulação"],
                synopsis: "Luffy reúne sua tripulação e parte pelos mares em busca do tesouro lendário conhecido como One Piece.",
                trailerId: "Ades3pQbeh8",
                badge: { text: "Aventura épica", tone: "gold" }
            })
        ]
    },
    {
        id: "suspense",
        title: "Suspense para a noite",
        description: "Histórias tensas, relações em colapso e ameaças que surgem quando ninguém está preparado.",
        items: [
            buildItem({
                title: "Bird Box",
                subtitle: "Thriller apocalíptico",
                meta: ["Filme", "2018", "Netflix"],
                match: "96% relevante",
                tags: ["Sobrevivência", "Ameaça invisível", "Tensão"],
                synopsis: "Uma mãe precisa atravessar um mundo devastado sem enxergar a força misteriosa que destrói quem a encara.",
                trailerId: "PRR4jNv0k9U",
                badge: { text: "Clássico Netflix", tone: "red" }
            }),
            buildItem({
                title: "Leave the World Behind",
                subtitle: "Suspense psicológico",
                meta: ["Filme", "2023", "Netflix"],
                match: "93% relevante",
                tags: ["Cyberataque", "Isolamento", "Colapso"],
                synopsis: "Uma viagem em família desmorona quando um apagão global e visitantes inesperados colocam tudo em dúvida.",
                trailerId: "cMVBi_e8o-Y",
                badge: { text: "Perturbador", tone: "blue" }
            }),
            buildItem({
                title: "Fair Play",
                subtitle: "Thriller corporativo",
                meta: ["Filme", "2023", "Netflix"],
                match: "89% relevante",
                tags: ["Ambição", "Casal", "Mercado financeiro"],
                synopsis: "Uma promoção inesperada dentro de um fundo agressivo empurra um relacionamento para uma espiral tóxica.",
                trailerId: "vICUPlr3EEI",
                badge: { text: "Pressão alta", tone: "gold" }
            })
        ]
    },
    {
        id: "familia",
        title: "Animações e sessão conforto",
        description: "Filmes acolhedores, visual marcante e histórias para terminar o dia num clima leve.",
        items: [
            buildItem({
                title: "Nimona",
                subtitle: "Fantasia animada",
                meta: ["Filme", "2023", "Netflix"],
                match: "95% relevante",
                tags: ["Animação", "Metamorfa", "Aventura"],
                synopsis: "Um cavaleiro acusado injustamente recebe ajuda de uma garota imprevisível capaz de virar qualquer coisa.",
                trailerId: "s2X0S6AxTPc",
                badge: { text: "Criativo", tone: "red" }
            }),
            buildItem({
                title: "Leo",
                subtitle: "Comédia musical",
                meta: ["Filme", "2023", "Netflix"],
                match: "91% relevante",
                tags: ["Escola", "Comédia", "Família"],
                synopsis: "Um lagarto de sala de aula decide viver de verdade justamente quando passa a ouvir os medos das crianças.",
                trailerId: "sQTNRFJ9R-4",
                badge: { text: "Leve e divertido", tone: "blue" }
            }),
            buildItem({
                title: "Klaus",
                subtitle: "Origem do Natal",
                meta: ["Filme", "2019", "Netflix"],
                match: "88% relevante",
                tags: ["Natal", "Animação", "Amizade"],
                synopsis: "Um carteiro atrapalhado e um fabricante de brinquedos transformam uma cidade congelada por rivalidades.",
                trailerId: "1Qff34lO9EE",
                badge: { text: "Aconchegante", tone: "gold" },
                progress: 63
            })
        ]
    }
];
