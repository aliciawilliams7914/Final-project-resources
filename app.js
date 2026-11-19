async function getData() {
  const promise = await fetch('https://www.omdbapi.com/?s=marvel&apikey=b9e2239');
 console.log(promise);

const data = await promise.json();
console.log(data);
}

getData();
