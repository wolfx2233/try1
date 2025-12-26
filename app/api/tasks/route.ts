import { NextResponse } from "next/server"

let tasks: any[] = []

export async function GET(){
    return NextResponse.json(tasks)
}

export async function POST(req:Request){
    const body = await req.json()

    const newTask = {
        id: Date.now(),
        title: body.title,
        completed: false,
    }

    tasks.push(newTask)
    return NextResponse.json(newTask, {status: 201})
}