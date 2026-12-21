
import { Button } from '@chakra-ui/react'
import './App.css'
import { useEffect } from 'react'
import { GetAllTodo } from './lib/todo';

function App() {

  useEffect(() => {
    const getAllTodos = async() => {
      const todos = await GetAllTodo();
    }

    getAllTodos();
  }, []);

  return (
    <>
        <Button colorPalette="teal">ボタン</Button>
    </>
  )
}

export default App
