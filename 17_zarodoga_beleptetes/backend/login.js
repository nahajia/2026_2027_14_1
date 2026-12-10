
const express = require('express');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');

const router = express.Router();

const pool = require('./db');

const SECRET_KEY = 'your_secret_key';

// ---------------- LOGIN ----------------
router.post('/login', async (req, res) => {
    try {
        const { username, password } = req.body;

        const query = `
            SELECT 
                felhasznalo_nev,
                felhasznalo_jelszo,
                rang_nev AS role,
                felhasznalo_id
            FROM felhasznalo
            INNER JOIN rang
            ON felhasznalo_rang = rang_id
            WHERE felhasznalo_nev = ?
        `;

        const [rows] = await pool.query(query, [username]);

        if (rows.length === 0) {
            return res.status(404).json({
                message: 'Felhasználó nem található'
            });
        }

        const hashedPassword = rows[0].felhasznalo_jelszo;

        const isMatch = await bcrypt.compare(password, hashedPassword);

        if (!isMatch) {
            return res.status(401).json({
                message: 'Hibás jelszó'
            });
        }

        const token = jwt.sign(
            {
                userid: rows[0].felhasznalo_id,
                username: rows[0].felhasznalo_nev,
                role: rows[0].role
            },
            SECRET_KEY,
            { expiresIn: '1h' }
        );

        return res.json({
            token,
            role: rows[0].role,
            userid: rows[0].felhasznalo_id,
            username: rows[0].felhasznalo_nev
        });

    } catch (err) {
        console.error(err);
        return res.status(500).json({
            message: 'Szerverhiba'
        });
    }
});

// ---------------- REGISTER ----------------
router.post('/register', async (req, res) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({
                message: 'Hiányzó felhasználónév vagy jelszó'
            });
        }

        const [rows] = await pool.query(
            'SELECT * FROM felhasznalo WHERE felhasznalo_nev = ?',
            [username]
        );

        if (rows.length > 0) {
            return res.status(409).json({
                message: 'A felhasználónév már foglalt'
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const insertQuery = `
            INSERT INTO felhasznalo
            (felhasznalo_nev, felhasznalo_jelszo, felhasznalo_rang)
            VALUES (?, ?, ?)
        `;

        await pool.query(insertQuery, [
            username,
            hashedPassword,
            1
        ]);

        return res.status(201).json({
            message: 'Sikeres regisztráció'
        });

    } catch (err) {
        console.error(err);
        return res.status(500).json({
            message: 'Szerverhiba'
        });
    }
});

module.exports = router;
