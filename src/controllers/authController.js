const Teacher = require('../models/Teacher');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'segredo123';

exports.login = async (req, res) => {
    try {
        const { email, senha } = req.body;

        const teacher = await Teacher.findOne({ email });
        if (!teacher) {
            return res.status(401).json({ error: 'Email ou senha inválidos' });
        }

        const senhaCorreta = await bcrypt.compare(senha, teacher.senha);
        if (!senhaCorreta) {
            return res.status(401).json({ error: 'Email ou senha inválidos' });
        }

        const token = jwt.sign(
            { id: teacher._id, email: teacher.email },
            JWT_SECRET,
            { expiresIn: '8h' }
        );

        res.json({
            token,
            teacher: {
                id: teacher._id,
                nome: teacher.nome,
                email: teacher.email
            }
        });
    } catch (error) {
        res.status(500).json({ error: 'Erro ao fazer login' });
    }
};