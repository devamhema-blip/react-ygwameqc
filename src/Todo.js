import { useSelector, useDispatch } from 'react-redux';
import React, { useState } from 'react';
import { addTodo, deleteTodo, updateTodo } from './store/todoSlice';

export const Todo = () => {
  const dispatch = useDispatch();
  const dataValue = useSelector((state) => {
    return state.todo;
  });
  console.log(dataValue);
  const [value, setValue] = useState('');
  const [editId, setEditId] = useState(0);

  const handleChange = (data) => {
    dispatch(addTodo(data));
    setValue('');
  };

  const handleUpdate = (val) => {
    setEditId(val.id);
    setValue(val.text);
  };

  const handleEdit = (updatedVal) => {
    dispatch(updateTodo({ id: editId, text: updatedVal }));
    setValue('');
    setEditId(0);
  };
  return (
    <>
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      {editId === 0 ? (
        <button onClick={() => handleChange(value)}>Add the text</button>
      ) : (
        <button onClick={() => handleEdit(value)}>update Text</button>
      )}
      {dataValue &&
        dataValue.map((val) => (
          <div key={val.id}>
            <p >{val.text}</p>
            <button onClick={() => handleUpdate(val)}>edit</button>
            <button onClick={() => dispatch(deleteTodo(val.id))}>delete</button>
          </div>
        ))}
    </>
  );
};
