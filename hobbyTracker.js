const hobbyLog = [
  { day: "Monday", hobby: "drawing", minutes: 30, mood: "focused" },
  { day: "Tuesday", hobby: "reading", minutes: 20, mood: "relaxed" },
  { day: "Wednesday", hobby: "gaming", minutes: 45, mood: "excited" },
  { day: "Thursday", hobby: "drawing", minutes: 25, mood: "creative" },
  { day: "Friday", hobby: "reading", minutes: 35, mood: "calm" }
];

//this function adds up all the minutes of each session
function totalTime(log) {
  // reduce goes through the whole array one item at a time and keeps
  // a running total in "sum". it starts at 0 (that's the second argument)
  // and by the end sum = all the minutes added together
  return log.reduce((sum, session) => sum + session.minutes, 0);
}

// this function gets a list of hobbies with no repeats
function uniqueHobbies(log) {
  // map makes a new array that's just the hobby name from each entry
  // so instead of 5 objects we get 5 strings like "drawing", "reading", etc
  const names = log.map(entry => entry.hobby);

  // Set() gets rid of duplicates automatically, but it's not a real array
  // so I have to use ...  to turn it back into one. still a little
  // confusing why you can't just filter for duplicates instead but this
  // way is shorter
  return [...new Set(names)];
}

// gets sessions that went longer than however many minutes you pass in
function longSessions(log, minMinutes) {
  // filter checks every entry and only keeps the ones where the
  // condition is true. anything false just gets left out
  return log.filter(entry => entry.minutes > minMinutes);
}
// counts how many sessions had a certain mood
function countMood(log, moodType) {
  // filter first to only get matching moods, then .length just
  // counts how many are left in that new array
  return log.filter(entry => entry.mood === moodType).length;
}

// IMPROVEMENT IDEA:
// longSessions and countMood are basically doing the same first step
// (filter) and then just using the result differently. probably could
// make one helper function that just filters, and reuse it in both
// instead of writing .filter() twice. also "longSessions" is kind of a
// vague name, maybe something like sessionsOverMinutes would be clearer

console.log("Total time spent:", totalTime(hobbyLog), "minutes");
console.log("Unique hobbies:", uniqueHobbies(hobbyLog));
console.log("Sessions longer than 30 min:", longSessions(hobbyLog, 30));
console.log("Number of relaxed sessions:", countMood(hobbyLog, "relaxed"));
