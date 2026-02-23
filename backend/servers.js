const express = require('express')
const mysql = require('mysql2')
const cors = require('cors')
const app = express();

app.use(express.json())
app.use(cors());

const conn = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: "",
    database: 'crud'
})
app.get('/', (req, res) => {
    res.send('frontend')
})

app.post('/register', (req, res) => {
    const sql = 'INSERT INTO register (name, email, password) VALUES (?, ?, ?)';
    conn.query(sql, [req.body.name, req.body.email, req.body.password], (err, data) => {
        if (err) return res.json(err);
        return res.json("Registration successful");
    })
})


app.post('/login', (req, res) => {
    const sql = 'SELECT * FROM register WHERE name AND email = ?  AND password = ?';
    conn.query(sql, [req.body.email, req.body.password], (err, data) => {
        if (err) return res.json(err);

        if (data) {
            return res.json("Login successful");
        } else {
            return res.json("Login failed");
        }
    })
})

app.listen(4000, () => {
    console.log('Server running on http://localhost:4000')
})