export interface Filme {
  id: string;
  titulo: string;
  genero: string;
  cor: string;
  thumb: string;
  backdrop: string;
  sinopse: string;
  ano: number;
  duracao: string;
  classificacao: string;
  relevancia: string;
  elenco: string;
  diretor: string;
  top10?: boolean;
}

export interface Categoria {
  id: string;
  titulo: string;
  filmes: Filme[];
}

export const CATEGORIAS: Categoria[] = [
  {
    id: "1",
    titulo: "Em Alta",
    filmes: [
      {
        id: "1a",
        titulo: "Oppenheimer",
        genero: "Drama Histórico • Biografia • Suspense",
        cor: "#1a1a2e",
        thumb: "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=500&auto=format&fit=crop&q=80",
        backdrop: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=1200&auto=format&fit=crop&q=80",
        sinopse: "A história do físico americano J. Robert Oppenheimer, seu papel no Projeto Manhattan e o desenvolvimento da bomba atômica durante a Segunda Guerra Mundial.",
        ano: 2023,
        duracao: "3h 00m",
        classificacao: "16",
        relevancia: "99% Relevante",
        elenco: "Cillian Murphy, Emily Blunt, Matt Damon, Robert Downey Jr.",
        diretor: "Christopher Nolan",
        top10: true,
      },
      {
        id: "1b",
        titulo: "Duna 2",
        genero: "Ficção Científica • Aventura • Épico",
        cor: "#16213e",
        thumb: "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=500&auto=format&fit=crop&q=80",
        backdrop: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=1200&auto=format&fit=crop&q=80",
        sinopse: "Paul Atreides se une a Chani e aos Fremen enquanto busca vingança contra os conspiradores que destruíram sua família, enfrentando uma escolha entre o amor de sua vida e o destino do universo.",
        ano: 2024,
        duracao: "2h 46m",
        classificacao: "14",
        relevancia: "98% Relevante",
        elenco: "Timothée Chalamet, Zendaya, Rebecca Ferguson, Javier Bardem",
        diretor: "Denis Villeneuve",
        top10: true,
      },
      {
        id: "1c",
        titulo: "Barbie",
        genero: "Comédia • Fantasia • Aventura",
        cor: "#0f3460",
        thumb: "https://images.unsplash.com/photo-1582562124811-c09040d0a901?w=500&auto=format&fit=crop&q=80",
        backdrop: "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=1200&auto=format&fit=crop&q=80",
        sinopse: "Viver na Barbielândia é ser perfeito e estar no lugar perfeito. A menos que você tenha uma crise existencial total. Ou seja um Ken.",
        ano: 2023,
        duracao: "1h 54m",
        classificacao: "12",
        relevancia: "95% Relevante",
        elenco: "Margot Robbie, Ryan Gosling, America Ferrera, Will Ferrell",
        diretor: "Greta Gerwig",
        top10: true,
      },
      {
        id: "1d",
        titulo: "Poor Things",
        genero: "Comédia Dramática • Fantasia • Romance",
        cor: "#533483",
        thumb: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=500&auto=format&fit=crop&q=80",
        backdrop: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1200&auto=format&fit=crop&q=80",
        sinopse: "A incrível evolução de Bella Baxter, uma jovem ressuscitada pelo brilhante e heterodoxo cientista Dr. Godwin Baxter que embarca em uma odisseia vertiginosa pelos continentes.",
        ano: 2023,
        duracao: "2h 21m",
        classificacao: "18",
        relevancia: "94% Relevante",
        elenco: "Emma Stone, Mark Ruffalo, Willem Dafoe, Ramy Youssef",
        diretor: "Yorgos Lanthimos",
      },
      {
        id: "1e",
        titulo: "Saltburn",
        genero: "Suspense Psicológico • Drama • Mistério",
        cor: "#2b2d42",
        thumb: "https://images.unsplash.com/photo-1514565131-fce0801e5785?w=500&auto=format&fit=crop&q=80",
        backdrop: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1200&auto=format&fit=crop&q=80",
        sinopse: "Um estudante da Universidade de Oxford é atraído pelo mundo aristocrático e charmoso de um colega de classe que o convida para passar o verão na propriedade excêntrica de sua família.",
        ano: 2023,
        duracao: "2h 11m",
        classificacao: "18",
        relevancia: "92% Relevante",
        elenco: "Barry Keoghan, Jacob Elordi, Rosamund Pike, Richard E. Grant",
        diretor: "Emerald Fennell",
      },
    ],
  },
  {
    id: "2",
    titulo: "Ação",
    filmes: [
      {
        id: "2a",
        titulo: "John Wick 4",
        genero: "Ação • Suspense • Artes Marciais",
        cor: "#1b1b2f",
        thumb: "https://images.unsplash.com/photo-1579783902614-a3fb3927b675?w=500&auto=format&fit=crop&q=80",
        backdrop: "https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=1200&auto=format&fit=crop&q=80",
        sinopse: "John Wick descobre um caminho para derrotar a Alta Cúpula. Mas antes que ele possa ganhar sua liberdade, Wick deve enfrentar um novo inimigo poderoso com alianças em todo o mundo.",
        ano: 2023,
        duracao: "2h 49m",
        classificacao: "16",
        relevancia: "97% Relevante",
        elenco: "Keanu Reeves, Donnie Yen, Bill Skarsgård, Laurence Fishburne",
        diretor: "Chad Stahelski",
        top10: true,
      },
      {
        id: "2b",
        titulo: "Missão Impossível",
        genero: "Ação • Espionagem • Aventura",
        cor: "#162447",
        thumb: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=500&auto=format&fit=crop&q=80",
        backdrop: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&auto=format&fit=crop&q=80",
        sinopse: "Ethan Hunt e sua equipe da IMF embarcam em sua missão mais perigosa até agora: rastrear uma arma aterrorizante que ameaça toda a humanidade antes que caia em mãos erradas.",
        ano: 2023,
        duracao: "2h 43m",
        classificacao: "14",
        relevancia: "96% Relevante",
        elenco: "Tom Cruise, Hayley Atwell, Ving Rhames, Simon Pegg",
        diretor: "Christopher McQuarrie",
      },
      {
        id: "2c",
        titulo: "Top Gun",
        genero: "Ação • Drama • Aviação",
        cor: "#1f4068",
        thumb: "https://images.unsplash.com/photo-1519074069444-1ba4ea16e6f5?w=500&auto=format&fit=crop&q=80",
        backdrop: "https://images.unsplash.com/photo-1517976487507-5b3a4a15998f?w=1200&auto=format&fit=crop&q=80",
        sinopse: "Depois de mais de trinta anos de serviço como um dos melhores aviadores da Marinha, Pete 'Maverick' Mitchell treina um destacamento de graduados para uma missão especializada.",
        ano: 2022,
        duracao: "2h 10m",
        classificacao: "12",
        relevancia: "99% Relevante",
        elenco: "Tom Cruise, Miles Teller, Jennifer Connelly, Jon Hamm",
        diretor: "Joseph Kosinski",
      },
      {
        id: "2d",
        titulo: "Mad Max",
        genero: "Ação • Ficção Pós-Apocalíptica • Aventura",
        cor: "#1b262c",
        thumb: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=500&auto=format&fit=crop&q=80",
        backdrop: "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?w=1200&auto=format&fit=crop&q=80",
        sinopse: "Em um mundo pós-apocalíptico desértico, Max se junta à Imperatriz Furiosa e um grupo de prisioneiras que tentam escapar da tirania do terrível Immortan Joe.",
        ano: 2015,
        duracao: "2h 00m",
        classificacao: "16",
        relevancia: "98% Relevante",
        elenco: "Tom Hardy, Charlize Theron, Nicholas Hoult, Hugh Keays-Byrne",
        diretor: "George Miller",
      },
    ],
  },
  {
    id: "3",
    titulo: "Comédia",
    filmes: [
      {
        id: "3a",
        titulo: "Superbad",
        genero: "Comédia • Adolescente • Aventura",
        cor: "#2d132c",
        thumb: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=500&auto=format&fit=crop&q=80",
        backdrop: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=1200&auto=format&fit=crop&q=80",
        sinopse: "Dois amigos inseparáveis do ensino médio enfrentam ansiedade de separação ao planejar uma festa épica antes de irem para faculdades diferentes.",
        ano: 2007,
        duracao: "1h 53m",
        classificacao: "16",
        relevancia: "93% Relevante",
        elenco: "Jonah Hill, Michael Cera, Christopher Mintz-Plasse, Bill Hader",
        diretor: "Greg Mottola",
      },
      {
        id: "3b",
        titulo: "The Grand Budapest",
        genero: "Comédia • Aventura • Estilizado",
        cor: "#1c3334",
        thumb: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=500&auto=format&fit=crop&q=80",
        backdrop: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1200&auto=format&fit=crop&q=80",
        sinopse: "As aventuras de Gustave H, um lendário concierge em um famoso hotel europeu entre as guerras, e Zero Moustafa, o mensageiro que se torna seu amigo mais confiável.",
        ano: 2014,
        duracao: "1h 39m",
        classificacao: "14",
        relevancia: "95% Relevante",
        elenco: "Ralph Fiennes, F. Murray Abraham, Mathieu Amalric, Adrien Brody",
        diretor: "Wes Anderson",
      },
      {
        id: "3c",
        titulo: "Knives Out",
        genero: "Comédia • Mistério • Suspense Policial",
        cor: "#2c003e",
        thumb: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=500&auto=format&fit=crop&q=80",
        backdrop: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1200&auto=format&fit=crop&q=80",
        sinopse: "Um detetive investiga a morte misteriosa do patriarca de uma família excêntrica e combativa em sua mansão isolada.",
        ano: 2019,
        duracao: "2h 10m",
        classificacao: "14",
        relevancia: "97% Relevante",
        elenco: "Daniel Craig, Chris Evans, Ana de Armas, Jamie Lee Curtis",
        diretor: "Rian Johnson",
      },
    ],
  },
  {
    id: "4",
    titulo: "Documentários",
    filmes: [
      {
        id: "4a",
        titulo: "Free Solo",
        genero: "Documentário • Aventura • Esporte Extremo",
        cor: "#0d0d0d",
        thumb: "https://images.unsplash.com/photo-1522163182402-834f871fd851?w=500&auto=format&fit=crop&q=80",
        backdrop: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200&auto=format&fit=crop&q=80",
        sinopse: "Acompanhe Alex Honnold enquanto ele tenta se tornar a primeira pessoa a escalar em estilo solo livre a parede de granito de 900 metros do El Capitan.",
        ano: 2018,
        duracao: "1h 40m",
        classificacao: "10",
        relevancia: "98% Relevante",
        elenco: "Alex Honnold, Tommy Caldwell, Jimmy Chin, Sanni McCandless",
        diretor: "Elizabeth Chai Vasarhelyi, Jimmy Chin",
      },
      {
        id: "4b",
        titulo: "The Social Dilemma",
        genero: "Documentário • Tecnologia • Sociedade",
        cor: "#001011",
        thumb: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=500&auto=format&fit=crop&q=80",
        backdrop: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1200&auto=format&fit=crop&q=80",
        sinopse: "Especialistas em tecnologia do Vale do Silício revelam como as redes sociais manipulam o comportamento humano e os perigos que representam para o futuro.",
        ano: 2020,
        duracao: "1h 34m",
        classificacao: "12",
        relevancia: "96% Relevante",
        elenco: "Tristan Harris, Jeff Seibert, Bailey Richardson, Joe Toscano",
        diretor: "Jeff Orlowski",
      },
      {
        id: "4c",
        titulo: "My Octopus Teacher",
        genero: "Documentário • Natureza • Emoção",
        cor: "#002b36",
        thumb: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=500&auto=format&fit=crop&q=80",
        backdrop: "https://images.unsplash.com/photo-1682687220063-4742bd7fd538?w=1200&auto=format&fit=crop&q=80",
        sinopse: "Um cineasta estabelece uma amizade incomum com um polvo que vive em uma floresta de algas na África do Sul, aprendendo lições transformadoras.",
        ano: 2020,
        duracao: "1h 25m",
        classificacao: "L",
        relevancia: "97% Relevante",
        elenco: "Craig Foster",
        diretor: "Pippa Ehrlich, James Reed",
      },
    ],
  },
  {
    id: "5",
    titulo: "Terror",
    filmes: [
      {
        id: "5a",
        titulo: "Hereditary",
        genero: "Terror • Sobrenatural • Drama Familiar",
        cor: "#200122",
        thumb: "https://images.unsplash.com/photo-1509248961158-e54f6934749c?w=500&auto=format&fit=crop&q=80",
        backdrop: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1200&auto=format&fit=crop&q=80",
        sinopse: "Após a morte da matriarca reclusa da família Graham, sua filha e netos começam a desvendar segredos crípticos e cada vez mais aterrorizantes sobre sua ancestralidade.",
        ano: 2018,
        duracao: "2h 07m",
        classificacao: "18",
        relevancia: "95% Relevante",
        elenco: "Toni Collette, Alex Wolff, Milly Shapiro, Gabriel Byrne",
        diretor: "Ari Aster",
      },
      {
        id: "5b",
        titulo: "Midsommar",
        genero: "Terror • Folk Horror • Suspense Psicológico",
        cor: "#190a05",
        thumb: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=500&auto=format&fit=crop&q=80",
        backdrop: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&auto=format&fit=crop&q=80",
        sinopse: "Um casal viaja para a Suécia para visitar o festival rural de verão de uma cidade natal ancestral. O que começa como um retiro idílico rapidamente se transforma em uma competição violenta e bizarra.",
        ano: 2019,
        duracao: "2h 28m",
        classificacao: "18",
        relevancia: "94% Relevante",
        elenco: "Florence Pugh, Jack Reynor, Vilhelm Blomgren, William Jackson Harper",
        diretor: "Ari Aster",
      },
      {
        id: "5c",
        titulo: "Get Out",
        genero: "Terror • Suspense • Mistério Social",
        cor: "#0a0a0a",
        thumb: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=500&auto=format&fit=crop&q=80",
        backdrop: "https://images.unsplash.com/photo-1509248961158-e54f6934749c?w=1200&auto=format&fit=crop&q=80",
        sinopse: "Um jovem fotógrafo afro-americano visita a família de sua namorada branca em sua propriedade isolada durante o fim de semana, onde descobre segredos perturbadores.",
        ano: 2017,
        duracao: "1h 44m",
        classificacao: "16",
        relevancia: "99% Relevante",
        elenco: "Daniel Kaluuya, Allison Williams, Bradley Whitford, Catherine Keener",
        diretor: "Jordan Peele",
      },
    ],
  },
];

export const FILME_DESTAQUE: Filme = CATEGORIAS[0].filmes[0]; // Oppenheimer

export function findFilmeById(id?: string): Filme {
  if (!id) return FILME_DESTAQUE;
  for (const cat of CATEGORIAS) {
    const found = cat.filmes.find((f) => f.id === id);
    if (found) return found;
  }
  return FILME_DESTAQUE;
}

export function getFilmesSemelhantes(currentId: string, limit = 6): Filme[] {
  const allFilmes = CATEGORIAS.flatMap((cat) => cat.filmes);
  return allFilmes.filter((f) => f.id !== currentId).slice(0, limit);
}
