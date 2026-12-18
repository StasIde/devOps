function App() {
  function betterThanAverage(classPoints: number[], yourPoints: number): boolean {
    const average = classPoints.reduce((a, b) => a + b, 0) / classPoints.length;

    return yourPoints > average;
  }


  return (
    <div>
      <h1>testvite</h1>
    </div>
  );
}

export default App;
