async function fetchalldata(){
  let fetchdata = await fetch('https://jsonplaceholder.typicode.com/todos');
  console.log(await fetchdata.json());
}
fetchalldata();
