import './Logo.css'
import { Link } from 'react-router'


interface LogoProps {
    to?: string
}
export default function Logo({ to = '/' }: LogoProps) {
    return (
        <Link to={to} className='logo'>
            <span />
        </Link>
    )
}