import React from 'react'
import { NavLink } from 'react-router-dom'


export default function Navbar(){
return (
<nav className="bg-white shadow-sm">
<div className="max-w-[var(--max-width)] mx-auto px-6 py-4 flex items-center justify-between">
<div className="flex items-center gap-4">
<img src="/public/assets/logo.png" alt="logo" className="h-10 w-10 object-contain"/>
<div>
<div className="font-bold text-lg">Acme Manufacturing</div>
<div className="text-sm text-gray-500">Industrial & SME Solutions</div>
</div>
</div>


<div className="hidden md:flex gap-6 items-center">
<NavLink to="/" className={({isActive})=> isActive? 'text-primary font-semibold':'text-gray-700'}>Home</NavLink>
<NavLink to="/products" className={({isActive})=> isActive? 'text-primary font-semibold':'text-gray-700'}>Products</NavLink>
<NavLink to="/services" className={({isActive})=> isActive? 'text-primary font-semibold':'text-gray-700'}>Services</NavLink>
<NavLink to="/about" className={({isActive})=> isActive? 'text-primary font-semibold':'text-gray-700'}>About</NavLink>
<NavLink to="/contact" className={({isActive})=> isActive? 'text-primary font-semibold':'text-gray-700'}>Contact</NavLink>
<a href="#" className="ml-4 px-4 py-2 bg-accent text-white rounded-md">Get Quote</a>
</div>


{/* mobile menu toggle simple */}
<div className="md:hidden">
<MobileMenu />
</div>
</div>
</nav>
)
}


function MobileMenu(){
const [open, setOpen] = React.useState(false)
return (
<div>
<button onClick={()=>setOpen(o=>!o)} className="p-2 rounded-md border">
<span>{open? 'Close':'Menu'}</span>
</button>
{open && (
<div className="absolute right-4 mt-2 bg-white shadow-lg rounded-md p-4 w-48">
<NavLink to="/">Home</NavLink>
<br/>
<NavLink to="/products">Products</NavLink>
<br/>
<NavLink to="/services">Services</NavLink>
<br/>
<NavLink to="/about">About</NavLink>
<br/>
<NavLink to="/contact">Contact</NavLink>
</div>
)}
</div>
)
}