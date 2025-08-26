import './globals.css'
import { AuthProvider } from '@/context/auth'
export default function RootLayout({ children }: { children: React.ReactNode })
{
return (
<html lang="en">
<body>
<AuthProvider>
<div style={{ maxWidth: 960, margin: '40px auto', padding: 20 }}>
{children}
</div>
</AuthProvider>
</body>
</html>
)
}