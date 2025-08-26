'use client'
import { useState } from 'react'
export function TextInput({ label, type = 'text', value, onChange,placeholder }: any) {
return (
<label style={{ display: 'block', marginBottom: 12 }}>
<div style={{ fontSize: 12, marginBottom: 4 }}>{label}</div>
<input
type={type}
value={value}
onChange={(e) => onChange(e.target.value)}
placeholder={placeholder}
style={{ padding: 8, width: '100%', border: '1px solid #ddd',
borderRadius: 6 }}
/>
</label>
)
}
export function Button({ children, onClick, type = 'button' }: any) {
return (
<button type={type} onClick={onClick} style={{ padding: '8px 14px',
borderRadius: 6, border: '1px solid #ddd' }}>
{children}
</button>
)
}