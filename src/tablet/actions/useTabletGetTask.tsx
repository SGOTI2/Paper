import { useState } from "react";
import BigNumpad from "../BigNumpad";
import GetFullFeed from "../../lib/networking/getFullFeed";
import type { Task } from "../../lib/Task";
import { Link } from "react-router";
import { collection } from "firebase/firestore";
import { db } from "../../lib/networking/firebase";

export default function useTabletGetTask(title: string, desc: string) {
  const [task, setTask] = useState<Task>();
  const [problems, setProblems] = useState<string>();

  async function findPart(partNumber: number) {
    if (!partNumber) return setProblems("Enter a number please");
    const tasks = (await GetFullFeed(collection(db!, "parts"), true).then((tasks) => tasks.filter((t) => t && t.part === partNumber))).filter((v) => v != undefined);
    if (tasks.length !== 0)
      return setTask(tasks[0]);
    
    setProblems("Could not find that part")
  }

  function goBack() {
    setTask(undefined);
    setProblems(undefined);
  }

  return {
    task: task,
    goBack: goBack,
    taskOverlay: <div className="flex items-center justify-center h-full w-full">
      <div className="p-5 flex flex-col lg:flex-row justify-between items-center lg:mx-16 lg:h-full lg:w-full xl:mx-32">
        <div className="me-auto lg:me-3">
          <h1 className="text-7xl font-bold mb-3 min-w-0 text-wrap">{title}</h1>
          <p className="text-3xl text-gray-500 mb-3">{desc}</p>
          {problems && <p className="bg-red-500 rounded-full py-4 px-5 mb-3 text-xl">{problems}</p>}
          <Link to="/tablet/home/" className="my-3 py-4 bg-blue-500 rounded-xl text-xl px-6 cursor-pointer inline-block">Go Back</Link>
        </div>
        <BigNumpad defaultNumber={0} onSubmit={findPart} usePartPrefix/>
      </div>
    </div>
  }
}