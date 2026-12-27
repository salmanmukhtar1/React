// This file is loaded only when somebody opens the chart
function HeavyChart() {
  return (
    <svg width="200" height="100" role="img" aria-label="Goals: 3, 7 and 5">
      {[3, 7, 5].map((goals, index) => (
        <rect key={index} x={index * 60 + 10} y={100 - goals * 12} width="40" height={goals * 12} fill="royalblue" />
      ))}
    </svg>
  );
}

export default HeavyChart;
