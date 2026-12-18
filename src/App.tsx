function App() {
  function betterThanAverage(classPoints: number[], yourPoints: number): boolean {
    const average = classPoints.reduce((a, b) => a + b, 0) / classPoints.length;

    return yourPoints > average;
  }

  console.log(betterThanAverage([100, 40, 34, 57, 29, 72, 57, 88], 75));

  return (
    <div>
      <h1>testvite</h1>
    </div>
  );
}

export default App;
