const jwt = require('jsonwebtoken');
const pool = require('../config/db');

// Middleware para verificar token JWT
const authenticateToken = async(req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({ message: 'Token de acesso necessário' });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Buscar usuário no banco para verificar se ainda existe e está ativo
        const result = await pool.query(
            'SELECT id, nome, email, tipo, ativo FROM users WHERE id = $1', [decoded.userId]
        );

        if (result.rows.length === 0 || !result.rows[0].ativo) {
            return res.status(401).json({ message: 'Usuário não encontrado ou inativo' });
        }

        req.user = result.rows[0];
        next();
    } catch (error) {
        return res.status(403).json({ message: 'Token inválido' });
    }
};

// Middleware para verificar tipo de usuário
const authorizeUser = (...tipos) => {
    return (req, res, next) => {
        if (!req.user) {
            return res.status(401).json({ message: 'Usuário não autenticado' });
        }

        if (!tipos.includes(req.user.tipo)) {
            return res.status(403).json({
                message: 'Acesso negado. Tipo de usuário não autorizado.'
            });
        }

        next();
    };
};

// Middleware específico para cada tipo de usuário
const authorizeAdmin = authorizeUser('admin');
const authorizeProfessor = authorizeUser('professor', 'admin');
const authorizeAluno = authorizeUser('aluno', 'admin');
const authorizeGestor = authorizeUser('gestor', 'admin');

module.exports = {
    authenticateToken,
    authorizeUser,
    authorizeAdmin,
    authorizeProfessor,
    authorizeAluno,
    authorizeGestor
};