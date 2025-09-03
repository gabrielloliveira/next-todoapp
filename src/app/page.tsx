"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { FloatButton } from "@/components/float-button";
import { useEffect, useState } from "react";
import { Task } from "@/domain/tasks/task";
import { onTaskCreated } from "@/core/events";
import { taskRepository } from "@/domain/tasks";

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const reloadTasks = () => {
    const storedTasks = taskRepository.list();
    console.log("Tasks loaded:", storedTasks);
    setTasks(storedTasks.map((t) => ({ ...t })));
  };
  useEffect(() => {
    reloadTasks();
    const onSubmit = onTaskCreated((task) => {
      taskRepository.add(task);
      reloadTasks();
    });
    return () => {
      onSubmit();
    };
  }, []);
  return (
    <div className="p-4">
      <div className="flex justify-center">
        <h1 className="text-2xl font-bold">Todo List App</h1>
      </div>
      <div className="flex justify-center container mx-auto px-4 my-4">
        <div className="w-full max-w-lg">
          {tasks.map((task) => (
            <Card className="my-4" key={task.id}>
              <CardHeader>
                <CardTitle>{task.title}</CardTitle>
                <CardDescription>{task.createdAt}</CardDescription>
                <CardAction>
                  <Button>Concluir</Button>
                </CardAction>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
      <FloatButton />
    </div>
  );
}
