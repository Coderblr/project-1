"use client";

import React, { useState, useEffect } from 'react';
import { Shield, Search, Filter, MoreVertical } from 'lucide-react';

export default function AdminPage() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // ------------------------------------------------------------------
        // BACKEND INTEGRATION POINT
        // ------------------------------------------------------------------
        // Fetch user list from FastAPI
        // 
        // const fetchUsers = async () => {
        //   try {
        //     const response = await fetch('http://localhost:8000/api/admin/users');
        //     const data = await response.json();
        //     setUsers(data);
        //   } catch (error) {
        //     console.error('Failed to fetch users', error);
        //   } finally {
        //     setLoading(false);
        //   }
        // };
        // fetchUsers();
        // ------------------------------------------------------------------

        // Mock Data for demonstration
        setTimeout(() => {
            setUsers([
                { id: 1, name: 'Rahul Sharma', email: 'rahul.s@example.com', role: 'User', status: 'Active', joined: '2023-10-15' },
                { id: 2, name: 'Priya Patel', email: 'priya.p@example.com', role: 'Admin', status: 'Active', joined: '2023-09-21' },
                { id: 3, name: 'Amit Kumar', email: 'amit.k@example.com', role: 'User', status: 'Inactive', joined: '2023-11-05' },
                { id: 4, name: 'Sneha Gupta', email: 'sneha.g@example.com', role: 'User', status: 'Active', joined: '2023-10-30' },
                { id: 5, name: 'Vikram Singh', email: 'vikram.s@example.com', role: 'User', status: 'Active', joined: '2023-11-12' },
            ]);
            setLoading(false);
        }, 1000);
    }, []);

    return (
        <div>
            <div style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h1 style={{ fontSize: '1.875rem', fontWeight: '700', color: '#111827', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <Shield size={32} color="var(--primary-color)" />
                        Admin Dashboard
                    </h1>
                    <p style={{ color: '#6B7280', marginTop: '0.5rem' }}>Manage users and system settings.</p>
                </div>
                <button className="btn btn-primary">Add New User</button>
            </div>

            <div style={{ backgroundColor: 'white', borderRadius: '1rem', boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)', overflow: 'hidden' }}>
                {/* Toolbar */}
                <div style={{ padding: '1.5rem', borderBottom: '1px solid #E5E7EB', display: 'flex', gap: '1rem' }}>
                    <div style={{ position: 'relative', flex: 1, maxWidth: '400px' }}>
                        <Search size={20} style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: '#9CA3AF' }} />
                        <input
                            type="text"
                            placeholder="Search users..."
                            style={{
                                width: '100%',
                                padding: '0.625rem 0.625rem 0.625rem 2.5rem',
                                borderRadius: '0.5rem',
                                border: '1px solid #D1D5DB',
                                outline: 'none'
                            }}
                        />
                    </div>
                    <button className="btn btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.625rem 1rem' }}>
                        <Filter size={18} /> Filter
                    </button>
                </div>

                {/* Table */}
                <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                        <thead style={{ backgroundColor: '#F9FAFB', borderBottom: '1px solid #E5E7EB' }}>
                            <tr>
                                <th style={{ padding: '1rem 1.5rem', fontSize: '0.75rem', fontWeight: '600', color: '#6B7280', textTransform: 'uppercase' }}>Name</th>
                                <th style={{ padding: '1rem 1.5rem', fontSize: '0.75rem', fontWeight: '600', color: '#6B7280', textTransform: 'uppercase' }}>Role</th>
                                <th style={{ padding: '1rem 1.5rem', fontSize: '0.75rem', fontWeight: '600', color: '#6B7280', textTransform: 'uppercase' }}>Status</th>
                                <th style={{ padding: '1rem 1.5rem', fontSize: '0.75rem', fontWeight: '600', color: '#6B7280', textTransform: 'uppercase' }}>Joined</th>
                                <th style={{ padding: '1rem 1.5rem', fontSize: '0.75rem', fontWeight: '600', color: '#6B7280', textTransform: 'uppercase' }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr>
                                    <td colSpan="5" style={{ padding: '3rem', textAlign: 'center', color: '#6B7280' }}>Loading users...</td>
                                </tr>
                            ) : (
                                users.map((user) => (
                                    <tr key={user.id} style={{ borderBottom: '1px solid #E5E7EB' }}>
                                        <td style={{ padding: '1rem 1.5rem' }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                                <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: '#E0E7FF', color: '#4F46E5', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '600', fontSize: '0.875rem' }}>
                                                    {user.name.charAt(0)}
                                                </div>
                                                <div>
                                                    <div style={{ fontWeight: '500', color: '#111827' }}>{user.name}</div>
                                                    <div style={{ fontSize: '0.875rem', color: '#6B7280' }}>{user.email}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td style={{ padding: '1rem 1.5rem', color: '#4B5563' }}>{user.role}</td>
                                        <td style={{ padding: '1rem 1.5rem' }}>
                                            <span style={{
                                                padding: '0.25rem 0.75rem',
                                                borderRadius: '9999px',
                                                fontSize: '0.75rem',
                                                fontWeight: '500',
                                                backgroundColor: user.status === 'Active' ? '#DEF7EC' : '#FDE8E8',
                                                color: user.status === 'Active' ? '#03543F' : '#9B1C1C'
                                            }}>
                                                {user.status}
                                            </span>
                                        </td>
                                        <td style={{ padding: '1rem 1.5rem', color: '#6B7280' }}>{user.joined}</td>
                                        <td style={{ padding: '1rem 1.5rem' }}>
                                            <button style={{ background: 'none', border: 'none', color: '#9CA3AF', cursor: 'pointer' }}>
                                                <MoreVertical size={20} />
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
