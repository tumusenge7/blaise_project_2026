// const express = require('express');
// const cors = require('cors');
// const app = express();
// const mysql = require('mysql2')
// app.use(cors());
// app.use(express.json());
// const db = mysql.createConnection({
//     host: 'localhost',
//     user: 'root',
//     password: "",
//     database: "react"
// })
// //registration
// app.post("/signup", (req, res) => {
//     const sql = 'INSERT INTO signup("name","email","password") VALUES(?)';
//     const values = [
//         req.body.name,
//         req.body.email,
//         req.body.password
//     ]
//     db.query(sql, [values], (err, data) => {
//         if (err) {
//             return res.json('err');

//         }
//         return res.json(data)
//     });
// });
// //login
// app.post('/login', (req, res) => {
//     const sql = "SELECT* FROM signup WHERE `email`=? AND `password`=?";
//     db.query(sql, [req.body.email, req.body.email], (err, data) => {
//         if (err) {
//             return res.json("error");
//         }
//         else if (data.length > 0) {
//             return res.json('sucess')
//         }
//         return res.json('failed')
//     }

//     );
// });
// app.get()
// app.listen(8000, () => {
//     console.log('server running http://localhost:8000/')
// })
const express = require('express');
const cors = require('cors');
const app = express();
const mysql = require('mysql2')
app.use(cors());
app.use(express.json());
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: "",
    database: "react"
})

app.get('/', (req, res) => {
    const sql = 'SELECT* FROM student';
    db.query(sql, (err, result) => {
        if (err) return res.json({ Message: 'error inside server' });
        return res.json(result)
    })
})
app.listen(8000, () => {
    console.log('server running http://localhost:8000/')
})
