import React, { useState } from 'react';
import { gql, useQuery, useMutation } from '@apollo/client';
import './App.css';

const GET_USERS = gql`
  query GetUsers {
    users {
      id name email age
    }
  }
`;

const CREATE_USER = gql`
  mutation CreateUser($name: String!, $email: String!, $age: Int) {
    createUser(name: $name, email: $email, age: $age) {
      id name email age
    }
  }
`;

const UPDATE_USER = gql`
  mutation UpdateUser($id: Int!, $name: String, $email: String, $age: Int) {
    updateUser(id: $id, name: $name, email: $email, age: $age) {
      id name email age
    }
  }
`;

const DELETE_USER = gql`
  mutation DeleteUser($id: Int!) {
    deleteUser(id: $id) {
      id
    }
  }
`;

export default function App() {
  const { data, loading, error, refetch } = useQuery(GET_USERS);
  const [createUser] = useMutation(CREATE_USER);
  const [updateUser] = useMutation(UPDATE_USER);
  const [deleteUser] = useMutation(DELETE_USER);

  const [form, setForm] = useState({ name: '', email: '', age: '' });
  const [editing, setEditing] = useState(null);

  if (loading) return <div className="loading">⏳ Cargando usuarios...</div>;
  if (error) return <div className="error">❌ Error: {error.message}</div>;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email) return alert('Nombre y email requeridos');

    if (editing) {
      await updateUser({
        variables: {
          id: editing.id,
          name: form.name,
          email: form.email,
          age: form.age ? parseInt(form.age) : null
        }
      });
      setEditing(null);
    } else {
      await createUser({
        variables: {
          name: form.name,
          email: form.email,
          age: form.age ? parseInt(form.age) : null
        }
      });
    }

    setForm({ name: '', email: '', age: '' });
    refetch();
  };

  const startEdit = (u) => {
    setEditing(u);
    setForm({ name: u.name, email: u.email, age: u.age ?? '' });
  };

  const handleDelete = async (id) => {
    if (!confirm('¿Eliminar usuario?')) return;
    await deleteUser({ variables: { id } });
    refetch();
  };

  return (
    <div className="container">
      <h1>👥 Gestión de Usuarios</h1>

      <form onSubmit={handleSubmit} className="user-form">
        <input
          type="text"
          placeholder="Nombre completo"
          value={form.name}
          onChange={e => setForm({ ...form, name: e.target.value })}
        />
        <input
          type="email"
          placeholder="Correo electrónico"
          value={form.email}
          onChange={e => setForm({ ...form, email: e.target.value })}
        />
        <input
          type="number"
          placeholder="Edad (opcional)"
          value={form.age}
          onChange={e => setForm({ ...form, age: e.target.value })}
        />
        <div className="form-actions">
          <button type="submit" className="btn-primary">
            {editing ? '✏️ Actualizar' : '➕ Crear Usuario'}
          </button>
          {editing && (
            <button
              type="button"
              onClick={() => {
                setEditing(null);
                setForm({ name:'', email:'', age:'' });
              }}
              className="btn-secondary"
            >
              ❌ Cancelar
            </button>
          )}
        </div>
      </form>

      <div className="users-list">
        {data.users.length === 0 ? (
          <p className="empty-state">No hay usuarios registrados</p>
        ) : (
          data.users.map(u => (
            <div key={u.id} className="user-card">
              <div className="user-info">
                <h3>{u.name}</h3>
                <p>📧 {u.email}</p>
                <p>🎂 {u.age ?? 'Edad no especificada'}</p>
              </div>
              <div className="user-actions">
                <button onClick={() => startEdit(u)} className="btn-edit">
                  ✏️ Editar
                </button>
                <button onClick={() => handleDelete(u.id)} className="btn-delete">
                  🗑️ Eliminar
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
