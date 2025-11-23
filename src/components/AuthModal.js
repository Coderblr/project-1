import React, { useState } from 'react';
import { X, Mail, Lock, User, ArrowRight } from 'lucide-react';

const AuthModal = ({ isOpen, onClose, initialMode = 'login' }) => {
    const [mode, setMode] = useState(initialMode); // 'login' or 'register'

    React.useEffect(() => {
        setMode(initialMode);
    }, [initialMode, isOpen]);

    if (!isOpen) return null;

    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 100,
            backdropFilter: 'blur(4px)'
        }} onClick={onClose}>
            <div style={{
                backgroundColor: 'white',
                borderRadius: '1.5rem',
                width: '100%',
                maxWidth: '480px',
                padding: '2.5rem',
                position: 'relative',
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
                animation: 'fadeIn 0.3s ease-out'
            }} onClick={e => e.stopPropagation()}>

                <button
                    onClick={onClose}
                    style={{
                        position: 'absolute',
                        top: '1.5rem',
                        right: '1.5rem',
                        background: 'none',
                        border: 'none',
                        color: 'var(--text-secondary)',
                        cursor: 'pointer'
                    }}
                >
                    <X size={24} />
                </button>

                <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                    <h2 style={{ fontSize: '2rem', fontWeight: '700', color: 'var(--primary-color)', marginBottom: '0.5rem' }}>
                        {mode === 'login' ? 'Welcome Back' : 'Create Account'}
                    </h2>
                    <p style={{ color: 'var(--text-secondary)' }}>
                        {mode === 'login' ? 'Enter your credentials to access your account' : 'Get started with test data generation today'}
                    </p>
                </div>

                {/* Tabs */}
                <div style={{
                    display: 'flex',
                    backgroundColor: '#f3f4f6',
                    padding: '0.25rem',
                    borderRadius: '0.75rem',
                    marginBottom: '2rem'
                }}>
                    <button
                        style={{
                            flex: 1,
                            padding: '0.75rem',
                            borderRadius: '0.5rem',
                            border: 'none',
                            fontWeight: '600',
                            backgroundColor: mode === 'login' ? 'white' : 'transparent',
                            color: mode === 'login' ? 'var(--primary-color)' : 'var(--text-secondary)',
                            boxShadow: mode === 'login' ? '0 1px 3px 0 rgba(0, 0, 0, 0.1)' : 'none',
                            transition: 'all 0.2s'
                        }}
                        onClick={() => setMode('login')}
                    >
                        Login
                    </button>
                    <button
                        style={{
                            flex: 1,
                            padding: '0.75rem',
                            borderRadius: '0.5rem',
                            border: 'none',
                            fontWeight: '600',
                            backgroundColor: mode === 'register' ? 'white' : 'transparent',
                            color: mode === 'register' ? 'var(--primary-color)' : 'var(--text-secondary)',
                            boxShadow: mode === 'register' ? '0 1px 3px 0 rgba(0, 0, 0, 0.1)' : 'none',
                            transition: 'all 0.2s'
                        }}
                        onClick={() => setMode('register')}
                    >
                        Register
                    </button>
                </div>

                <form onSubmit={(e) => e.preventDefault()} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                    {mode === 'register' && (
                        <div style={{ position: 'relative' }}>
                            <User size={20} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
                            <input
                                type="text"
                                placeholder="Full Name"
                                style={{
                                    width: '100%',
                                    padding: '1rem 1rem 1rem 3rem',
                                    borderRadius: '0.75rem',
                                    border: '1px solid var(--border-color)',
                                    fontSize: '1rem',
                                    outline: 'none',
                                    transition: 'border-color 0.2s'
                                }}
                                onFocus={(e) => e.target.style.borderColor = 'var(--primary-color)'}
                                onBlur={(e) => e.target.style.borderColor = 'var(--border-color)'}
                            />
                        </div>
                    )}

                    <div style={{ position: 'relative' }}>
                        <Mail size={20} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
                        <input
                            type="email"
                            placeholder="Email Address"
                            style={{
                                width: '100%',
                                padding: '1rem 1rem 1rem 3rem',
                                borderRadius: '0.75rem',
                                border: '1px solid var(--border-color)',
                                fontSize: '1rem',
                                outline: 'none',
                                transition: 'border-color 0.2s'
                            }}
                            onFocus={(e) => e.target.style.borderColor = 'var(--primary-color)'}
                            onBlur={(e) => e.target.style.borderColor = 'var(--border-color)'}
                        />
                    </div>

                    <div style={{ position: 'relative' }}>
                        <Lock size={20} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
                        <input
                            type="password"
                            placeholder="Password"
                            style={{
                                width: '100%',
                                padding: '1rem 1rem 1rem 3rem',
                                borderRadius: '0.75rem',
                                border: '1px solid var(--border-color)',
                                fontSize: '1rem',
                                outline: 'none',
                                transition: 'border-color 0.2s'
                            }}
                            onFocus={(e) => e.target.style.borderColor = 'var(--primary-color)'}
                            onBlur={(e) => e.target.style.borderColor = 'var(--border-color)'}
                        />
                    </div>

                    {mode === 'login' && (
                        <div style={{ textAlign: 'right' }}>
                            <a href="#" style={{ color: 'var(--primary-color)', fontSize: '0.875rem', fontWeight: '500' }}>Forgot Password?</a>
                        </div>
                    )}

                    <button className="btn btn-primary" style={{ marginTop: '0.5rem', padding: '1rem' }}>
                        {mode === 'login' ? 'Sign In' : 'Create Account'} <ArrowRight size={20} style={{ marginLeft: '0.5rem' }} />
                    </button>
                </form>

                <div style={{ marginTop: '2rem', textAlign: 'center', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                    By continuing, you agree to our <a href="#" style={{ color: 'var(--primary-color)', fontWeight: '500' }}>Terms of Service</a> and <a href="#" style={{ color: 'var(--primary-color)', fontWeight: '500' }}>Privacy Policy</a>.
                </div>
            </div>
        </div>
    );
};

export default AuthModal;
