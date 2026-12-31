// Turns LeetCode's saved problem list into questions.json (no problem statements: they are copyrighted).
// 1. Open https://leetcode.com/api/problems/all/ in your browser and save it as all.json
// 2. node leetcode/build.js path/to/all.json
const fs = require("fs"), path = require("path");
const rows = JSON.parse(fs.readFileSync(process.argv[2], "utf8")).stat_status_pairs;
const questions = rows
  .map(({ stat, difficulty, paid_only }) => ({
    number: stat.frontend_question_id,
    name: stat.question__title,
    difficulty: ["Easy", "Medium", "Hard"][difficulty.level - 1],
    premium: paid_only,
    link: `https://leetcode.com/problems/${stat.question__title_slug}/`,
  }))
  .sort((a, b) => a.number - b.number);
fs.writeFileSync(path.join(__dirname, "questions.json"), JSON.stringify(questions, null, 1));
// the copy the /play sidebar loads (.txt, because the sign-in check blocks signed-out visitors from .json)
fs.writeFileSync(path.join(__dirname, "../public/play/leetcode.txt"), JSON.stringify(questions));
console.log(`${questions.length} questions written`);
