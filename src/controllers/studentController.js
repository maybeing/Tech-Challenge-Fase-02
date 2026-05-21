const Student = require('../models/Student');

exports.getAllStudents = async (req, res) => {
    try {
        const students = await Student.find().sort({ dataCriacao: -1 });
        res.json(students);
    } catch (error) {
        res.status(500).json({ error: 'Erro ao buscar estudantes' });
    }
};

exports.getStudentById = async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);
        if (!student) return res.status(404).json({ error: 'Estudante não encontrado' });
        res.json(student);
    } catch (error) {
        res.status(500).json({ error: 'Erro ao buscar estudante' });
    }
};

exports.createStudent = async (req, res) => {
    try {
        const { nome, email } = req.body;
        const student = new Student({ nome, email });
        await student.save();
        res.status(201).json(student);
    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({ error: 'Email já cadastrado' });
        }
        res.status(500).json({ error: 'Erro ao criar estudante' });
    }
};

exports.updateStudent = async (req, res) => {
    try {
        const { nome, email } = req.body;
        const student = await Student.findByIdAndUpdate(
            req.params.id,
            { nome, email },
            { new: true }
        );
        if (!student) return res.status(404).json({ error: 'Estudante não encontrado' });
        res.json(student);
    } catch (error) {
        res.status(500).json({ error: 'Erro ao atualizar estudante' });
    }
};

exports.deleteStudent = async (req, res) => {
    try {
        const student = await Student.findByIdAndDelete(req.params.id);
        if (!student) return res.status(404).json({ error: 'Estudante não encontrado' });
        res.json({ message: 'Estudante excluído com sucesso' });
    } catch (error) {
        res.status(500).json({ error: 'Erro ao excluir estudante' });
    }
};