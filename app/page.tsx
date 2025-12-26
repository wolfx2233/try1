'use client'

import useSWR from 'swr'
import { Formik, Form, Field } from 'formik'


const fetcher = (url: string) => fetch(url).then(res => res.json());

const page = () => {


  const { data: tasks, mutate } = useSWR('/api/tasks', fetcher)

  const handleToggle = async (taskId: number) => {
    mutate(
      (prev: any[]) =>
        prev.map(task =>
          task.id === taskId
            ? { ...task, completed: !task.completed }
            : task
        ),
      false
    )
    await fetch('/api/tasks', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: taskId }),
    })
  }


  return (
    <section className='py-2 max-w-3xl mx-auto'>

      <div>
        <h1 className='text-[1.2em] font-semibold'>To Do App</h1>
      </div>

      <div className='notes-create w-full border-2 px-4 py-6
      border-zinc-800 rounded-lg mt-6'>
        <Formik
          initialValues={{ title: '' }}
          onSubmit={async (values, { resetForm }) => {
            const res = await fetch('/api/tasks', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(values),
            })

            const newTask = await res.json()

            mutate((prev: any) => [...(prev || []), newTask], false)
            resetForm()
          }}>
          <Form className='flex flex-col'>
            <label>Task Title</label>
            <Field type="text" name='title' placeholder='Task Title'
              className='mt-1 border px-4 py-2 rounded-sm border-zinc-700' />

            <button
              className='border mt-2 py-2 rounded-full bg-zinc-900 border-zinc-700
            hover:bg-zinc-800 duration-200 ease-in-out'
              type="submit"
            >Add</button>
          </Form>

        </Formik>
      </div>

      <div className="notes-container mt-8">
        <h2 className='text-[1.2em] font-semibold'>Tasks</h2>
        <div className="mt-6 card flex gap-2">
          {tasks?.length === 0 && (
            <p className='text-zinc-500'>No task yet</p>
          )}

          {tasks?.map((task: any) => (
            <div key={task.id} className='card flex gap-2 items-center'>
              <input type="checkbox" checked={task.completed} onChange={() => handleToggle(task.id)} />
              <h2 className={`${task.completed ? 'line-through text-zinc-500' : ''}`}>{task.title}</h2>
            </div>
          ))}
        </div>
      </div>

    </section>
  )
}

export default page