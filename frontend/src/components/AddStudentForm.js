// frontend/src/components/AddStudentForm.js
import React, { useState } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api/students';

const AddStudentForm = ({ setStudents }) => {
    // State cục bộ cho form
    const [name, setName] = useState("");
    const [age, setAge] = useState("");
    const [stuClass, setStuClass] = useState("");

    const handleAddStudent = (e) => {
        e.preventDefault();
        
        // Tạo đối tượng dữ liệu mới
        const newStu = { 
            name, 
            age: Number(age), 
            class: stuClass 
        }; 

        // Gọi API POST (Bài 2)
        axios.post(API_URL, newStu)
            .then(res => {
                // Cập nhật State danh sách học sinh (để hiển thị ngay)
                setStudents(prev => [...prev, res.data]); 
                // Reset form
                setName(""); 
                setAge(""); 
                setStuClass(""); 
            })
            .catch(err => console.error("Lỗi khi thêm:", err));
    };

    return (
        <div className="add-form">
            <h3>Thêm Học sinh Mới (Bài 2)</h3>
            <form onSubmit={handleAddStudent}> 
                <input 
                    type="text" 
                    placeholder="Họ tên" 
                    value={name} 
                    onChange={e => setName(e.target.value)} 
                    required 
                /> 
                <input 
                    type="number" 
                    placeholder="Tuổi" 
                    value={age} 
                    onChange={e => setAge(e.target.value)} 
                    required 
                />
                <input 
                    type="text" 
                    placeholder="Lớp" 
                    value={stuClass} 
                    onChange={e => setStuClass(e.target.value)} 
                    required 
                />
                <button type="submit">Thêm học sinh</button>
            </form>
        </div>
    );
};

export default AddStudentForm;