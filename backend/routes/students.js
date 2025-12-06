
const express = require('express');
const router = express.Router();
const Student = require('../models/Student'); 

// 1. GET: Lấy danh sách học sinh (Bài 1 & Bài 5)
router.get('/', async (req, res) => {
    try {
        const searchTerm = req.query.name; 
        let query = {};
        if (searchTerm) {
            query.name = { $regex: searchTerm, $options: 'i' }; // Hỗ trợ tìm kiếm theo tên 
        }
        const students = await Student.find(query);
        res.json(students); 
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// GET by ID (Hỗ trợ Bài 3)
router.get('/:id', async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);
        if (!student) {
            return res.status(404).json({ error: "Student not found" });
        }
        res.json(student);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Thêm Học sinh Mới (Bài 2)
router.post('/', async (req, res) => {
    try {
        const newStudent = await Student.create(req.body); 
        res.status(201).json(newStudent); 
    } catch (e) {
        res.status(400).json({ error: e.message });
    }
});

// Cập nhật Học sinh theo ID (Bài 3)
router.put('/:id', async (req, res) => {
    try {
        const updatedStu = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true } 
        ); 
        if (!updatedStu) {
            return res.status(404).json({ error: "Student not found" }); 
        }
        res.json(updatedStu);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// Xóa Học sinh theo ID (Bài 4)
router.delete('/:id', async (req, res) => {
    try {
        const deleted = await Student.findByIdAndDelete(req.params.id); 
        if (!deleted) {
            return res.status(404).json({ error: "Student not found" }); 
        }
        res.json({ message: "Đã xóa học sinh", id: deleted._id }); 
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;