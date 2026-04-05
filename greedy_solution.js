function greedyMaxTasks(tasks) {
  // Sort tasks by their end time
  tasks.sort((a, b) => a.end - b.end);

  let count = 0;
  let lastEnd = -Infinity;

  for (const task of tasks) {
    if (task.start >= lastEnd) {
      count++;
      lastEnd = task.end;
    }
  }

  return count;
}

// Example usage
const tasksGreedy = [
  { start: 1, end: 3 },
  { start: 2, end: 5 },
  { start: 4, end: 6 },
  { start: 6, end: 7 },
  { start: 5, end: 9 },
  { start: 8, end: 10 },
];

console.log("Greedy result:", greedyMaxTasks([...tasksGreedy])); // Output: 4
