function TodoList({todos, removeTodo}) {
    
    //Takes the todos list as a prop and displays each item in a list
    return (
        <>
            <ul className="todos-ul">
                {todos.map((todo) => ( 
                        <li key={todo.id} className="todos-li">
                            {todo.text}
                            <button onClick={() => removeTodo(todo.id)}>Delete</button>
                        </li>
                ))}               
            </ul>
        </>
    );
}

export default TodoList;