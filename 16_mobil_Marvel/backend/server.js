const express = require('express');
const mysql = require('mysql2/promise');
const cors = require('cors');

const app = express();

const port = 3000;

// MySQL kapcsolat
const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'marvel2026'
});

app.use(cors())
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/kepek",express.static("kepek"))

// Hello World végpont
app.get('/', (req, res) => {
    res.send('Hello World!');
});

// Lekérés
app.get('/film', async (req, res) => {
    try {
        const [result] = await pool.query(`SELECT * FROM film`);

        if (result.length === 0) {
            return res.status(400).json({
                error: 'Nem található'
            });
        }

        res.status(200).json(result);

    } catch (err) {
        res.status(500).json({
            error: 'Adatbázis hiba',
            err
        });
    }
});
//szavazat felvitel
app.post('/szavazatFelvitel', async (req, res) => {
    const {szam}=req.body
    try {
        const [result] = await pool.query(`
            insert into szavazat values (null,?)
            `,[szam]);

        
        res.status(200).json({message:'Sikeres felvitel'});

    } catch (err) {
        res.status(500).json({
            error: 'Adatbázis hiba',
            err
        });
    }
});



// Szerver indítása
app.listen(port, () => {
    console.log(`Szerver fut: http://localhost:${port}`);
});