import React from 'react';
import { ArrowUpRight, Users, CreditCard, Activity } from 'lucide-react';

export default function DashboardPage() {
    return (
        <div>
            <h1 style={{ fontSize: '1.875rem', fontWeight: '700', marginBottom: '2rem', color: '#111827' }}>Dashboard Overview</h1>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
                {[
                    { label: 'Total CIFs Generated', value: '1,234', icon: Users, color: '#2563EB' },
                    { label: 'Accounts Created', value: '856', icon: CreditCard, color: '#10B981' },
                    { label: 'API Requests', value: '45.2k', icon: Activity, color: '#8B5CF6' },
                ].map((stat, i) => (
                    <div key={i} style={{
                        backgroundColor: 'white',
                        padding: '1.5rem',
                        borderRadius: '1rem',
                        boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '1rem'
                    }}>
                        <div style={{
                            width: '48px',
                            height: '48px',
                            borderRadius: '0.75rem',
                            backgroundColor: `${stat.color}20`,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: stat.color
                        }}>
                            <stat.icon size={24} />
                        </div>
                        <div>
                            <p style={{ color: '#6B7280', fontSize: '0.875rem', fontWeight: '500' }}>{stat.label}</p>
                            <p style={{ fontSize: '1.5rem', fontWeight: '700', color: '#111827' }}>{stat.value}</p>
                        </div>
                    </div>
                ))}
            </div>

            <div style={{ backgroundColor: 'white', borderRadius: '1rem', padding: '1.5rem', boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                    <h2 style={{ fontSize: '1.25rem', fontWeight: '600', color: '#111827' }}>Recent Activity</h2>
                    <button style={{ color: 'var(--primary-color)', fontWeight: '500', fontSize: '0.875rem', background: 'none', border: 'none', cursor: 'pointer' }}>View All</button>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {[1, 2, 3].map((i) => (
                        <div key={i} style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            padding: '1rem',
                            backgroundColor: '#F9FAFB',
                            borderRadius: '0.75rem'
                        }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#E5E7EB' }}></div>
                                <div>
                                    <p style={{ fontWeight: '500', color: '#111827' }}>New Account Created</p>
                                    <p style={{ fontSize: '0.875rem', color: '#6B7280' }}>Savings Account - SBIN0001234</p>
                                </div>
                            </div>
                            <span style={{ fontSize: '0.875rem', color: '#6B7280' }}>2 mins ago</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
