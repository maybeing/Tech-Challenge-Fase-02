const Teacher = require('../models/Teacher');

exports.getAllTeachers = async (req, res) => {
    try {
        const teachers = await Teacher.find().select('-senha').sort({ dataCriacao: -1 });
        res.json(teachers);
    } catch (error) {
        res.status(500).json({ error: 'Erro ao buscar professores' });
    }
};

exports.getTeacherById = async (req, res) => {
    try {
        const teacher = await Teacher.findById(req.params.id).select('-senha');
        if (!teacher) return res.status(404).json({ error: 'Professor não encontrado' });
        res.json(teacher);
    } catch (error) {
        res.status(500).json({ error: 'Erro ao buscar professor' });
    }
};

exports.createTeacher = async (req, res) => {
    try {
        const { nome, email, senha } = req.body;
        const teacher = new Teacher({ nome, email, senha });
        await teacher.save();
        res.status(201).json({
            id: teacher._id,
            nome: teacher.nome,
            email: teacher.email
        });
    } catch (error) {
        console.error('Erro createTeacher:', error);
        if (error.code === 11000) {
            return res.status(400).json({ error: 'Email já cadastrado' });
        }
        res.status(500).json({ error: 'Erro ao criar professor' });
    }
};

exports.updateTeacher = async (req, res) => {
    try {
        const { nome, email } = req.body;
        const teacher = await Teacher.findByIdAndUpdate(
            req.params.id,
            { nome, email },
            { new: true }
        ).select('-senha');
        if (!teacher) return res.status(404).json({ error: 'Professor não encontrado' });
        res.json(teacher);
    } catch (error) {
        res.status(500).json({ error: 'Erro ao atualizar professor' });
    }
};

exports.deleteTeacher = async (req, res) => {
    try {
        const teacher = await Teacher.findByIdAndDelete(req.params.id);
        if (!teacher) return res.status(404).json({ error: 'Professor não encontrado' });
        res.json({ message: 'Professor excluído com sucesso' });
    } catch (error) {
        res.status(500).json({ error: 'Erro ao excluir professor' });
    }
};