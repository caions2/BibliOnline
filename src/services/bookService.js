import { db } from "./firebase";
import { collection, getDocs, doc, updateDoc } from "firebase/firestore";


export const getBooks = async () => {
const snap = await getDocs(collection(db, 'books'));
return snap.docs.map(d => ({ id: d.id, ...d.data() }));
};


export const updateBookStock = async (bookId, newStock) => {
const ref = doc(db, 'books', bookId);
await updateDoc(ref, { stock: newStock });}