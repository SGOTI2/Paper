import { doc, setDoc, type Timestamp } from "firebase/firestore";
import { db } from "./firebase";

export type TaskData = {
  status: number;
  name: string;
  subteam: number;
  priority: number;
  pid: number;
  quantity: number;
  due: Timestamp;
  owner: number;
  machine: number;
};

export default async function sendTask(data: TaskData) {
  await setDoc(doc(db!, "parts", data.pid.toString()), data);
}
