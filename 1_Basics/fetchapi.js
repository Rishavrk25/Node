fetch("https://jsonplaceholder.typicode.com/todos")
  .then((data) => data.json())
  .then((json) => console.log(json));