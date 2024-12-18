// src/components/TodoList.js
import { useState, useEffect } from 'react';
import { Button, Card, ListGroup } from 'react-bootstrap';
import TodoItem from './TodoItem';


const TodoList = () => {
  const initialValue = [
    { text: 'Get milk', done: false, id: 1 },
    { text: 'Learn react', done: false, id: 2 },
    { text: 'Go home', done: false, id: 3 }
  ];

  const [list, setList] = useState(() => {
    const localList = localStorage.getItem('list');
    if (localList) return JSON.parse(localList);
    return initialValue;
  });

  useEffect(() => {
    localStorage.setItem('list', JSON.stringify(list));
  }, [list]);

  const [inputValue, setInputValue] = useState('');

  const markAsDone = (id) => {
    const newList = list.map((item) => {
      if (item.id === id) item.done = true;
      return item;
    });
    setList(newList);
  };

  const addTodo = () => {
    const newTodo = { text: inputValue, done: false, id: list.length + 1 };
    setList([...list, newTodo]);
    setInputValue('');
  };

  const deleteTodo = (id) => {
    setList(list.filter((todo) => todo.id !== id));
  };

  const todoItems = list.map((item) => (
    <TodoItem
      key={item.id}
      id={item.id}
      text={item.text}
      done={item.done}
      markAsDone={markAsDone}
      deleteTodo={deleteTodo}
    />
  ));

  const handleKeyUp = (e) => {
    if (e.key === 'Enter') addTodo();
  };

  return (
    <Card>
      <Card.Header>TodoList</Card.Header>
      <Card.Body>
        <ListGroup variant="flush">{todoItems}</ListGroup>
      </Card.Body>
      <Card.Footer>
        <input
          value={inputValue}
          onKeyUp={handleKeyUp}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <Button onClick={addTodo} variant="primary" className="float-end">
          Add
        </Button>
      </Card.Footer>
    </Card>
  );
};

export default TodoList;
