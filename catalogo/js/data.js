export const categories = [
    {
        id: "em-alta",
        title: "Em alta agora",
        description: "Filmes de ritmo acelerado para abrir a sessão com impacto.",
        items: [
            {
                title: "Resgate Final",
                subtitle: "Ação futurista",
                year: "2026",
                duration: "2h 08m",
                match: "98% relevante",
                rating: "A16",
                tags: ["Ação", "Missão", "Elite"],
                synopsis: "Um ex-agente precisa voltar ao front quando uma cidade inteira entra em colapso digital.",
                image: "https://images.unsplash.com/photo-1513106580091-1d82408b8cd6?auto=format&fit=crop&w=1200&q=80",
                trailer: "https://www.youtube.com/watch?v=cXg62-t8BWs",
                badge: { text: "Em alta", tone: "red" },
                progress: 72
            },
            {
                title: "Horizonte Vermelho",
                subtitle: "Ficção científica",
                year: "2025",
                duration: "1h 54m",
                match: "94% relevante",
                rating: "A14",
                tags: ["Espacial", "Mistério", "Tensão"],
                synopsis: "Uma tripulação isolada recebe um sinal impossível vindo de uma estação abandonada.",
                image: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=1200&q=80",
                trailer: "https://www.youtube.com/watch?v=a06zxOyQrAs",
                badge: { text: "Novo", tone: "blue" }
            },
            {
                title: "Cidade de Neon",
                subtitle: "Thriller urbano",
                year: "2024",
                duration: "2h 01m",
                match: "91% relevante",
                rating: "A16",
                tags: ["Perseguição", "Noite", "Crime"],
                synopsis: "Uma entrega errada coloca uma DJ no centro de uma guerra entre facções invisíveis.",
                image: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1200&q=80",
                trailer: "https://www.youtube.com/watch?v=bLvqoHBptjg",
                badge: { text: "Top 10", tone: "gold" }
            },
            {
                title: "Operação Atlas",
                subtitle: "Espionagem global",
                year: "2026",
                duration: "2h 12m",
                match: "89% relevante",
                rating: "A16",
                tags: ["Espião", "Conspiração", "Ação"],
                synopsis: "Arquivos vazados revelam um plano internacional e só uma analista conhece o mapa completo.",
                image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80",
                trailer: "https://www.youtube.com/watch?v=zckJCxYxn1g"
            },
            {
                title: "Limite Zero",
                subtitle: "Corrida contra o tempo",
                year: "2023",
                duration: "1h 47m",
                match: "86% relevante",
                rating: "A12",
                tags: ["Velocidade", "Sobrevivência", "Suspense"],
                synopsis: "Presos em uma rodovia autônoma, passageiros precisam hackear o próprio caminho antes do fim.",
                image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80",
                trailer: "https://www.youtube.com/watch?v=cXg62-t8BWs"
            }
        ]
    },
    {
        id: "series",
        title: "Séries para maratonar",
        description: "Personagens fortes, episódios viciantes e temporadas perfeitas para continuar assistindo.",
        items: [
            {
                title: "Código Secreto",
                subtitle: "Drama tecnológico",
                year: "4 temporadas",
                duration: "34 episódios",
                match: "97% relevante",
                rating: "A14",
                tags: ["Série", "Hackers", "Investigação"],
                synopsis: "Uma equipe improvável tenta desmontar uma rede de manipulação de dados que controla eleições.",
                image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80",
                trailer: "https://www.youtube.com/watch?v=wLo9bfgla4k",
                badge: { text: "Nova temporada", tone: "red" },
                progress: 45
            },
            {
                title: "Depois da Chuva",
                subtitle: "Drama intimista",
                year: "2 temporadas",
                duration: "16 episódios",
                match: "93% relevante",
                rating: "A12",
                tags: ["Série", "Família", "Reconstrução"],
                synopsis: "Uma pequena cidade tenta recomeçar enquanto segredos antigos surgem com a volta das enchentes.",
                image: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1200&q=80",
                trailer: "https://www.youtube.com/watch?v=wLo9bfgla4k",
                badge: { text: "Emocionante", tone: "blue" }
            },
            {
                title: "Linha de Fuga",
                subtitle: "Ação policial",
                year: "3 temporadas",
                duration: "28 episódios",
                match: "90% relevante",
                rating: "A16",
                tags: ["Série", "Policial", "Caçada"],
                synopsis: "Um negociador experiente volta à ativa para capturar uma quadrilha que antecipa cada movimento.",
                image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80",
                trailer: "https://www.youtube.com/watch?v=bLvqoHBptjg"
            },
            {
                title: "Ecos do Amanhã",
                subtitle: "Mistério sci-fi",
                year: "1 temporada",
                duration: "10 episódios",
                match: "88% relevante",
                rating: "A14",
                tags: ["Série", "Tempo", "Mistério"],
                synopsis: "Mensagens enviadas do futuro começam a mudar a rotina de um grupo de desconhecidos.",
                image: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=1200&q=80",
                trailer: "https://www.youtube.com/watch?v=a06zxOyQrAs",
                badge: { text: "Estreia", tone: "gold" }
            },
            {
                title: "Quarto 302",
                subtitle: "Suspense psicológico",
                year: "2 temporadas",
                duration: "18 episódios",
                match: "85% relevante",
                rating: "A16",
                tags: ["Série", "Hotel", "Segredos"],
                synopsis: "Toda pessoa que entra nesse quarto sai diferente, quando consegue sair.",
                image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80",
                trailer: "https://www.youtube.com/watch?v=zckJCxYxn1g"
            }
        ]
    },
    {
        id: "suspense",
        title: "Noites de suspense",
        description: "Tensão crescente, silêncio desconfortável e reviravoltas para assistir com a luz acesa.",
        items: [
            {
                title: "Noite Sem Sinal",
                subtitle: "Suspense claustrofóbico",
                year: "2025",
                duration: "1h 43m",
                match: "96% relevante",
                rating: "A16",
                tags: ["Suspense", "Isolamento", "Tempestade"],
                synopsis: "Presos em um posto de estrada, viajantes percebem que perderam comunicação com o mundo.",
                image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
                trailer: "https://www.youtube.com/watch?v=zckJCxYxn1g",
                badge: { text: "Assustador", tone: "red" }
            },
            {
                title: "Corredor Silencioso",
                subtitle: "Thriller hospitalar",
                year: "2024",
                duration: "1h 58m",
                match: "92% relevante",
                rating: "A14",
                tags: ["Hospital", "Mistério", "Noite"],
                synopsis: "Uma enfermeira de plantão percebe que os pacientes estão sumindo de um andar fechado.",
                image: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=1200&q=80",
                trailer: "https://www.youtube.com/watch?v=bLvqoHBptjg"
            },
            {
                title: "A Casa no Penhasco",
                subtitle: "Horror gótico",
                year: "2023",
                duration: "2h 05m",
                match: "90% relevante",
                rating: "A16",
                tags: ["Casa", "Segredos", "Família"],
                synopsis: "Herdeiros desconhecidos se reúnem para vender uma mansão, mas a casa parece resistir.",
                image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80",
                trailer: "https://www.youtube.com/watch?v=a06zxOyQrAs",
                badge: { text: "Sombrio", tone: "blue" }
            },
            {
                title: "Frequência Escura",
                subtitle: "Mistério paranormal",
                year: "2026",
                duration: "1h 49m",
                match: "87% relevante",
                rating: "A14",
                tags: ["Rádio", "Paranormal", "Cidade pequena"],
                synopsis: "Uma locutora recebe pedidos de ajuda de ouvintes que desapareceram anos atrás.",
                image: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=1200&q=80",
                trailer: "https://www.youtube.com/watch?v=wLo9bfgla4k"
            },
            {
                title: "Câmera 17",
                subtitle: "Investigação criminal",
                year: "2024",
                duration: "1h 52m",
                match: "84% relevante",
                rating: "A16",
                tags: ["Vigilância", "Crime", "Conspiração"],
                synopsis: "Uma filmagem esquecida revela um assassinato e conecta casos que nunca deveriam se cruzar.",
                image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1200&q=80",
                trailer: "https://www.youtube.com/watch?v=cXg62-t8BWs",
                progress: 28
            }
        ]
    },
    {
        id: "familia",
        title: "Sessão conforto",
        description: "Aventura leve, emoção boa e filmes ideais para encerrar o dia com tranquilidade.",
        items: [
            {
                title: "Viagem de Domingo",
                subtitle: "Comédia de estrada",
                year: "2025",
                duration: "1h 39m",
                match: "95% relevante",
                rating: "Livre",
                tags: ["Família", "Comédia", "Estrada"],
                synopsis: "Quatro gerações dividem uma van rumo a uma viagem curta que muda a vida de todos.",
                image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80",
                trailer: "https://www.youtube.com/watch?v=bLvqoHBptjg",
                badge: { text: "Leve", tone: "gold" }
            },
            {
                title: "Clube da Pipoca",
                subtitle: "Aventura escolar",
                year: "2024",
                duration: "1h 42m",
                match: "91% relevante",
                rating: "Livre",
                tags: ["Amizade", "Escola", "Diversão"],
                synopsis: "Um grupo de alunos cria um cineclube secreto e descobre um projetor com memórias vivas.",
                image: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=1200&q=80",
                trailer: "https://www.youtube.com/watch?v=wLo9bfgla4k"
            },
            {
                title: "Bosque Encantado",
                subtitle: "Fantasia acolhedora",
                year: "2026",
                duration: "1h 51m",
                match: "89% relevante",
                rating: "Livre",
                tags: ["Fantasia", "Natureza", "Magia"],
                synopsis: "Dois irmãos encontram um bosque que responde aos sentimentos de quem entra nele.",
                image: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1200&q=80",
                trailer: "https://www.youtube.com/watch?v=a06zxOyQrAs",
                badge: { text: "Para todos", tone: "blue" }
            },
            {
                title: "Aventura Lunar",
                subtitle: "Família e descoberta",
                year: "2023",
                duration: "1h 48m",
                match: "86% relevante",
                rating: "Livre",
                tags: ["Espaço", "Amizade", "Fantasia"],
                synopsis: "Uma menina constrói um rádio lunar e começa a falar com alguém do outro lado do céu.",
                image: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=1200&q=80",
                trailer: "https://www.youtube.com/watch?v=zckJCxYxn1g"
            },
            {
                title: "Verão em Família",
                subtitle: "Drama leve",
                year: "2022",
                duration: "1h 44m",
                match: "83% relevante",
                rating: "A10",
                tags: ["Praia", "Memórias", "Conexão"],
                synopsis: "Uma casa de temporada devolve cartas antigas e aproxima pessoas que haviam se afastado.",
                image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
                trailer: "https://www.youtube.com/watch?v=cXg62-t8BWs",
                progress: 63
            }
        ]
    }
];
