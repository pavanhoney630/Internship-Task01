function solution(D) {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const daySums = Object.fromEntries(days.map(d => [d, null])); // start with null

  // 1️⃣ Sum values for days present in D
  for (const [dateStr, value] of Object.entries(D)) {
    const dayIndex = (new Date(dateStr).getDay() + 6) % 7; 
    // JS getDay(): 0=Sun, so shift to make 0=Mon
    const dayName = days[dayIndex];
    if (daySums[dayName] == null) {
      daySums[dayName] = value;
    } else {
      daySums[dayName] += value;
    }
  }

  // 2️⃣ Fill missing days with mean of prev & next (loop until all filled)
  while (Object.values(daySums).some(v => v == null)) {
    for (let i = 0; i < days.length; i++) {
      if (daySums[days[i]] == null) {
        const prev = (i - 1 + 7) % 7;
        const next = (i + 1) % 7;
        if (daySums[days[prev]] != null && daySums[days[next]] != null) {
          daySums[days[i]] = Math.floor((daySums[days[prev]] + daySums[days[next]]) / 2);
        }
      }
    }
  }
  

  return daySums;
}
console.log(
  solution({
    '2020-01-01': 4,
    '2020-01-02': 4,
    '2020-01-03': 6,
    '2020-01-04': 8,
    '2020-01-05': 2,
    '2020-01-06': -6,
    '2020-01-07': 2,
    '2020-01-08': -2
  })
);