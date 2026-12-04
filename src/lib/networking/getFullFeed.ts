import {
  type CollectionReference,
  getDocs,
  getDocsFromCache,
  query,
} from "firebase/firestore";
import { convertFromDoc, resolveTask } from "./convertDoc";

export default async function GetFullFeed(
  collection: CollectionReference,
  usingCache: boolean = false,
) {
  console.log(
    `Full Feed ${usingCache ? "local" : "remote"} request for collection: ${collection.path}`,
  );
  const query_ = query(collection);
  const docs = usingCache
    ? await getDocsFromCache(query_)
    : await getDocs(query_);

  if (docs.empty) {
    console.log("No docs for collection:", collection.path);
    return [];
  }

  return docs.docs.map((doc) => {
    if (!doc.exists()) {
      console.log("A doc didn't exist? When doing a full feed refresh");
      return null;
    }
    return resolveTask(convertFromDoc(doc.data(), doc.id));
  });
}
