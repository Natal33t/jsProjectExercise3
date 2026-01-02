const randomNumber = Math.random();
const range = 33 - 3 + 1;
//Q1: We added a 1 because when we generate the random number and use Math.floor, it will always round down
const randomRange = randomNumber * range;
//Q2: This gets us a number in our range by granting us the bottom end of our range(which is 0), and the top end (which is 30)
const roundRandom = Math.floor(randomRange);
//Q3: We use Math.floor specifically because it consistently grants us consistency when understanding what direction our numbers will round
const finalShift = roundRandom + 3;