
import React, { useState, useEffect } from 'react'; 
import axios from 'axios'; 
import AddStudentForm from './components/AddStudentForm'; 
import EditStudentForm from './components/EditStudentForm'; 
import StudentList from './components/StudentList'; 
import './App.css'; 

const API_URL = 'http://localhost:5000/api/students';

function App() {
    // Quản lý trạng thái chung
    const [students, setStudents] = useState([]); 
    const [searchTerm, setSearchTerm] = useState(""); 
    const [sortAsc, setSortAsc] = useState(true); 
    const [editingStudent, setEditingStudent] = useState(null); 

    // Fetch dữ liệu khi component load (Bài 1)
    useEffect(() => {
        axios.get(API_URL) 
            .then(response => setStudents(response.data)) 
            .catch(error => console.error("Lỗi khi fetch danh sách:", error)); 
    }, []); 

    // Hàm mở form sửa
    const startEdit = (student) => {
        setEditingStudent(student);
    }
    
    return (
        <div className="App">
            <h1> Ứng Dụng Quản Lý Học Sinh</h1>
            
            {editingStudent ? (
                <EditStudentForm 
                    setStudents={setStudents}
                    editingStudent={editingStudent}
                    setEditingStudent={setEditingStudent}
                />
            ) : (
                <>
                    <AddStudentForm setStudents={setStudents} />
                    <hr/>
                    <h2>Danh sách Học sinh</h2>
                    <StudentList 
                        students={students}
                        setStudents={setStudents}
                        searchTerm={searchTerm}
                        setSearchTerm={setSearchTerm}
                        sortAsc={sortAsc}
                        setSortAsc={setSortAsc}
                        startEdit={startEdit}
                    />
                </>
            )}
            
        </div>
    );
}

export default App;