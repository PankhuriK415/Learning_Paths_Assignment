const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const csv = require('csv-parser');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

let pincodeData = [];

// Load data from CSV
const loadData = () => {
    return new Promise((resolve, reject) => {
        const results = [];
        fs.createReadStream(path.join(__dirname, 'data', 'bangalore_pincodes.csv'))
            .pipe(csv())
            .on('data', (data) => results.push(data))
            .on('end', () => {
                pincodeData = results;
                console.log('Data loaded successfully');
                resolve();
            })
            .on('error', (err) => reject(err));
    });
};

app.get('/api/pincodes', (req, res) => {
    const { query } = req.query;
    if (!query) {
        return res.json(pincodeData);
    }

    const filtered = pincodeData.filter(item => 
        item.Pincode.includes(query) || 
        item.Area.toLowerCase().includes(query.toLowerCase())
    );

    res.json(filtered);
});

app.get('/api/pincodes/:pincode', (req, res) => {
    const { pincode } = req.params;
    const results = pincodeData.filter(item => item.Pincode === pincode);
    res.json(results);
});

app.get('/api/areas/:area', (req, res) => {
    const { area } = req.params;
    const results = pincodeData.filter(item => item.Area.toLowerCase().includes(area.toLowerCase()));
    res.json(results);
});

loadData().then(() => {
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
}).catch(err => {
    console.error('Failed to load data:', err);
});
