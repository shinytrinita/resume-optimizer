const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(express.static("public"));

function analyze(resume, job) {
    let resumeWords = resume.toLowerCase().split(/\W+/);
    let jobWords = job.toLowerCase().split(/\W+/);

    let matched = jobWords.filter(word => resumeWords.includes(word));
    let missing = jobWords.filter(word => !resumeWords.includes(word));

    let score = Math.round((matched.length / jobWords.length) * 100);

    return {
        score,
        matched: [...new Set(matched)],
        missing: [...new Set(missing)].slice(0, 15)
    };
}

app.post("/analyze", (req, res) => {
    const { resume, job } = req.body;
    const result = analyze(resume, job);
    res.json(result);
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});