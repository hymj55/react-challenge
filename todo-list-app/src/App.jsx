  import { useState } from 'react'
  import './App.css'
  import TodoInput from './components/TodoInput.jsx'
  import TodoList from './components/TodoList.jsx'


  function App() {
        
    const [todos, setTodos] = useState([]);     //To Store the todo list

    const [todoId, setTodoId] = useState(0);    //To create unique IDs for todos
    
    //To add a new todo
    const addTodo = (newTodo) => {
      setTodos([...todos, { id: todoId, text: newTodo }]);
      setTodoId(todoId + 1);
    };
    //newTodo parameter receives the inputValue from child component
    //and adds it to the existing list via setTodos

    
    //To remove a todo by ID
    const removeTodo = (id) => {
      setTodos(todos.filter(todo => todo.id !== id)); 
    };

    return (
      <>
        <TodoInput onSubmit={addTodo} />
        <TodoList todos={todos} removeTodo={removeTodo} />
      </>
    );
  }

export default App
