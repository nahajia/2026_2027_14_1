
const express = require('express');
const cors = require('cors');
const auth = require('./authMiddleware');

const app = express();
const port = 3000;

const pool = require('./db');

app.use(cors());
app.use(express.json());

app.use('/kepek', express.static('kepek'));
app.use('/kepek2', express.static('kepek2'));

app.get('/', (req, res) => {
    res.send('Hello World!');
});

// Login és regisztráció
const login = require('./login');
app.use('/login', login);

// ---------------- ADMIN VÉGPONT ----------------
app.get('/felhasznalo', auth, async (req, res) => {
    try {
        if (req.user.role !== 'admin') {
            return res.status(403).json({
                message: 'Nincs jogosultság'
            });
        }

        const sql = `
            SELECT felhasznalo_nev
            FROM felhasznalo
        `;

        const [rows] = await pool.query(sql);

        if (rows.length === 0) {
            return res.status(404).json({
                error: 'Nincs adat'
            });
        }

        return res.status(200).json(rows);

    } catch (err) {
        console.error(err);
        return res.status(500).json({
            error: 'Adatbázis hiba'
        });
    }
});

app.listen(port, () => {
    console.log(`Szerver fut: http://localhost:${port}`);
});
