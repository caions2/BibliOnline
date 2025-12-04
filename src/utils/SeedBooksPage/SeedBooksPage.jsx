import { collection, doc, setDoc } from "firebase/firestore";
import { db } from "../../services/firebase";

const books = [
  {
    id: "livro01",
    title: "O Senhor dos Anéis: A Sociedade do Anel",
    author: "J.R.R. Tolkien",
    description: "Primeiro volume da saga épica da Terra-média.",
    stock: 5,
    price: 39.90
  },
  {
    id: "livro02",
    title: "1984",
    author: "George Orwell",
    description: "Um clássico distópico sobre vigilância extrema.",
    stock: 8,
    price: 29.50
  },
  {
    id: "livro03",
    title: "Dom Quixote",
    author: "Miguel de Cervantes",
    description: "A obra-prima que inaugura o romance moderno.",
    stock: 4,
    price: 49.00
  },
  {
    id: "livro04",
    title: "O Pequeno Príncipe",
    author: "Antoine de Saint-Exupéry",
    description: "Uma história tocante sobre amor e amizade.",
    stock: 10,
    price: 19.90
  },
  {
    id: "livro05",
    title: "A Guerra dos Tronos",
    author: "George R. R. Martin",
    description: "O primeiro livro das Crônicas de Gelo e Fogo.",
    stock: 6,
    price: 59.90
  },
  {
    id: "livro06",
    title: "Harry Potter e a Pedra Filosofal",
    author: "J.K. Rowling",
    description: "Primeiro livro da saga do jovem bruxo.",
    stock: 12,
    price: 34.90
  },
  {
    id: "livro07",
    title: "A Revolução dos Bichos",
    author: "George Orwell",
    description: "Uma crítica política em forma de fábula.",
    stock: 7,
    price: 24.90
  },
  {
    id: "livro08",
    title: "O Hobbit",
    author: "J.R.R. Tolkien",
    description: "A aventura de Bilbo Bolseiro antes do Senhor dos Anéis.",
    stock: 5,
    price: 39.90
  },
  {
    id: "livro09",
    title: "O Código Da Vinci",
    author: "Dan Brown",
    description: "Um thriller conspiratório mundialmente famoso.",
    stock: 6,
    price: 32.90
  },
  {
    id: "livro10",
    title: "O Alquimista",
    author: "Paulo Coelho",
    description: "Uma jornada de autoconhecimento e destino.",
    stock: 9,
    price: 22.90
  },
  {
    id: "livro11",
    title: "It: A Coisa",
    author: "Stephen King",
    description: "Um terror psicológico sobre um mal ancestral.",
    stock: 3,
    price: 69.90
  },
  {
    id: "livro12",
    title: "O Nome do Vento",
    author: "Patrick Rothfuss",
    description: "A história do mago lendário Kvothe.",
    stock: 5,
    price: 54.00
  },
  {
    id: "livro13",
    title: "Duna",
    author: "Frank Herbert",
    description: "A maior ficção científica já escrita.",
    stock: 4,
    price: 44.90
  },
  {
    id: "livro14",
    title: "Moby Dick",
    author: "Herman Melville",
    description: "A clássica caçada à baleia branca.",
    stock: 2,
    price: 52.00
  },
  {
    id: "livro15",
    title: "Orgulho e Preconceito",
    author: "Jane Austen",
    description: "Um romance histórico sobre amor e sociedade.",
    stock: 11,
    price: 27.90
  },
  {
    id: "livro16",
    title: "A Metamorfose",
    author: "Franz Kafka",
    description: "A perturbadora transformação de Gregor Samsa.",
    stock: 8,
    price: 18.90
  },
  {
    id: "livro17",
    title: "O Homem mais Rico da Babilônia",
    author: "George S. Clason",
    description: "Um livro sobre educação financeira.",
    stock: 7,
    price: 21.90
  },
  {
    id: "livro18",
    title: "Sherlock Holmes: Um Estudo em Vermelho",
    author: "Arthur Conan Doyle",
    description: "A primeira aventura do famoso detetive.",
    stock: 10,
    price: 23.50
  },
  {
    id: "livro19",
    title: "Neuromancer",
    author: "William Gibson",
    description: "O marco inicial do cyberpunk.",
    stock: 3,
    price: 41.00
  },
  {
    id: "livro20",
    title: "O Morro dos Ventos Uivantes",
    author: "Emily Brontë",
    description: "Um romance intenso sobre paixão e vingança.",
    stock: 9,
    price: 26.90
  }
];

export default function SeedBooksPage() {
  async function insertBooks() {
    for (const book of books) {
      await setDoc(doc(collection(db, "books"), book.id), book);
    }
    alert("Livros inseridos com sucesso!");
  }

  insertBooks();

  return (
    <div style={{ padding: 20 }}>
      <h1>Inserindo livros no Firestore...</h1>
      <p>Você pode fechar essa página quando aparecer o alerta.</p>
    </div>
  );
}
