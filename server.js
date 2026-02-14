const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const port = 8081;


app.get('/api/stories', (req, res) => {
    try {
        const filePath = path.join(__dirname, 'stories.json');
        const data = fs.readFileSync(filePath, 'utf8');
        const stories = JSON.parse(data);

        res.json(stories);
    } catch (error) {
        res.status(500).json({
            error: 'Failed to load stories'
        });
    }
});

app.listen(port, () => {
    console.log(`Adventure Game API running at http://localhost:${port}`);
});
