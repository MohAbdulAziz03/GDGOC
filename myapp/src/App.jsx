import React, { useState } from 'react';
import './App.css';

const UserProfile = () => {
const [todos, setTodos] = useState([]);
const [inputValue, setInputValue] = useState('');
const [sortOrder, setSortOrder] = useState('asc');

const [editId, setEditId] = useState(null);
const [editText, setEditText] = useState('');

const handleAddTodo = () => {
    if (inputValue.trim() === '') return;
    const newTodo = { id: Date.now(), text: inputValue };
    setTodos([...todos, newTodo]);
    setInputValue('');
};

const handleDeleteTodo = (id) => {
    const updatedTodos = todos.filter((item) => item.id !== id);
    setTodos(updatedTodos);
};

const handleStartEdit = (id, currentText) => {
    setEditId(id);
    setEditText(currentText);
};

const handleSaveEdit = (id) => {
    if (editText.trim() === '') return;

    const updatedTodos = todos.map((item) => {
    if (item.id === id) {
        return { ...item, text: editText };
    }
    return item;
    });

    setTodos(updatedTodos);
    setEditId(null);
    setEditText('');
};

const handleCancelEdit = () => {
    setEditId(null);
    setEditText('');
};

const getSortedTodos = () => {
    return [...todos].sort((a, b) => {
    return sortOrder === 'asc' ? a.id - b.id : b.id - a.id;
    });
};

return (
    <div className="container-body">
    <div className="card">
        <div className="profile-img">
        <img src="/FotoProfil.jpeg" alt="Foto Profil" />
        </div>

        <div className="info">
        <h1>Mohammad Abdul Aziz</h1>
        <h3>D3 RPLA</h3>
        <p className="faculty">Fakultas Ilmu Terapan</p>
        <div className="hobi">
            <span>Hobi: Bermain Game Online & Membaca Novel</span>
        </div>
        <p className="about">
            Halo! Saya Mahasiswa Telkom University yang sangat tertarik dengan dunia Pemrograman dan teknologi.
                Di waktu luang, saya suka bermain game online dan membaca novel serta komik fiksi.
                Saya berharap dapat terus belajar dan berkembang di bidang ini.
        </p>
        </div>

        <hr className="separator" />

        <div className="todo-section">
        <h4>Tugas Study Group #4</h4>

        <div className="input-group">
            <input
            type="text"
            placeholder="Tambah tugas baru..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAddTodo()}
            />
            <button className="btn-add" onClick={handleAddTodo}>Tambah</button>
        </div>

        <div className="filter-group">
            <button className="btn-filter" onClick={() => setSortOrder('asc')}>Urutan ID Asc</button>
            <button className="btn-filter" onClick={() => setSortOrder('desc')}>Urutan ID Desc</button>
        </div>

        <ul id="todo-list">
            {getSortedTodos().map((todo) => (
            <li key={todo.id}>

                {editId === todo.id ? (
                <>
                    <input
                    type="text"
                    className="edit-input"
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    />
                    <div className="action-buttons">
                    <button className="btn-save" onClick={() => handleSaveEdit(todo.id)}>Save</button>
                    <button className="btn-cancel" onClick={handleCancelEdit}>Batal</button>
                    </div>
                </>
                ) : (

                <>
                    <span>{todo.text}</span>
                    <div className="action-buttons">
                    <button
                        className="btn-edit"
                        onClick={() => handleStartEdit(todo.id, todo.text)}
                    >
                        Edit
                    </button>
                    <button
                        className="btn-delete"
                        onClick={() => handleDeleteTodo(todo.id)}
                    >
                        Hapus
                    </button>
                    </div>
                </>
                )}

            </li>
            ))}
        </ul>
        </div>
    </div>
    </div>
);
};

export default UserProfile;