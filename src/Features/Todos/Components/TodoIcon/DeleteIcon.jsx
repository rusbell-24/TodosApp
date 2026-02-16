import React from "react";
import {TodoIcon} from '.';

function DeleteIcon({ onDelete }) {
  return (
    <TodoIcon 
        type="delete" 
        color="#F1F5F9"
        onClick={onDelete}
    />
  );
}

export { DeleteIcon };