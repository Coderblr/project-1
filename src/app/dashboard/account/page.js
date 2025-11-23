"use client";

import React, { useState } from 'react';
import { CreditCard, Save, Plus } from 'lucide-react';

export default function AccountGenerationPage() {
    const [accountType, setAccountType] = useState('Deposit');
    const [formData, setFormData] = useState({
        cifNumber: '',
        branchCode: '',
        amount: '',
        currency: 'INR',
        // Specific fields will be handled dynamically or added here
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        console.log(`Creating ${accountType} account with data:`, formData);

        // ------------------------------------------------------------------
        // BACKEND INTEGRATION POINT
        // ------------------------------------------------------------------
        // Endpoint: /api/accounts/create
        // Method: POST
        // Body: { type: accountType, ...formData }
        // ------------------------------------------------------------------

        alert(`${accountType} Account Creation Simulated!`);
    };

    const renderSpecificFields = () => {
        switch (accountType) {
            case 'Deposit':
                return (
                    <>
                        <div className="form-group">
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: '#374151' }}>Deposit Type</label>
                            <select style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid #D1D5DB' }}>
                                <option>Savings</option>
                                <option>Current</option>
                                <option>Fixed Deposit</option>
                                <option>Recurring Deposit</option>
                            </select>
                        </div>
                    </>
                );
            case 'CCOD':
                return (
                    <>
                        <div className="form-group">
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: '#374151' }}>Limit Amount</label>
                            <input type="number" className="form-input" style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid #D1D5DB' }} />
                        </div>
                        <div className="form-group">
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: '#374151' }}>Expiry Date</label>
                            <input type="date" className="form-input" style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid #D1D5DB' }} />
                        </div>
                    </>
                );
            case 'Loan':
            case 'CLTL':
            case 'KCC':
                return (
                    <>
                        <div className="form-group">
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: '#374151' }}>Loan Amount</label>
                            <input type="number" className="form-input" style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid #D1D5DB' }} />
                        </div>
                        <div className="form-group">
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: '#374151' }}>Tenure (Months)</label>
                            <input type="number" className="form-input" style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid #D1D5DB' }} />
                        </div>
                        <div className="form-group">
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: '#374151' }}>Interest Rate (%)</label>
                            <input type="number" step="0.01" className="form-input" style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid #D1D5DB' }} />
                        </div>
                    </>
                );
            default:
                return null;
        }
    };

    return (
        <div>
            <div style={{ marginBottom: '2rem' }}>
                <h1 style={{ fontSize: '1.875rem', fontWeight: '700', color: '#111827', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <CreditCard size={32} color="var(--primary-color)" />
                    Account Creation
                </h1>
                <p style={{ color: '#6B7280', marginTop: '0.5rem' }}>Open new accounts for existing CIFs.</p>
            </div>

            <div style={{ backgroundColor: 'white', padding: '2rem', borderRadius: '1rem', boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)' }}>
                <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>

                    <div style={{ gridColumn: '1 / -1' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: '#374151' }}>Account Type</label>
                        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                            {['Deposit', 'CCOD', 'CLTL', 'KCC', 'Loan'].map((type) => (
                                <button
                                    key={type}
                                    type="button"
                                    onClick={() => setAccountType(type)}
                                    style={{
                                        padding: '0.75rem 1.5rem',
                                        borderRadius: '0.5rem',
                                        border: accountType === type ? '2px solid var(--primary-color)' : '1px solid #D1D5DB',
                                        backgroundColor: accountType === type ? 'rgba(40, 0, 113, 0.05)' : 'white',
                                        color: accountType === type ? 'var(--primary-color)' : '#374151',
                                        fontWeight: '600',
                                        cursor: 'pointer',
                                        transition: 'all 0.2s'
                                    }}
                                >
                                    {type}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div style={{ gridColumn: '1 / -1', height: '1px', backgroundColor: '#E5E7EB', margin: '1rem 0' }}></div>

                    <div className="form-group">
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: '#374151' }}>CIF Number</label>
                        <input
                            type="text"
                            required
                            placeholder="Enter CIF Number"
                            style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid #D1D5DB' }}
                            value={formData.cifNumber}
                            onChange={(e) => setFormData({ ...formData, cifNumber: e.target.value })}
                        />
                    </div>

                    <div className="form-group">
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: '#374151' }}>Branch Code</label>
                        <input
                            type="text"
                            required
                            placeholder="e.g. 00123"
                            style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid #D1D5DB' }}
                            value={formData.branchCode}
                            onChange={(e) => setFormData({ ...formData, branchCode: e.target.value })}
                        />
                    </div>

                    {renderSpecificFields()}

                    <div style={{ gridColumn: '1 / -1', marginTop: '2rem', display: 'flex', justifyContent: 'flex-end' }}>
                        <button type="submit" className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Plus size={20} />
                            Create {accountType} Account
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
