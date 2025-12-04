import { db } from "./services/firebase.js";
import { collection, doc, setDoc } from "firebase/firestore";

async function inserirLivros() {
  const livros = [
    {
      title: "O Senhor dos Anéis: A Sociedade do Anel",
      author: "J.R.R. Tolkien",
      year: 1954,
      price: 29.90,
      description: "Primeiro volume da épica aventura na Terra-média.",
      category: "Fantasia",
      available: true,
      image: null
    },
    {
      title: "1984",
      author: "George Orwell",
      year: 1949,
      price: 19.90,
      description: "Um clássico distópico sobre totalitarismo e vigilância.",
      category: "Ficção Científica",
      available: true,
      image: null
    },
    {
      title: "Dom Casmurro",
      author: "Machado de Assis",
      year: 1899,
      price: 14.90,
      description: "A história de Bentinho e Capitu, clássica da literatura brasileira.",
      category: "Romance",
      available: true,
      image: null
    },
    {
      title: "O Pequeno Príncipe",
      author: "Antoine de Saint-Exupéry",
      year: 1943,
      price: 17.90,
      description: "Uma fábula filosófica sobre amizade e amor.",
      category: "Infantil / Filosofia",
      available: true,
      image: null
    },
    {
      title: "Harry Potter e a Pedra Filosofal",
      author: "J.K. Rowling",
      year: 1997,
      price: 24.90,
      description: "Primeiro livro da saga do jovem bruxo Harry Potter.",
      category: "Fantasia",
      available: true,
      image: null
    },
    {
      title: "O Hobbit",
      author: "J.R.R. Tolkien",
      year: 1937,
      price: 22.50,
      description: "Bilbo Bolseiro embarca em uma inesperada aventura.",
      category: "Fantasia",
      available: true,
      image: null
    },
    {
      title: "A Revolução dos Bichos",
      author: "George Orwell",
      year: 1945,
      price: 16.90,
      description: "Uma sátira sobre regimes autoritários, representados por animais.",
      category: "Fábula / Política",
      available: true,
      image: null
    },
    {
      title: "O Código Da Vinci",
      author: "Dan Brown",
      year: 2003,
      price: 27.90,
      description: "Um thriller envolvendo símbolos, sociedades secretas e mistérios históricos.",
      category: "Suspense",
      available: true,
      image: null
    },
    {
      title: "Percy Jackson e o Ladrão de Raios",
      author: "Rick Riordan",
      year: 2005,
      price: 21.90,
      description: "A aventura do semideus Percy Jackson contra monstros mitológicos.",
      category: "Fantasia",
      available: true,
      image: null
    },
    {
      title: "O Alquimista",
      author: "Paulo Coelho",
      year: 1988,
      price: 18.90,
      description: "Santiago parte em uma jornada espiritual em busca de seu tesouro.",
      category: "Ficção / Filosofia",
      available: true,
      image: null
    },
    {
      title: "A Culpa é das Estrelas",
      author: "John Green",
      year: 2012,
      price: 23.90,
      description: "Um romance emocionante sobre amor e superação.",
      category: "Romance",
      available: true,
      image: null
    },
    {
      title: "Sherlock Holmes: Um Estudo em Vermelho",
      author: "Arthur Conan Doyle",
      year: 1887,
      price: 15.90,
      description: "A primeira aventura do famoso detetive Sherlock Holmes.",
      category: "Mistério / Policial",
      available: true,
      image: null
    },
    {
      title: "A Menina que Roubava Livros",
      author: "Markus Zusak",
      year: 2005,
      price: 26.90,
      description: "Uma história emocionante narrada pela própria Morte.",
      category: "Drama",
      available: true,
      image: null
    },
    {
      title: "O Nome do Vento",
      author: "Patrick Rothfuss",
      year: 2007,
      price: 34.90,
      description: "A jornada de Kvothe, um dos maiores magos da fantasia moderna.",
      category: "Fantasia",
      available: true,
      image: null
    },
    {
      title: "Jogos Vorazes",
      author: "Suzanne Collins",
      year: 2008,
      price: 24.50,
      description: "Katniss Everdeen luta pela sobrevivência em um torneio mortal.",
      category: "Distopia",
      available: true,
      image: null
    },
    {
      title: "O Morro dos Ventos Uivantes",
      author: "Emily Brontë",
      year: 1847,
      price: 20.90,
      description: "Um romance intenso sobre amor, ódio e vingança.",
      category: "Romance",
      available: true,
      image: null
    },
    {
      title: "Drácula",
      author: "Bram Stoker",
      year: 1897,
      price: 18.50,
      description: "O clássico romance de terror que criou o mito do vampiro moderno.",
      category: "Terror",
      available: true,
      image: null
    },
    {
      title: "Frankenstein",
      author: "Mary Shelley",
      year: 1818,
      price: 17.50,
      description: "A história do cientista que cria vida e sofre suas consequências.",
      category: "Terror / Filosofia",
      available: true,
      image: null
    },
    {
      title: "O Silmarillion",
      author: "J.R.R. Tolkien",
      year: 1977,
      price: 32.90,
      description: "A mitologia completa do universo criado por Tolkien.",
      category: "Fantasia",
      available: true,
      image: null
    },
    {
      title: "As Crônicas de Nárnia",
      author: "C.S. Lewis",
      year: 1950,
      price: 28.90,
      description: "A aventura clássica iniciada com O Leão, a Feiticeira e o Guarda-Roupa.",
      category: "Fantasia",
      available: true,
      image: null
    }
  ];

  try {
    const colecao = collection(db, "books");

    for (let i = 0; i < livros.length; i++) {
      await setDoc(doc(colecao, `livro${String(i + 1).padStart(2, "0")}`), livros[i]);
      console.log(`Livro ${i + 1} inserido com sucesso!`);
    }

    console.log("Todos os livros foram inseridos!");
  } catch (error) {
    console.error("Erro ao inserir livros:", error);
  }
}

inserirLivros();
