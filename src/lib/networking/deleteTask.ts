import { deleteDoc, doc } from "firebase/firestore";
import { db } from "./firebase";

export default async function deleteTask(pid: number) {
  await deleteDoc(doc(db!, "parts", pid.toString()));
}
