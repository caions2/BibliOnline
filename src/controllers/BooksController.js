import { db } from "../services/firebase";
import { collection, getDocs, updateDoc, doc } from "firebase/firestore";

export async function getAllBooks() {
  const snapshot = await getDocs(collection(db, "books"));
  const books = [];
  snapshot.forEach((docSnap) => {
    books.push({ id: docSnap.id, ...docSnap.data() });
  });
  return books;
}

export async function buyBook(bookId) {
  await updateDoc(doc(db, "books", bookId), { available: false });
}

export async function rentBook(bookId) {
  await updateDoc(doc(db, "books", bookId), { available: false });
}
