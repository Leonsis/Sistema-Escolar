const pool = require('../config/db');
const { validationResult } = require('express-validator');
const bcrypt = require('bcryptjs');

// Listar todos os usuários (com filtros)
const getUsers = async(req, res) => {
    try {
        const { tipo, ativo, search } = req.query;
        let query = 'SELECT id, nome, email, tipo, ativo, criado_em FROM users WHERE 1=1';
        const params = [];
        let paramCount = 0;

        if (tipo) {
            paramCount++;
            query += ` AND tipo = $${paramCount}`;
            params.push(tipo);
        }

        if (ativo !== undefined) {
            paramCount++;
            query += ` AND ativo = $${paramCount}`;
            params.push(ativo === 'true');
        }

        if (search) {
            paramCount++;
            query += ` AND (nome ILIKE $${paramCount} OR email ILIKE $${paramCount})`;
            params.push(`%${search}%`);
        }

        query += ' ORDER BY nome';

        const result = await pool.query(query, params);
        res.json({ users: result.rows });
    } catch (error) {
        console.error('Erro ao buscar usuários:', error);
        res.status(500).json({ message: 'Erro interno do servidor' });
    }
};

// Criar novo usuário
const createUser = async(req, res) => {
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
            'INSERT INTO users (nome, email, senha_hash, tipo) VALUES ($1, $2, $3, $4) RETURNING id, nome, email, tipo, criado_em, ativo', [nome, email, senhaHash, tipo]
        );

        const newUser = result.rows[0];

        res.status(201).json({
            message: 'Usuário criado com sucesso',
            user: newUser
        });

    } catch (error) {
        console.error('Erro ao criar usuário:', error);
        res.status(500).json({ message: 'Erro interno do servidor' });
    }
};

// Buscar usuário por ID
const getUserById = async(req, res) => {
    try {
        const { id } = req.params;

        const result = await pool.query(
            'SELECT id, nome, email, tipo, ativo, criado_em FROM users WHERE id = $1', [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ message: 'Usuário não encontrado' });
        }

        res.json({ user: result.rows[0] });
    } catch (error) {
        console.error('Erro ao buscar usuário:', error);
        res.status(500).json({ message: 'Erro interno do servidor' });
    }
};

// Atualizar usuário
const updateUser = async(req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const { id } = req.params;
        const { nome, email, tipo, ativo } = req.body;

        // Verificar se usuário existe
        const existingUser = await pool.query(
            'SELECT id FROM users WHERE id = $1', [id]
        );

        if (existingUser.rows.length === 0) {
            return res.status(404).json({ message: 'Usuário não encontrado' });
        }

        // Verificar se email já existe (exceto para o usuário atual)
        if (email) {
            const emailCheck = await pool.query(
                'SELECT id FROM users WHERE email = $1 AND id != $2', [email, id]
            );

            if (emailCheck.rows.length > 0) {
                return res.status(400).json({ message: 'Email já cadastrado' });
            }
        }

        // Atualizar usuário
        const result = await pool.query(
            `UPDATE users 
       SET nome = COALESCE($1, nome), 
           email = COALESCE($2, email), 
           tipo = COALESCE($3, tipo), 
           ativo = COALESCE($4, ativo)
       WHERE id = $5 
       RETURNING id, nome, email, tipo, ativo, criado_em`, [nome, email, tipo, ativo, id]
        );

        res.json({
            message: 'Usuário atualizado com sucesso',
            user: result.rows[0]
        });
    } catch (error) {
        console.error('Erro ao atualizar usuário:', error);
        res.status(500).json({ message: 'Erro interno do servidor' });
    }
};

// Desativar/Ativar usuário
const toggleUserStatus = async(req, res) => {
    try {
        const { id } = req.params;

        const result = await pool.query(
            'UPDATE users SET ativo = NOT ativo WHERE id = $1 RETURNING id, nome, email, tipo, ativo', [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ message: 'Usuário não encontrado' });
        }

        const status = result.rows[0].ativo ? 'ativado' : 'desativado';
        res.json({
            message: `Usuário ${status} com sucesso`,
            user: result.rows[0]
        });
    } catch (error) {
        console.error('Erro ao alterar status do usuário:', error);
        res.status(500).json({ message: 'Erro interno do servidor' });
    }
};

// Buscar usuários por tipo
const getUsersByType = async(req, res) => {
    try {
        const { tipo } = req.params;

        const result = await pool.query(
            'SELECT id, nome, email, tipo, ativo, criado_em FROM users WHERE tipo = $1 AND ativo = true ORDER BY nome', [tipo]
        );

        res.json({ users: result.rows });
    } catch (error) {
        console.error('Erro ao buscar usuários por tipo:', error);
        res.status(500).json({ message: 'Erro interno do servidor' });
    }
};

// Estatísticas de usuários
const getUserStats = async(req, res) => {
    try {
        const stats = await pool.query(`
      SELECT 
        tipo,
        COUNT(*) as total,
        COUNT(CASE WHEN ativo = true THEN 1 END) as ativos,
        COUNT(CASE WHEN ativo = false THEN 1 END) as inativos
      FROM users 
      GROUP BY tipo
      ORDER BY tipo
    `);

        const totalUsers = await pool.query('SELECT COUNT(*) as total FROM users');
        const activeUsers = await pool.query('SELECT COUNT(*) as total FROM users WHERE ativo = true');

        res.json({
            stats: stats.rows,
            total: parseInt(totalUsers.rows[0].total),
            active: parseInt(activeUsers.rows[0].total)
        });
    } catch (error) {
        console.error('Erro ao buscar estatísticas:', error);
        res.status(500).json({ message: 'Erro interno do servidor' });
    }
};

module.exports = {
    getUsers,
    createUser,
    getUserById,
    updateUser,
    toggleUserStatus,
    getUsersByType,
    getUserStats
};