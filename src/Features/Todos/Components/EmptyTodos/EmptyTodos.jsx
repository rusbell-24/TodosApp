import React from 'react';
import './EmptyTodos.css';

function EmptyTodos({message}) {

  
  return (
    <p className='EmptyTodos'>{message}</p>
  );
}

export { EmptyTodos };