const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const pool = require('../config/db');
const { validationResult } = require('express-validator');

// Login de usuário
const login = async(req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const { email, senha } = req.body;

        // Buscar usuário pelo email
        const result = await pool.query(
            'SELECT * FROM users WHERE email = $1 AND ativo = true', [email]
        );

        if (result.rows.length === 0) {
            return res.status(401).json({ message: 'Email ou senha inválidos' });
        }

        const user = result.rows[0];

        // Verificar senha
        const senhaValida = await bcrypt.compare(senha, user.senha_hash);
        if (!senhaValida) {
            return res.status(401).json({ message: 'Email ou senha inválidos' });
        }

        // Gerar token JWT
        const token = jwt.sign({ userId: user.id, email: user.email, tipo: user.tipo },
            process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '24h' }
        );

        // Retornar dados do usuário (sem senha) e token
        const { senha_hash, ...userData } = user;

        res.json({
            message: 'Login realizado com sucesso',
            user: userData,
            token
        });

    } catch (error) {
        console.error('Erro no login:', error);
        res.status(500).json({ message: 'Erro interno do servidor' });
    }
};

// Registro de usuário (apenas admin pode registrar)
const register = async(req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const { nome, email, senha, tipo } = req.body;

        // Verificar se email já existe
        const existingUser = await pool.query(
            'SELECT id FROM users WHERE email = $1', [email]
        );

        if (existingUser.rows.length > 0) {
            return res.status(400).json({ message: 'Email já cadastrado' });
        }

        // Criptografar senha
        const saltRounds = 10;
        const senhaHash = await bcrypt.hash(senha, saltRounds);

        // Inserir novo usuário
        const result = await pool.query(
            'INSERT INTO users (nome, email, senha_hash, tipo) VALUES ($1, $2, $3, $4) RETURNING id, nome, email, tipo, criado_em', [nome, email, senhaHash, tipo]
        );

        const newUser = result.rows[0];

        res.status(201).json({
            message: 'Usuário criado com sucesso',
            user: newUser
        });

    } catch (error) {
        console.error('Erro no registro:', error);
        res.status(500).json({ message: 'Erro interno do servidor' });
    }
};

// Obter perfil do usuário logado
const getProfile = async(req, res) => {
    try {
        const { senha_hash, ...userData } = req.user;
        res.json({ user: userData });
    } catch (error) {
        console.error('Erro ao buscar perfil:', error);
        res.status(500).json({ message: 'Erro interno do servidor' });
    }
};

// Atualizar perfil do usuário
const updateProfile = async(req, res) => {
    try {
        const { nome, email } = req.body;
        const userId = req.user.id;

        // Verificar se email já existe (exceto para o usuário atual)
        if (email) {
            const existingUser = await pool.query(
                'SELECT id FROM users WHERE email = $1 AND id != $2', [email, userId]
            );

            if (existingUser.rows.length > 0) {
                return res.status(400).json({ message: 'Email já cadastrado' });
            }
        }

        // Atualizar dados
        const result = await pool.query(
            'UPDATE users SET nome = COALESCE($1, nome), email = COALESCE($2, email) WHERE id = $3 RETURNING id, nome, email, tipo, criado_em', [nome, email, userId]
        );

        res.json({
            message: 'Perfil atualizado com sucesso',
            user: result.rows[0]
        });

    } catch (error) {
        console.error('Erro ao atualizar perfil:', error);
        res.status(500).json({ message: 'Erro interno do servidor' });
    }
};

// Alterar senha
const changePassword = async(req, res) => {
    try {
        const { senhaAtual, novaSenha } = req.body;
        const userId = req.user.id;

        // Buscar usuário atual
        const userResult = await pool.query(
            'SELECT senha_hash FROM users WHERE id = $1', [userId]
        );

        if (userResult.rows.length === 0) {
            return res.status(404).json({ message: 'Usuário não encontrado' });
        }

        // Verificar senha atual
        const senhaValida = await bcrypt.compare(senhaAtual, userResult.rows[0].senha_hash);
        if (!senhaValida) {
            return res.status(400).json({ message: 'Senha atual incorreta' });
        }

        // Criptografar nova senha
        const saltRounds = 10;
        const novaSenhaHash = await bcrypt.hash(novaSenha, saltRounds);

        // Atualizar senha
        await pool.query(
            'UPDATE users SET senha_hash = $1 WHERE id = $2', [novaSenhaHash, userId]
        );

        res.json({ message: 'Senha alterada com sucesso' });

    } catch (error) {
        console.error('Erro ao alterar senha:', error);
        res.status(500).json({ message: 'Erro interno do servidor' });
    }
};

module.exports = {
    login,
    register,
    getProfile,
    updateProfile,
    changePassword
};