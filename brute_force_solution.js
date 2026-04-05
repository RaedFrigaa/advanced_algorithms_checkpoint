function bruteForceMaxTasks(tasks) {
  let maxCount = 0;

  function isValid(schedule) {
    // Sort by start time
    schedule.sort((a, b) => a.start - b.start);

    for (let i = 1; i < schedule.length; i++) {
      if (schedule[i].start < schedule[i - 1].end) {
        return false;
      }
    }
    return true;
  }

  function backtrack(index, current) {
    if (index === tasks.length) {
      if (isValid([...current])) {
        maxCount = Math.max(maxCount, current.length);
      }
      return;
    }

    // Include current task
    current.push(tasks[index]);
    backtrack(index + 1, current);
    current.pop();

    // Exclude current task
    backtrack(index + 1, current);
  }

  backtrack(0, []);
  return maxCount;
}

// Example usage
const tasksBrute = [
  { start: 1, end: 3 },
  { start: 2, end: 5 },
  { start: 4, end: 6 },
  { start: 6, end: 7 },
  { start: 5, end: 9 },
  { start: 8, end: 10 },
];

console.log("Brute Force result:", bruteForceMaxTasks([...tasksBrute])); // Output: 4
