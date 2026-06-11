const db = require('../src/database');
const { TOKEN_PREFIX, TOKEN_LENGTH, MESSAGES } = require('../src/constants');

function createPatient(req, res) {
    const name = req.body.name;
    const age = req.body.age;
    const gender = req.body.gender;
    const mobile = req.body.mobile;
    const address = req.body.address;
    const department = req.body.department;

    // Generate token step-by-step
    const randomNumber = Math.floor(100 + Math.random() * 900); // 3 digit number
    const token = TOKEN_PREFIX + "-" + randomNumber;

    const created_at = new Date().toISOString();

    const sql = "INSERT INTO patients (name, age, gender, mobile, address, department, token, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)";
    const params = [name, age, gender, mobile, address, department, token, created_at];

    db.run(sql, params, function (err) {
        if (err) {
            console.error('Error saving patient:', err.message);
            return res.status(500).json({
                message: MESSAGES.PATIENT_SAVE_ERROR
            });
        }
        res.status(201).json({
            id: this.lastID,
            name: name,
            department: department,
            token: token,
            created_at: created_at,
            message: MESSAGES.PATIENT_SAVED
        });
    });
}

function fetchPatient(req, res) {
    const id = req.params.id;
    const sql = "SELECT * FROM patients WHERE id = ?";

    db.get(sql, [id], function (err, data) {
        if (err) {
            console.error('Error fetching patient:', err.message);
            return res.status(500).json({
                message: MESSAGES.PATIENT_FETCH_ERROR
            });
        }
        res.json(data);
    });
}

function admin_fetchPatient(req, res) {
    let search = '';
    if (req.query.search) {
        search = req.query.search;
    }

    let sql = "SELECT * FROM patients";
    let params = [];

    if (search !== '') {
        sql = "SELECT * FROM patients WHERE name LIKE ?";
        params = ["%" + search + "%"];
    }

    db.all(sql, params, function (err, data) {
        if (err) {
            console.error('Error fetching patients:', err.message);
            return res.status(500).json({ 
                message: MESSAGES.PATIENT_FETCH_ERROR 
            });
        }
        res.json(data);
    });
}

module.exports = { 
    createPatient: createPatient, 
    fetchPatient: fetchPatient, 
    admin_fetchPatient: admin_fetchPatient 
};