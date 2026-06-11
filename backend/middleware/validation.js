const jwt = require('jsonwebtoken');
const { MESSAGES } = require('../src/constants');

const authMiddleware = (req, res, next) => {
    let token;

    if (
        req.headers.authorization &&
        req.headers.authorization.startsWith('Bearer')
    ) {
        try {
            token = req.headers.authorization.split(' ')[1];

            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            if (decoded.email !== process.env.ADMIN_EMAIL) {
                return res.status(401).json({ message: MESSAGES.NOT_AUTHORIZED });
            }

            req.user = decoded;
            next();
        } catch (error) {
            res.status(401).json({ message: MESSAGES.UNAUTHORIZED });
        }
    } else {
        res.status(401).json({ message: MESSAGES.UNAUTHORIZED });
    }
};

module.exports = { authMiddleware };
