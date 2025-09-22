function App(){
  function fetchh(){
    fetch('https://nekos.best/api/v2/neko')
  .then(response => response.json())
  // .then(json => console.log(json.results[0].url))
  .then(json => {
        const imageUrl = json.results[0].url;
        document.getElementById('image-container').innerHTML = `<a href="${imageUrl}"><img src="${imageUrl}"/></a>`;
      });


  }
  return(
    <>
      <h2>Click here for random Anime photo!!</h2>
      <button onClick={fetchh}>Click Me!!</button><br></br>
      <div id="image-container"></div>
    </>
  )
}
export default App