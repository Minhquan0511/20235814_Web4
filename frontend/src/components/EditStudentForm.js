// frontend/src/components/EditStudentForm.js
import React, { useState } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api/students';

const EditStudentForm = ({ setStudents, editingStudent, setEditingStudent }) => {
    // Khởi tạo state cục bộ với dữ liệu của học sinh đang được chỉnh sửa
    const [name, setName] = useState(editingStudent.name);
    const [age, setAge] = useState(editingStudent.age);
    const [stuClass, setStuClass] = useState(editingStudent.class);
    
    const handleUpdate = (e) => {
        e.preventDefault(); 
        
        const updatedData = { 
            name, 
            age: Number(age), 
            class: stuClass 
        }; 

        // Gọi API PUT (Bài 3)
        axios.put(`${API_URL}/${editingStudent._id}`, updatedData) 
            .then(res => {
                // Cập nhật state danh sách: tìm và thay thế document cũ
                setStudents(prevList => prevList.map(s => s._id === editingStudent._id ? res.data : s)); 
                // Tắt chế độ chỉnh sửa
                setEditingStudent(null); 
            })
            .catch(err => console.error("Lỗi khi cập nhật:", err));
    };

    return (
        <div className="edit-form">
            <h3>Chỉnh sửa Học sinh: {editingStudent.name} (Bài 3)</h3>
            <form onSubmit={handleUpdate}>
                <input type="text" placeholder="Họ tên" value={name} onChange={e => setName(e.target.value)} required />
                <input type="number" placeholder="Tuổi" value={age} onChange={e => setAge(e.target.value)} required />
                <input type="text" placeholder="Lớp" value={stuClass} onChange={e => setStuClass(e.target.value)} required />
                <button type="submit">Cập nhật</button>
                <button type="button" onClick={() => setEditingStudent(null)}>Hủy</button>
            </form>
        </div>
    );
};

export default EditStudentForm;