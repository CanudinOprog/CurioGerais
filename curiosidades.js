document.addEventListener('DOMContentLoaded', () => {

	const noticiaDestaque = {
		titulo: 'O Poder dos Hábitos: Como Pequenas Mudanças Transformam Vidas',
		subtitulo: 'Descobertas científicas revelam como hábitos diários moldam nosso cérebro e comportamento',
		texto: 'Cientistas descobriram que levar apenas 66 dias para formar um novo hábito, muito menos do que os 21 dias tradicionalmente acreditados. Pequenas ações repetidas diariamente, como beber um copo de água ao acordar ou fazer 5 minutos de exercício, criam conexões neurais permanentes no cérebro. Estudos mostram que pessoas com hábitos saudáveis têm 50% mais chances de alcançar seus objetivos de longo prazo. A chave está na consistência: mesmo ações mínimas, quando repetidas, geram resultados extraordinários ao longo do tempo.',
		autor: 'Equipe CurioGerais',
		data: '04/01/2026 20:00',
		categoria: 'Cotidiano',
	};

	const dados = {
		Ciencia: {
			Fisica: [
				{
					titulo: 'A Velocidade da Luz: Um Limite Cósmico',
					subtitulo: 'Descoberta revolucionária de Ole Rømer estabelece limite fundamental do universo',
					texto: 'A luz viaja a uma velocidade impressionante de aproximadamente 299.792.458 metros por segundo no vácuo. Esse limite fundamental da física impede que qualquer informação ou matéria viaje mais rápido, moldando nossa compreensão do universo. Descoberta por Ole Rømer em 1676 através de observações dos satélites de Júpiter, essa constante é essencial para teorias como a relatividade especial de Einstein.',
					autor: 'Equipe CurioGerais',
					data: '04/01/2026 10:30',
					categoria: 'Ciência',
				},
				{
					titulo: 'Buracos Negros: Os Monstros Cósmicos',
					subtitulo: 'Objetos mais misteriosos do universo podem estar mais próximos do que imaginamos',
					texto: 'O buraco negro mais próximo da Terra pode estar a apenas 1.000 anos-luz de distância. Esses objetos extremos são formados pelo colapso gravitacional de estrelas massivas, criando regiões onde a gravidade é tão forte que nem a luz pode escapar. O primeiro buraco negro foi previsto pela teoria da relatividade geral de Einstein em 1916.',
					autor: 'Equipe CurioGerais',
					data: '04/01/2026 09:15',
					categoria: 'Ciência',
				},
				{
					titulo: 'A Constante de Planck: Base da Mecânica Quântica',
					subtitulo: 'Descoberta de Max Planck revolucionou nossa compreensão da matéria e energia',
					texto: 'A constante de Planck (h = 6,626 × 10^-34 J⋅s) é fundamental para a mecânica quântica, determinando o tamanho mínimo de energia que pode ser transferida. Descoberta por Max Planck em 1900, ela revolucionou nossa compreensão da matéria e energia em escalas atômicas e subatômicas.',
					autor: 'Equipe CurioGerais',
					data: '04/01/2026 08:45',
					categoria: 'Ciência',
				}
			],
			Biologia: [
				{
					titulo: 'Comunicação Vegetal: As Plantas Conversam',
					subtitulo: 'Sistema complexo de defesa química revela inteligência surpreendente nas plantas',
					texto: 'As plantas se comunicam através de sinais químicos liberados pelas raízes e folhas. Quando atacadas por insetos, elas liberam compostos voláteis que alertam plantas vizinhas, ativando defesas químicas. Essa "linguagem química" permite que ecossistemas inteiros respondam a ameaças, demonstrando uma complexidade surpreendente na vida vegetal.',
					autor: 'Equipe CurioGerais',
					data: '04/01/2026 11:20',
					categoria: 'Ciência',
				},
				{
					titulo: 'O Coração do Camarão: Uma Anomalia Anatômica',
					subtitulo: 'Descoberta surpreendente sobre a anatomia dos crustáceos revela segredos da evolução',
					texto: 'O coração de um camarão está localizado na cabeça, logo atrás dos olhos. Esse arranjo único entre os crustáceos permite uma circulação eficiente em um corpo segmentado. O coração bombeia sangue azul (devido ao cobre no hemocianina) através de um sistema aberto, diferente do sistema fechado dos vertebrados.',
					autor: 'Equipe CurioGerais',
					data: '04/01/2026 10:55',
					categoria: 'Ciência',
				},
				{
					titulo: 'DNA Compartilhado: Parentes Evolutivos',
					subtitulo: 'Semelhanças genéticas entre humanos e chimpanzés revelam nossa história evolutiva',
					texto: 'Humanos compartilham cerca de 98% do DNA com chimpanzés, nossos parentes vivos mais próximos. Essa semelhança genética reflete uma divergência evolutiva há aproximadamente 6-7 milhões de anos. Pequenas diferenças no DNA resultam em grandes variações fenotípicas entre as espécies.',
					autor: 'Equipe CurioGerais',
					data: '04/01/2026 10:30',
					categoria: 'Ciência',
				}
			],
			Quimica: [
				{
					titulo: 'A Água: O Composto Mais Abundante',
					subtitulo: 'Molécula essencial para a vida revela propriedades únicas da química',
					texto: 'A água (H₂O) é o composto mais abundante na Terra, cobrindo cerca de 71% da superfície planetária. Sua estrutura molecular única, com ângulo de 104,5° entre os átomos de hidrogênio, cria propriedades especiais como alta tensão superficial e capacidade de solvência. Sem água, a vida como conhecemos seria impossível.',
					autor: 'Equipe CurioGerais',
					data: '04/01/2026 09:40',
					categoria: 'Ciência',
				},
				{
					titulo: 'Ouro: O Metal Mais Maleável',
					subtitulo: 'Propriedades extraordinárias do metal precioso explicadas pela química',
					texto: 'O ouro é o metal mais maleável conhecido, podendo ser batido em folhas finas de apenas 0,0001 mm de espessura. Essa propriedade, combinada com sua resistência à corrosão, fez do ouro um metal precioso por milênios. Quimicamente, o ouro é inerte e forma poucos compostos, contribuindo para sua estabilidade.',
					autor: 'Equipe CurioGerais',
					data: '04/01/2026 09:10',
					categoria: 'Ciência',
				},
				{
					titulo: 'Descoberta Independente do Oxigênio',
					subtitulo: 'Três cientistas descobrem simultaneamente o elemento essencial para a respiração',
					texto: 'O oxigênio foi descoberto independentemente por três cientistas em 1774: Carl Wilhelm Scheele, Joseph Priestley e Antoine Lavoisier. Cada um usou métodos diferentes - Scheele através do aquecimento de nitratos, Priestley decompondo óxido de mercúrio, e Lavoisier nomeando o elemento. Essa descoberta simultânea destaca a natureza colaborativa da ciência.',
					autor: 'Equipe CurioGerais',
					data: '04/01/2026 08:50',
					categoria: 'Ciência',
				}
			]
		},
		Historia: {
			Antiga: [
				{
					titulo: 'A Grande Muralha: Uma Construção Intermitente',
					subtitulo: 'Uma construção milenar que une e divide continentes',
					texto: 'A Grande Muralha da China não é uma estrutura contínua, mas sim várias seções construídas ao longo de mais de 2.000 anos, desde o século VII a.C. Até o século XVII. Diferentes dinastias contribuíram para sua expansão, totalizando cerca de 21.000 km de comprimento. Hoje, apenas cerca de 8.850 km permanecem visíveis.',
					autor: 'Equipe CurioGerais',
					data: '04/01/2026 12:00',
					categoria: 'História',
				},
				{
					titulo: 'O Sumério: O Idioma Mais Antigo Escrito',
					subtitulo: 'Descobertas arqueológicas revelam raízes da civilização humana',
					texto: 'O sumério é considerado o idioma escrito mais antigo conhecido, com registros datando de cerca de 3.500 a.C. Desenvolvido na Mesopotâmia, usava escrita cuneiforme em tabletes de argila. Embora extinto como língua falada há milênios, continua sendo decifrado e estudado por arqueólogos e linguistas.',
					autor: 'Equipe CurioGerais',
					data: '04/01/2026 12:15',
					categoria: 'História',
				},
				{
					titulo: 'As Pirâmides de Gizé: Maravilhas Antigas',
					subtitulo: 'Monumentos eternos que desafiam o tempo e a engenharia',
					texto: 'As pirâmides de Gizé foram construídas há mais de 4.500 anos, durante a IV Dinastia do Egito Antigo. A Grande Pirâmide de Quéops, a maior, foi originalmente coberta por calcário branco polido, refletindo o sol como uma jóia. Seu alinhamento preciso com as estrelas do norte demonstra o conhecimento astronômico avançado dos egípcios.',
					autor: 'Equipe CurioGerais',
					data: '04/01/2026 12:30',
					categoria: 'História',
				}
			],
			Moderna: [
				{
					titulo: 'Cleópatra e o iPhone: Uma Perspectiva Temporal',
					subtitulo: 'A rainha do Egito viveu mais próxima do futuro do que do passado',
					texto: 'Cleópatra VII, a última rainha ativa do Egito Ptolemaico, viveu de 69-30 a.C. Curiosamente, ela viveu mais perto no tempo do lançamento do primeiro iPhone (2007) do que da construção das Grandes Pirâmides (cerca de 2.580 a.C.). Essa comparação destaca como a história humana recente é comprimida em nossa percepção.',
					autor: 'Equipe CurioGerais',
					data: '04/01/2026 12:45',
					categoria: 'História',
				},
				{
					titulo: 'A Revolução Industrial: Transformação Global',
					subtitulo: 'Inovações que moldaram o mundo moderno e urbano',
					texto: 'A Revolução Industrial começou na Inglaterra no século XVIII, impulsionada por inovações como a máquina a vapor de James Watt e o tear mecânico. Essa transformação econômica mudou a sociedade de agrária para industrial, criando as bases do mundo moderno. Seus efeitos se espalharam globalmente, alterando padrões de trabalho, urbanização e tecnologia.',
					autor: 'Equipe CurioGerais',
					data: '04/01/2026 13:00',
					categoria: 'História',
				},
				{
					titulo: 'O Tratado de Versalhes: Fim da Grande Guerra',
					subtitulo: 'Acordo que encerrou um conflito e semeou outro',
					texto: 'O Tratado de Versalhes, assinado em 1919, encerrou formalmente a Primeira Guerra Mundial. Impôs duras condições à Alemanha derrotada, incluindo reparações massivas e limitações militares. Embora pretendesse prevenir futuras guerras, suas cláusulas punitivas contribuíram para o ressentimento que levou à Segunda Guerra Mundial.',
					autor: 'Equipe CurioGerais',
					data: '04/01/2026 13:15',
					categoria: 'História',
				}
			],
			Contemporanea: [
				{
					titulo: 'A Guerra Fria: Conflito Ideológico Global',
					subtitulo: 'Décadas de tensão sem batalhas diretas entre superpotências',
					texto: 'A Guerra Fria (1947-1991) foi um período de tensão geopolítica entre Estados Unidos e União Soviética, caracterizado por corrida armamentista, espionagem e conflitos proxy. Embora sem guerra direta entre as superpotências, resultou em eventos como a Crise dos Mísseis de Cuba e a Guerra do Vietnã.',
					autor: 'Equipe CurioGerais',
					data: '04/01/2026 13:30',
					categoria: 'História',
				},
				{
					titulo: 'A Queda do Muro de Berlim: Símbolo da Mudança',
					subtitulo: 'Um muro que dividia nações cai em uma noite histórica',
					texto: 'A queda do Muro de Berlim em 9 de novembro de 1989 simbolizou o fim da Guerra Fria e a reunificação alemã. Construído em 1961 para dividir a cidade, o muro foi derrubado pacificamente após protestos populares e pressão internacional. Seu desmantelamento marcou o colapso do comunismo na Europa Oriental.',
					autor: 'Equipe CurioGerais',
					data: '04/01/2026 13:45',
					categoria: 'História',
				},
				{
					titulo: 'A Internet: Revolução Digital',
					subtitulo: 'Da invenção militar à rede que conecta o mundo',
					texto: 'A internet moderna foi inventada na década de 1960 como ARPANET, um projeto militar americano para comunicação resistente a ataques nucleares. Evoluiu para a World Wide Web em 1989, criada por Tim Berners-Lee. Hoje, conecta bilhões de pessoas e dispositivos, transformando comunicação, comércio e sociedade.',
					autor: 'Equipe CurioGerais',
					data: '04/01/2026 14:00',
					categoria: 'História',
				}
			]
		},
		Tecnologia: {
			Computacao: [
				{
					titulo: 'ENIAC: O Primeiro Computador Eletrônico',
					subtitulo: 'Máquina gigante que deu início à era digital',
					texto: 'O ENIAC (Electronic Numerical Integrator and Computer), concluído em 1945, foi o primeiro computador eletrônico digital de propósito geral. Pesando 30 toneladas e ocupando 167 m², realizava 5.000 operações por segundo. Desenvolvido para cálculos balísticos durante a Segunda Guerra Mundial, marcou o início da era dos computadores modernos.',
					autor: 'Equipe CurioGerais',
					data: '04/01/2026 14:15',
					categoria: 'Tecnologia',
				},
				{
					titulo: 'O Primeiro E-mail: Comunicação Digital',
					subtitulo: 'Invenção simples que revolucionou a troca de mensagens',
					texto: 'O primeiro e-mail foi enviado em 1971 por Ray Tomlinson, programador americano. Usando o símbolo @ para separar usuário e host, Tomlinson enviou uma mensagem teste entre dois computadores conectados. Essa invenção simples revolucionou a comunicação global, permitindo troca instantânea de informações através de redes.',
					autor: 'Equipe CurioGerais',
					data: '04/01/2026 14:30',
					categoria: 'Tecnologia',
				},
				{
					titulo: 'Fortran: A Linguagem Mais Antiga Ainda Usada',
					subtitulo: 'Linguagem pioneira que resiste ao teste do tempo',
					texto: 'O Fortran, criado em 1957 por John Backus na IBM, é a linguagem de programação mais antiga ainda em uso ativo. Projetada para computação científica, introduziu conceitos como variáveis, loops e sub-rotinas. Sua longevidade demonstra a importância do design robusto na tecnologia.',
					autor: 'Equipe CurioGerais',
					data: '04/01/2026 14:45',
					categoria: 'Tecnologia',
				}
			],
			Internet: [
				{
					titulo: 'O Primeiro Site da Web',
					subtitulo: 'Página simples que lançou a era da internet acessível',
					texto: 'O primeiro site da web foi criado por Tim Berners-Lee em 1991 no CERN, na Suíça. Era uma página simples explicando o World Wide Web, com links para outras páginas. Esse marco lançou a era da internet acessível ao público, transformando como compartilhamos e acessamos informações.',
					autor: 'Equipe CurioGerais',
					data: '04/01/2026 15:00',
					categoria: 'Tecnologia',
				},
				{
					titulo: 'O Domínio .com: Nascimento do Comércio Online',
					subtitulo: 'Primeiro domínio comercial que pavimentou o e-commerce',
					texto: 'O primeiro domínio .com foi registrado em 1985 por Symbolics, uma empresa de computadores. Originalmente restrito a entidades comerciais, .com se tornou o domínio mais popular da internet. Sua criação marcou o início do comércio eletrônico e da presença online das empresas.',
					autor: 'Equipe CurioGerais',
					data: '04/01/2026 15:15',
					categoria: 'Tecnologia',
				},
				{
					titulo: 'Bilhões de Sites: A Web em Expansão',
					subtitulo: 'Crescimento exponencial que desafia organização e descoberta',
					texto: 'Atualmente, existem mais de 1 bilhão de sites na internet, hospedando conteúdo diverso desde blogs pessoais até corporações globais. Esse crescimento exponencial, impulsionado por ferramentas de criação fáceis e hospedagem acessível, democratizou a publicação online e criou novos desafios para organização e descoberta de conteúdo.',
					autor: 'Equipe CurioGerais',
					data: '04/01/2026 15:30',
					categoria: 'Tecnologia',
				}
			],
			IA: [
				{
					titulo: 'IA na Medicina: Diagnósticos Inteligentes',
					subtitulo: 'Algoritmos que detectam doenças invisíveis ao olho humano',
					texto: 'A inteligência artificial já é usada para detectar doenças a partir de imagens médicas, como radiografias e ressonâncias. Algoritmos de aprendizado profundo analisam padrões invisíveis ao olho humano, auxiliando médicos em diagnósticos precoces de câncer, fraturas e outras condições. Essa aplicação salva vidas e reduz erros médicos.',
					autor: 'Equipe CurioGerais',
					data: '04/01/2026 15:45',
					categoria: 'Tecnologia',
				},
				{
					titulo: 'ELIZA: O Primeiro Chatbot',
					subtitulo: 'Programa que simulava conversação humana pioneira',
					texto: 'ELIZA, criado por Joseph Weizenbaum em 1966, foi o primeiro chatbot da história. Simulava um psicoterapeuta rogeriano respondendo perguntas com reformulações. Embora simples, demonstrava como máquinas poderiam simular conversação humana, abrindo caminho para assistentes virtuais modernos como Siri e Alexa.',
					autor: 'Equipe CurioGerais',
					data: '04/01/2026 16:00',
					categoria: 'Tecnologia',
				},
				{
					titulo: 'Deep Learning: Inspiração Cerebral',
					subtitulo: 'Redes neurais artificiais que imitam o cérebro humano',
					texto: 'O deep learning é uma subárea da IA inspirada no funcionamento do cérebro humano, usando redes neurais artificiais com múltiplas camadas. Desenvolvido desde os anos 1980, ganhou força com aumento computacional e dados disponíveis. Aplicações incluem reconhecimento de imagem, processamento de linguagem natural e veículos autônomos.',
					autor: 'Equipe CurioGerais',
					data: '04/01/2026 16:15',
					categoria: 'Tecnologia',
				}
			]
		},
		Geografia: {
			Paises: [
				{
					titulo: 'Brasil: O Gigante da América do Sul',
					subtitulo: 'País continental com diversidade natural e cultural única',
					texto: 'O Brasil é o quinto maior país do mundo em área territorial, com 8,5 milhões de km². Abriga a Floresta Amazônica, maior floresta tropical do planeta, e possui 26 estados mais o Distrito Federal. Sua diversidade cultural e natural o torna um dos países mais ricos em biodiversidade.',
					autor: 'Equipe CurioGerais',
					data: '04/01/2026 16:30',
					categoria: 'Geografia',
				},
				{
					titulo: 'Rússia: Transcontinental e Extensa',
					subtitulo: 'Nação que se estende por dois continentes e onze fusos horários',
					texto: 'A Rússia é o maior país do mundo, cobrindo 16,4 milhões de km² e 11 fusos horários. Estende-se da Europa Oriental à Ásia, com climas variando de ártico a subtropical. Sua extensão cria desafios logísticos únicos e uma rica diversidade cultural e natural.',
					autor: 'Equipe CurioGerais',
					data: '04/01/2026 16:45',
					categoria: 'Geografia',
				},
				{
					titulo: 'Vaticano: O Menor País do Mundo',
					subtitulo: 'Estado soberano minúsculo no coração de Roma',
					texto: 'O Vaticano, com apenas 0,44 km², é o menor país independente do mundo. Localizado no centro de Roma, é o centro espiritual do catolicismo romano, governado pelo Papa. Apesar do tamanho minúsculo, exerce influência global significativa na religião e diplomacia.',
					autor: 'Equipe CurioGerais',
					data: '04/01/2026 17:00',
					categoria: 'Geografia',
				}
			],
			Oceanos: [
				{
					titulo: 'Oceano Pacífico: O Maior dos Mares',
					subtitulo: 'Gigante aquático que cobre metade da superfície oceânica',
					texto: 'O Oceano Pacífico é o maior oceano do mundo, cobrindo cerca de 165 milhões de km², mais da metade da área total dos oceanos. Abriga a Fossa das Marianas, o ponto mais profundo da Terra, e ilhas vulcânicas ativas. Seu nome reflete a relativa calmaria de suas águas.',
					autor: 'Equipe CurioGerais',
					data: '04/01/2026 17:15',
					categoria: 'Geografia',
				},
				{
					titulo: 'Fossa das Marianas: As Profundezas Abissais',
					subtitulo: 'Abismo oceânico que desafia exploração humana',
					texto: 'A Fossa das Marianas, no Oceano Pacífico, é o ponto mais profundo dos oceanos, atingindo 10.994 metros na Challenger Deep. Formada pela subducção tectônica, abriga criaturas adaptadas à pressão extrema. Foi explorada por Jacques Piccard e Don Walsh em 1960.',
					autor: 'Equipe CurioGerais',
					data: '04/01/2026 17:30',
					categoria: 'Geografia',
				},
				{
					titulo: 'Oceanos: Cobertura Planetária',
					subtitulo: 'Mais de 70% da superfície terrestre coberta por água salgada',
					texto: 'Os oceanos cobrem cerca de 71% da superfície da Terra, contendo 97% da água planetária. Regulam o clima, produzem oxigênio e sustentam a vida marinha. A exploração oceânica continua revelando novas espécies e recursos, essenciais para o futuro da humanidade.',
					autor: 'Equipe CurioGerais',
					data: '04/01/2026 14:30',
					categoria: 'Geografia',
				}
			],
			Montanhas: [
				{
					titulo: 'Monte Everest: O Telhado do Mundo',
					subtitulo: 'A montanha mais alta do planeta desafia os limites humanos',
					texto: 'O Monte Everest, com 8.848 metros de altitude, é a montanha mais alta do mundo. Localizado na cordilheira do Himalaia, na fronteira Nepal-Tibete, foi escalado pela primeira vez por Edmund Hillary e Tenzing Norgay em 1953. Seu nome homenageia Sir George Everest.',
					autor: 'Equipe CurioGerais',
					data: '04/01/2026 14:45',
					categoria: 'Geografia',
				},
				{
					titulo: 'Andes: A Cordilheira Mais Longa',
					subtitulo: 'Cadeia montanhosa que molda climas e culturas na América do Sul',
					texto: 'A Cordilheira dos Andes é a cadeia de montanhas mais longa do mundo, estendendo-se por 7.000 km ao longo da costa oeste da América do Sul. Formada pela tectônica de placas, abriga o Aconcágua (6.962 m) e vulcões ativos. Influencia climas e culturas andinas.',
					autor: 'Equipe CurioGerais',
					data: '04/01/2026 15:00',
					categoria: 'Geografia',
				},
				{
					titulo: 'Kilimanjaro: O Gigante Africano',
					subtitulo: 'Vulcão extinto com geleiras equatoriais desafia a imaginação',
					texto: 'O Kilimanjaro, na Tanzânia, é a montanha isolada mais alta da África, com 5.895 metros. É um vulcão extinto com geleiras equatoriais únicas. Seu nome em suaíli significa "montanha que brilha", referindo-se à neve no topo. É uma das Sete Cumes do alpinismo.',
					autor: 'Equipe CurioGerais',
					data: '04/01/2026 15:15',
					categoria: 'Geografia',
				}
			]
		},
		Esportes: {
			Futebol: [
				{
					titulo: 'Origens do Futebol Moderno',
					subtitulo: 'De jogos violentos medievais ao esporte global que conhecemos',
					texto: 'O primeiro jogo de futebol moderno foi disputado em 1848 em Rugby, Inglaterra, entre alunos de escolas públicas. As regras foram padronizadas em 1863 pela Football Association. O esporte evoluiu de jogos violentos medievais para o jogo global que conhecemos hoje.',
					autor: 'Equipe CurioGerais',
					data: '04/01/2026 15:30',
					categoria: 'Esportes',
				},
				{
					titulo: 'Copa do Mundo: O Maior Evento Esportivo',
					subtitulo: 'Competições quadrienais que unem nações em torno da bola',
					texto: 'A Copa do Mundo de Futebol é o evento esportivo mais assistido do planeta, com bilhões de espectadores. Inaugurada em 1930 no Uruguai, ocorre a cada quatro anos. O Brasil é o país mais vitorioso, com cinco títulos, seguido da Alemanha e Itália com quatro cada.',
					autor: 'Equipe CurioGerais',
					data: '04/01/2026 15:45',
					categoria: 'Esportes',
				},
				{
					titulo: 'Pelé: O Rei do Futebol',
					subtitulo: 'Único tricampeão mundial deixa legado eterno no esporte',
					texto: 'Pelé é o único jogador a conquistar três Copas do Mundo (1958, 1962, 1970). Marcou 77 gols em 92 jogos pela Seleção Brasileira. Sua habilidade excepcional e visão de jogo revolucionaram o futebol, inspirando gerações de jogadores e torcedores ao redor do mundo.',
					autor: 'Equipe CurioGerais',
					data: '04/01/2026 16:00',
					categoria: 'Esportes',
				}
			],
			Olimpiadas: [
				{
					titulo: 'Jogos Olímpicos Modernos: Renascimento Antigo',
					subtitulo: 'Tradição milenar revive no mundo contemporâneo',
					texto: 'As primeiras Olimpíadas modernas foram realizadas em 1896 em Atenas, Grécia, inspiradas nos Jogos Antigos. Organizadas pelo Barão Pierre de Coubertin, visavam promover paz e amizade entre nações. Desde então, ocorrem a cada quatro anos, alternando entre verão e inverno.',
					autor: 'Equipe CurioGerais',
					data: '04/01/2026 16:15',
					categoria: 'Esportes',
				},
				{
					titulo: 'Rio 2016: Olimpíadas no Brasil',
					subtitulo: 'Primeira edição sul-americana deixa legado controverso',
					texto: 'O Brasil sediou os Jogos Olímpicos de Verão em 2016 no Rio de Janeiro, a primeira cidade sul-americana a fazê-lo. Os jogos foram marcados por controvérsias sobre custos, meio ambiente e segurança, mas também celebraram a diversidade cultural brasileira e o espírito olímpico.',
					autor: 'Equipe CurioGerais',
					data: '04/01/2026 16:30',
					categoria: 'Esportes',
				},
				{
					titulo: 'Olimpíadas de Inverno: Esportes na Neve',
					subtitulo: 'Competições geladas que testam limites humanos',
					texto: 'Os Jogos Olímpicos de Inverno começaram em 1924 em Chamonix, França. Incluem esportes como esqui, patinação e hóquei no gelo. Separados dos Jogos de Verão desde 1994, ocorrem no mesmo ano, mas em locais diferentes, celebrando a diversidade dos esportes de inverno.',
					autor: 'Equipe CurioGerais',
					data: '04/01/2026 16:45',
					categoria: 'Esportes',
				}
			],
			Recordes: [
				{
					titulo: 'Usain Bolt: O Homem Mais Rápido',
					subtitulo: 'Jamaicano estabelece marcas que parecem impossíveis',
					texto: 'Usain Bolt detém o recorde mundial dos 100 metros rasos com 9,58 segundos, estabelecido em 2009. Também conquistou três medalhas de ouro olímpicas consecutivas (2008, 2012, 2016). Sua velocidade excepcional e carisma o tornaram uma lenda do atletismo.',
					autor: 'Equipe CurioGerais',
					data: '04/01/2026 17:00',
					categoria: 'Esportes',
				},
				{
					titulo: 'Mike Powell: Salto em Distância Extraordinário',
					subtitulo: 'Salto que quebrou recordes e desafiou a gravidade',
					texto: 'Mike Powell estabeleceu o recorde mundial de salto em distância com 8,95 metros em 1991, superando o recorde de 23 anos de Bob Beamon. Esse salto incrível demonstrou os limites do potencial humano e a evolução do atletismo.',
					autor: 'Equipe CurioGerais',
					data: '04/01/2026 17:15',
					categoria: 'Esportes',
				},
				{
					titulo: 'Michael Phelps: O Nadador Mais Condecorado',
					subtitulo: '28 medalhas olímpicas redefinem excelência no esporte',
					texto: 'Michael Phelps é o atleta olímpico mais condecorado da história, com 28 medalhas, incluindo 23 de ouro. Competiu em quatro Olimpíadas (2004-2016), dominando o nado sincronizado e individual. Sua dedicação e talento revolucionaram a natação competitiva.',
					autor: 'Equipe CurioGerais',
					data: '04/01/2026 17:30',
					categoria: 'Esportes',
				}
			]
		},
		Arte: {
			Pintura: [
				{
					titulo: 'Mona Lisa: O Sorriso Enigmático',
					subtitulo: 'Obra-prima de Da Vinci que fascina gerações há séculos',
					texto: 'A Mona Lisa, pintada por Leonardo da Vinci entre 1503 e 1519, é uma das obras de arte mais famosas do mundo. O sorriso sutil do sujeito e a técnica de sfumato criam uma expressão misteriosa. Atualmente exibida no Louvre, atrai milhões de visitantes anualmente.',
					autor: 'Equipe CurioGerais',
					data: '04/01/2026 17:45',
					categoria: 'Arte',
				},
				{
					titulo: 'A Noite Estrelada: Visão de Van Gogh',
					subtitulo: 'Pinceladas turbulentas capturam turbulência emocional',
					texto: 'A Noite Estrelada, pintada por Vincent van Gogh em 1889, retrata o céu noturno visto de sua janela no asilo de Saint-Rémy. Os pinceladas turbulentas e cores vibrantes expressam a turbulência emocional do artista. É uma das pinturas mais reconhecidas da arte moderna.',
					autor: 'Equipe CurioGerais',
					data: '04/01/2026 18:00',
					categoria: 'Arte',
				},
				{
					titulo: 'Cubismo: Revolução de Picasso',
					subtitulo: 'Movimento que quebrou objetos e revolucionou a arte moderna',
					texto: 'Pablo Picasso é conhecido como o co-fundador do cubismo, movimento artístico revolucionário iniciado em 1907. Quebrando objetos em formas geométricas e múltiplas perspectivas, o cubismo influenciou profundamente a arte moderna e influenciou movimentos como o futurismo e o expressionismo abstrato.',
					autor: 'Equipe CurioGerais',
					data: '04/01/2026 18:15',
					categoria: 'Arte',
				}
			],
			Musica: [
				{
					titulo: 'Primeira Gravação Sonora: Inovação de Edison',
					subtitulo: 'Fonógrafo revolucionou preservação e distribuição musical',
					texto: 'A primeira gravação de som foi feita por Thomas Edison em 1877, usando um fonógrafo com cilindro de cera. Edison recitou "Mary Had a Little Lamb" para demonstrar a invenção. Essa tecnologia revolucionou a música, permitindo preservação e distribuição de performances.',
					autor: 'Equipe CurioGerais',
					data: '04/01/2026 18:30',
					categoria: 'Arte',
				},
				{
					titulo: 'Beethoven: Gênio Surdo',
					subtitulo: 'Compositor criou obras-primas apesar da surdez total',
					texto: 'Ludwig van Beethoven compôs nove sinfonias apesar de ficar completamente surdo aos 45 anos. Sua nona sinfonia, com o "Hino à Alegria", é uma das obras mais influentes da música clássica. Sua perseverança inspirou artistas e deficientes auditivos.',
					autor: 'Equipe CurioGerais',
					data: '04/01/2026 18:45',
					categoria: 'Arte',
				},
				{
					titulo: 'Rock and Roll: Nascimento de um Gênero',
					subtitulo: 'Rebelião juvenil que mudou a cultura musical global',
					texto: 'O rock and roll surgiu nos Estados Unidos na década de 1950, influenciado pelo rhythm and blues e country. Artistas como Chuck Berry e Little Richard popularizaram o gênero, que se tornou sinônimo de rebelião juvenil e mudança cultural na década de 1960.',
					autor: 'Equipe CurioGerais',
					data: '04/01/2026 19:00',
					categoria: 'Arte',
				}
			],
			Cinema: [
				{
					titulo: 'Primeiro Filme: Inovação dos Irmãos Lumière',
					subtitulo: 'Projeção de 50 segundos que mudou a história da arte',
					texto: 'O primeiro filme foi exibido pelos irmãos Lumière em 1895 em Paris, mostrando trabalhadores saindo de uma fábrica. Essa projeção de 50 segundos marcou o nascimento do cinema. Os Lumière continuaram inovando, criando câmeras portáteis e técnicas de edição.',
					autor: 'Equipe CurioGerais',
					data: '04/01/2026 19:15',
					categoria: 'Arte',
				},
				{
					titulo: 'Avatar: O Filme Mais Lucrativo',
					subtitulo: 'Produção de US$ 2,8 bilhões revolucionou efeitos visuais',
					texto: 'Avatar, dirigido por James Cameron em 2009, é o filme mais lucrativo da história, arrecadando mais de 2,8 bilhões de dólares. Usando tecnologia 3D revolucionária, conta a história de um ex-marine em Pandora. Seu sucesso impulsionou o uso de efeitos visuais no cinema.',
					autor: 'Equipe CurioGerais',
					data: '04/01/2026 19:30',
					categoria: 'Arte',
				},
				{
					titulo: 'Charlie Chaplin: Mestre da Comédia Muda',
					subtitulo: 'Carlitos revolucionou o cinema com humor físico e crítica social',
					texto: 'Charlie Chaplin foi um dos maiores comediantes do cinema mudo, criando o personagem Carlitos em 1914. Seus filmes satirizavam a sociedade industrial, misturando humor físico e comentário social. Sua influência perdura no cinema moderno, inspirando comediantes como Buster Keaton.',
					autor: 'Equipe CurioGerais',
					data: '04/01/2026 19:45',
					categoria: 'Arte',
				}
			]
		}
	};

	const categoriaList = document.getElementById('categoriaList');
	const curiosidadeContainer = document.getElementById('curiosidadeContainer');
	const btnAleatorio = document.getElementById('btnAleatorio');
	const btnProximo = document.getElementById('btnProximo');
	const btnAnterior = document.getElementById('btnAnterior');

	let categorias = Object.keys(dados);
	let currentCategory = '';
	let currentSubcategory = '';
	let currentIndex = 0;

	function preencherCategorias(){
		categorias.forEach(cat => {
			const catContainer = document.createElement('div');
			catContainer.className = 'categoria-container';

			const liBtn = document.createElement('button');
			liBtn.type = 'button';
			liBtn.textContent = cat;
			liBtn.dataset.cat = cat;
			liBtn.addEventListener('click', () => {
				// fechar outras subcategorias
				Array.from(categoriaList.querySelectorAll('.subcategoria-list')).forEach(sub => sub.style.display = 'none');
				Array.from(categoriaList.querySelectorAll('button')).forEach(b=>b.classList.remove('active'));

				// mostrar subcategorias desta
				const subList = catContainer.querySelector('.subcategoria-list');
				if(subList){
					subList.style.display = subList.style.display === 'block' ? 'none' : 'block';
					if(subList.style.display === 'block'){
						liBtn.classList.add('active');
						currentCategory = cat;
						currentSubcategory = '';
						const subs = Object.keys(dados[cat]);
						if (subs.length > 0) {
							const randomSub = subs[Math.floor(Math.random() * subs.length)];
							const lista = dados[cat][randomSub];
							if (lista.length > 0) {
								const randomItem = lista[Math.floor(Math.random() * lista.length)];
								document.getElementById('curiosidadeTitulo').textContent = randomItem.titulo;
								document.getElementById('curiosidadeSubtitulo').textContent = randomItem.subtitulo;
								document.getElementById('curiosidadeCategoria').textContent = randomItem.categoria;
								document.getElementById('curiosidadeData').textContent = randomItem.data;
								document.getElementById('curiosidadeAutor').textContent = randomItem.autor;
								document.getElementById('curiosidadeTexto').textContent = randomItem.texto;
							}
						}
					} else {
						currentCategory = '';
					}
				}
			});

			const subContainer = document.createElement('div');
			subContainer.className = 'subcategoria-list';
			subContainer.style.display = 'none';

			const subcategorias = Object.keys(dados[cat]);
			subcategorias.forEach(sub => {
				const subBtn = document.createElement('button');
				subBtn.type = 'button';
				subBtn.textContent = sub;
				subBtn.dataset.sub = sub;
				subBtn.addEventListener('click', () => {
					// remover active dos outros
					Array.from(categoriaList.querySelectorAll('.subcategoria-list button')).forEach(b=>b.classList.remove('active'));
					subBtn.classList.add('active');
					currentSubcategory = sub;
					currentIndex = 0;
					mostrarCuriosidade(currentIndex);
				});
				subContainer.appendChild(subBtn);
			});

			catContainer.appendChild(liBtn);
			catContainer.appendChild(subContainer);
			categoriaList.appendChild(catContainer);
		});
	}

	function mostrarCuriosidade(i){
		if(!currentCategory || !currentSubcategory || !dados[currentCategory] || !dados[currentCategory][currentSubcategory]){
			document.getElementById('curiosidadeTitulo').textContent = noticiaDestaque.titulo;
			document.getElementById('curiosidadeSubtitulo').textContent = noticiaDestaque.subtitulo;
			document.getElementById('curiosidadeCategoria').textContent = noticiaDestaque.categoria;
			document.getElementById('curiosidadeData').textContent = noticiaDestaque.data;
			document.getElementById('curiosidadeAutor').textContent = noticiaDestaque.autor;
			document.getElementById('curiosidadeTexto').textContent = noticiaDestaque.texto;
			return;
		}
		const lista = dados[currentCategory][currentSubcategory];
		if(lista.length === 0){
			document.getElementById('curiosidadeTitulo').textContent = '';
			document.getElementById('curiosidadeSubtitulo').textContent = '';
			document.getElementById('curiosidadeCategoria').textContent = '';
			document.getElementById('curiosidadeData').textContent = '';
			document.getElementById('curiosidadeAutor').textContent = '';
			document.getElementById('curiosidadeTexto').textContent = 'Nenhuma curiosidade nesta subcategoria.';
			return;
		}
		
		currentIndex = ((i % lista.length) + lista.length) % lista.length;
		const item = lista[currentIndex];
		document.getElementById('curiosidadeTitulo').textContent = item.titulo;
		document.getElementById('curiosidadeSubtitulo').textContent = item.subtitulo;
		document.getElementById('curiosidadeCategoria').textContent = item.categoria;
		document.getElementById('curiosidadeData').textContent = item.data;
		document.getElementById('curiosidadeAutor').textContent = item.autor;
		document.getElementById('curiosidadeTexto').textContent = item.texto;
	}

	btnAleatorio.addEventListener('click', () => {
		if(!currentCategory){
			
			currentCategory = categorias[Math.floor(Math.random()*categorias.length)];
			const catContainers = Array.from(categoriaList.querySelectorAll('.categoria-container'));
			catContainers.forEach(cont => {
				const subList = cont.querySelector('.subcategoria-list');
				if(subList) subList.style.display = 'none';
			});
			const catBtn = categoriaList.querySelector(`button[data-cat="${currentCategory}"]`);
			if(catBtn){
				catBtn.classList.add('active');
				const subList = catBtn.parentElement.querySelector('.subcategoria-list');
				if(subList) subList.style.display = 'block';
			}
		}
		if(!currentSubcategory){
			
			const subcategorias = Object.keys(dados[currentCategory]);
			currentSubcategory = subcategorias[Math.floor(Math.random()*subcategorias.length)];
			
			const subBtns = categoriaList.querySelectorAll('.subcategoria-list button');
			Array.from(subBtns).forEach(b=>b.classList.remove('active'));
			const subBtn = categoriaList.querySelector(`.subcategoria-list button[data-sub="${currentSubcategory}"]`);
			if(subBtn) subBtn.classList.add('active');
		}
		const lista = dados[currentCategory][currentSubcategory];
		currentIndex = Math.floor(Math.random()*lista.length);
		mostrarCuriosidade(currentIndex);
	});

	btnProximo.addEventListener('click', () => {
		if(!currentSubcategory) return;
		mostrarCuriosidade(currentIndex + 1);
	});

	btnAnterior.addEventListener('click', () => {
		if(!currentSubcategory) return;
		mostrarCuriosidade(currentIndex - 1);
	});

	
	preencherCategorias();
	mostrarCuriosidade(0); 
});
