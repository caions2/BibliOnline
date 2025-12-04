export default function BookCard({ book, onRent, onBuy }) {
return (
<div style={{ border: '2px solid cyan', padding: 20, marginBottom: 15, borderRadius: 10 }}>
<h2 style={{ color: 'white' }}>{book.title}</h2>
<p style={{ color: 'white' }}><b>Autor:</b> {book.author}</p>
<p style={{ color: 'white' }}><b>Categoria:</b> {book.category}</p>
<p style={{ color: 'white' }}><b>Preço:</b> R$ {book.price.toFixed(2)}</p>
<p style={{ color: 'white' }}><b>Aluguel:</b> R$ {book.rentPrice.toFixed(2)}</p>
<p style={{ color: 'white' }}><b>Estoque:</b> {book.stock}</p>


<button onClick={onBuy} style={{ marginRight: 10 }}>Comprar</button>
<button onClick={onRent}>Alugar</button>
</div>
);
}