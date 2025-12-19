import jwt from 'jsonwebtoken';

export function authMiddleware(req, res, next) {
    try {
        const token = req.headers.authorization?.replace('Bearer ', '');

        if (!token) {
            return res.status(401).json({ message: 'No token provided' });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (error) {
        return res.status(401).json({ message: 'Invalid token' });
    }
}

export function creatorOnly(req, res, next) {
    if (req.user.role !== 'creator') {
        return res.status(403).json({ message: 'Creator access required' });
    }
    next();
}
