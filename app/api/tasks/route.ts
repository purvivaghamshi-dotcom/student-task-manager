import { NextResponse } from "next/server";

let tasks = [
  {
    id: 1,
    title: "Complete React Assignment",
    completed: false
  }
];

export async function GET() {
  return NextResponse.json(tasks);
}

export async function POST(req: Request) {
  const body = await req.json();

  const newTask = {
    id: tasks.length + 1,
    title: body.title,
    completed: false
  };

  tasks.push(newTask);

  return NextResponse.json(newTask);
}

export async function DELETE(req: Request) {
  const body = await req.json();

  tasks = tasks.filter((task) => task.id !== body.id);

  return NextResponse.json({
    message: "Task deleted"
  });
}