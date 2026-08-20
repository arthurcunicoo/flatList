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
        thumb: "https://image.tmdb.org/t/p/w500/1OsQJEoSXBjduuCvDOlRhoEUaHu.jpg",
        backdrop: "https://image.tmdb.org/t/p/w1280/neeNHeXjMF5fXoCJRsOmkNGC7q.jpg",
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
        thumb: "https://image.tmdb.org/t/p/w500/8LJJjLjAzAwXS40S5mx79PJ2jSs.jpg",
        backdrop: "https://image.tmdb.org/t/p/w1280/eZ239CUp1d6OryZEBPnO2n87gMG.jpg",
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
        thumb: "https://image.tmdb.org/t/p/w500/iuFNMS8U5cb6xfzi51Dbkovj7vM.jpg",
        backdrop: "https://image.tmdb.org/t/p/w1280/3N5QNUqS76GFYNoEayfkkJyAyTN.jpg",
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
        thumb: "https://image.tmdb.org/t/p/w500/iOdcXYSVzBgmBJzNIlIMOZ6fz0F.jpg",
        backdrop: "https://image.tmdb.org/t/p/w1280/zh6IdheEYinU4TPtorWsjx6qPQE.jpg",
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
        thumb: "https://image.tmdb.org/t/p/w500/zGTfMwG112BC66mpaveVxoWPOaB.jpg",
        backdrop: "https://image.tmdb.org/t/p/w1280/f7DQup7q7HlK8AFw0XsoXakvqla.jpg",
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
        thumb: "https://image.tmdb.org/t/p/w500/rXTqhpkpj6E0YilQ49PK1SSqLhm.jpg",
        backdrop: "https://image.tmdb.org/t/p/w1280/7I6VUdPj6tQECNHdviJkUHD2u89.jpg",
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
        thumb: "https://image.tmdb.org/t/p/w500/hBKxN5Z8gRo2am0whMeQlPv19K4.jpg",
        backdrop: "https://image.tmdb.org/t/p/w1280/628Dep6AxEtDxjZoGP78TsOxYbK.jpg",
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
        titulo: "Top Gun: Maverick",
        genero: "Ação • Drama • Aviação",
        cor: "#1f4068",
        thumb: "https://image.tmdb.org/t/p/w500/kPbuLGVSJHATkW9fX9L3h1wM0Pa.jpg",
        backdrop: "https://image.tmdb.org/t/p/w1280/AaV1YIdWKnjAIAOe8UUKBFm327v.jpg",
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
        titulo: "Mad Max: Estrada da Fúria",
        genero: "Ação • Ficção Pós-Apocalíptica • Aventura",
        cor: "#1b262c",
        thumb: "https://image.tmdb.org/t/p/w500/tH64gzAHDFg7EFcgfkkZyHdGM5P.jpg",
        backdrop: "https://image.tmdb.org/t/p/w1280/uT895WNwm0aIJRtGizcQhrejWUo.jpg",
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
        thumb: "https://image.tmdb.org/t/p/w500/rABcQMa8m67EJslknSlMfE3BP8L.jpg",
        backdrop: "https://image.tmdb.org/t/p/w1280/coru98UcFBzJIU7bxZguxaePgu0.jpg",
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
        thumb: "https://image.tmdb.org/t/p/w500/yabOguSrb8ffUXCkI6t8Rw7xtSh.jpg",
        backdrop: "https://image.tmdb.org/t/p/w1280/9udCLTxTFl28RxnK8Q05E154ZGa.jpg",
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
        thumb: "https://image.tmdb.org/t/p/w500/9H8PNc4JJRjPnfSh8gGukD0CbqQ.jpg",
        backdrop: "https://image.tmdb.org/t/p/w1280/4HWAQu28e2yaWrtupFPGFkdNU7V.jpg",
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
        thumb: "https://image.tmdb.org/t/p/w500/v4QfYZMACODlWul9doN9RxE99ag.jpg",
        backdrop: "https://image.tmdb.org/t/p/w1280/z2uuQasY4gQJ8VDAFki746JWeQJ.jpg",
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
        thumb: "https://image.tmdb.org/t/p/w500/4ca2o7afA65YGoc9hsmwobIivsQ.jpg",
        backdrop: "https://image.tmdb.org/t/p/w1280/iYqoT9VBGdGTuLl3cjfbG7ZXDkP.jpg",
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
        thumb: "https://image.tmdb.org/t/p/w500/fQICeppytmblDIZeDZZpiodn1VX.jpg",
        backdrop: "https://image.tmdb.org/t/p/w1280/sW7VOrkHKYIeV9PaYc5IqGU2XK8.jpg",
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
        thumb: "https://image.tmdb.org/t/p/w500/wonYMeHauhrxSi5UTOtj5L479mS.jpg",
        backdrop: "https://image.tmdb.org/t/p/w1280/gJbTXKNTL6O7r7PzF6ZRkJGBlPp.jpg",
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
        thumb: "https://image.tmdb.org/t/p/w500/hR4dXPlWq5Nekwjqbp3gFGeiiZS.jpg",
        backdrop: "https://image.tmdb.org/t/p/w1280/pYgj8e2Y6RufnSyOA6OnzmxFXxZ.jpg",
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
        thumb: "https://image.tmdb.org/t/p/w500/A0RoSZh8PEYJgDMgM2EV7Ycz3dR.jpg",
        backdrop: "https://image.tmdb.org/t/p/w1280/bBQHALHRAaaORlPNXv7fNcRXYdx.jpg",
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
