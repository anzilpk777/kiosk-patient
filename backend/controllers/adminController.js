const jwt = require('jsonwebtoken');
const { JWT_EXPIRY, MESSAGES } = require('../src/constants');

function authAdmin(req, res) {
    const email = req.body.email;
    const password = req.body.password;

    if (email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASSWORD) {
        const token = jwt.sign(
            { email: process.env.ADMIN_EMAIL },
            process.env.JWT_SECRET,
            { expiresIn: JWT_EXPIRY }
        );

        res.json({
            email: email,
            token: token
        });
    } else {
        res.status(401).json({ 
            message: MESSAGES.INVALID_AUTH 
        });
    }
}

module.exports = {
    authAdmin: authAdmin
};
