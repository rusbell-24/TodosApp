import React from 'react';
import { CreateTodoButton } from '../Features/Todos/Components/CreateTodoButton/CreateTodoButton';
import { TodoCounter } from '../Features/Todos/Components/TodoCounter/TodoCounter'; 
import { TodoItem } from '../Features/Todos/Components/TodoItem/TodoItem';
import { TodoList } from '../Features/Todos/Components/TodoList/TodoList';
import { TodoSearch } from '../Features/Todos/Components/TodoSearch/TodoSearch';
import { TodosLoading } from '../Features/Todos/Components/TodosLoading/TodoLoading';
import { TodosError } from '../Features/Todos/Components/TodosError/TodoError';
import { EmptyTodos } from '../Features/Todos/Components/EmptyTodos/EmptyTodos';
import { Modal } from '../Features/Todos/Components/Modal/Modal';
import { TodoForm } from '../Features/Todos/Components/TodoForm/TodoForm';
import { TodoContext } from './TodoContext';

function AppUI() {

  const { 
    loading, 
    error, 
    searchedTodos, 
    completeTodo, 
    deleteTodo,
    openModal,
    setOpenModal, 
  } = React.useContext(TodoContext);

    return (
    <>

      <TodoCounter />
      <TodoSearch />

      <TodoList>
        {loading && (
          <>
            <TodosLoading/>
            <TodosLoading/>
            <TodosLoading/>
          </>
          )}
        {error && <TodosError/>}
        {!loading && !searchedTodos.length && <EmptyTodos message="No hay TODOs que mostrar"/>}

        {searchedTodos.map(todo => (
          <TodoItem 
          key={todo.text} 
          text={todo.text} 
          completed={todo.completed} 
          onComplete={() => completeTodo(todo.text)}
          onDelete={() => deleteTodo(todo.text)}
          />
        ))}
      </TodoList>

      <CreateTodoButton setOpenModal={setOpenModal} />

      {openModal && (
        <Modal>
          <TodoForm />
        </Modal>
      )}

    </>
  );
}


export { AppUI };