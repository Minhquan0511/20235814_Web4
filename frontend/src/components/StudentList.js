// frontend/src/components/StudentList.js
import React from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api/students';

const StudentList = ({ students, setStudents, searchTerm, setSearchTerm, sortAsc, setSortAsc, startEdit }) => {
    
    // 1. Tìm kiếm (Bài 5)
    // Lọc trên client side theo giá trị searchTerm
    const filteredStudents = students.filter(s => 
        s.name.toLowerCase().includes(searchTerm.toLowerCase())
    ); 

    // 2. Sắp xếp (Bài 6)
    // Sao chép mảng và sắp xếp theo tên
    const sortedStudents = [...filteredStudents].sort((a, b) => { 
        if (a.name < b.name) return sortAsc ? -1 : 1; 
        if (a.name > b.name) return sortAsc ? 1 : -1;
        return 0;
    });

    // 3. Xử lý Xóa (Bài 4)
    const handleDelete = (id) => {
        if (!window.confirm("Bạn có chắc muốn xóa học sinh này?")) return; 

        // Gọi API DELETE (Bài 4)
        axios.delete(`${API_URL}/${id}`)
            .then(res => {
                // Cập nhật state danh sách: loại bỏ học sinh vừa xóa
                setStudents(prevList => prevList.filter(s => s._id !== id)); 
            })
            .catch(err => console.error("Lỗi khi xóa:", err));
    };
    
    return (
        <div className="list-container">
            <div className="controls">
                {/* Ô Tìm kiếm (Bài 5) */}
                <input
                    type="text"
                    placeholder="Tìm kiếm theo tên..."
                    value={searchTerm}
                    onChange={e => setSearchTerm(e.target.value)}
                />
                
                {/* Nút Sắp xếp (Bài 6) */}
                <button onClick={() => setSortAsc(prev => !prev)}>
                    Sắp xếp theo tên: {sortAsc ? 'A → Z' : 'Z → A'}
                </button>
            </div>

            {/* Bảng Hiển thị Danh sách (Bài 1) */}
            <table>
                <thead>
                    <tr>
                        <th>Họ tên</th>
                        <th>Tuổi</th>
                        <th>Lớp</th>
                        <th>Hành động</th>
                    </tr>
                </thead>
                <tbody>
                    {sortedStudents.length > 0 ? (
                        sortedStudents.map(s => ( 
                            <tr key={s._id}>
                                <td>{s.name}</td> 
                                <td>{s.age}</td>
                                <td>{s.class}</td>
                                <td>
                                    {/* Nút Sửa (Bài 3) */}
                                    <button onClick={() => startEdit(s)}>Sửa</button> 
                                    {/* Nút Xóa (Bài 4) */}
                                    <button onClick={() => handleDelete(s._id)}>Xóa</button> 
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="4">
                                {searchTerm ? "Không tìm thấy học sinh nào." : "Chưa có học sinh nào."}
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
};

export default StudentList;