// AND DON'T FORGET TO **SMASH** THAT LIKE BUTTON!!!!!

import type { Unsubscribe } from "firebase/database";
import { type CollectionReference, onSnapshot } from "firebase/firestore";
import type { Task } from "../networking/types";
import { convertFromDoc, resolveTask } from "./convertDoc";

export default function subscribe(
  query: CollectionReference,
  addNewTask: (newTask: Task, del: boolean) => void,
): Unsubscribe {
  return onSnapshot(query, (docs) => {
    docs.docChanges().forEach((doc) => {
      if (doc.type === "added" || doc.type === "modified") {
        addNewTask(
          resolveTask(convertFromDoc(doc.doc.data(), doc.doc.id)),
          false,
        );
      } else if (doc.type === "removed") {
        addNewTask({ id: doc.doc.id } as Task, true);
      }
    });
  });
}
