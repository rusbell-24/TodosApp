import React from 'react';
import { TodoContext } from '../../../../App/TodoContext';
import './TodoCounter.css';

function TodoCounter() {

  const { totalTodos, completedTodos } = React.useContext(TodoContext);
  return (
    <h1 className='TodoCounter'>
      {
        completedTodos === totalTodos
        ? '¡Has completado todos tus TODOS! 🎉'
        : (<>Has completado <span>{completedTodos}</span> de <span>{totalTodos}</span> TODOS</>)
      }
      </h1>
  );
}

export { TodoCounter }; ;