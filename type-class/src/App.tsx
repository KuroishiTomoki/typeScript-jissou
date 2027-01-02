
import './App.css'
import { useEffect, useState } from 'react'
import { GetAllTodo } from './lib/todo';
import type { Todo } from './domain/todo';

import { Table } from "@chakra-ui/react"

function App() {

  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const getAllTodos = async() => {
      const todos = await GetAllTodo();
      setTodos(todos);
      console.log(todos);
      setLoading(false);
    }

    getAllTodos();
  }, []);

  if(loading){
    return <div>Loading...</div>
  }

  return (
    <>
      <h1 data-testid="title">Todo List</h1>
      <Table.Root data-testid="table">
        <Table.Header>
          <Table.Row>
            <Table.ColumnHeader>Title</Table.ColumnHeader>
            <Table.ColumnHeader>Done</Table.ColumnHeader>
            <Table.ColumnHeader>CreateAt</Table.ColumnHeader>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {todos.map((todo) => (
            <Table.Row key={todo.id}>
              <Table.Cell>{todo.title}</Table.Cell>
              <Table.Cell>{todo.done ? "TRUE" : "FALSE"}</Table.Cell>
              <Table.Cell>{todo.create_at}</Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table.Root>
    </>
  )
}

export default App
