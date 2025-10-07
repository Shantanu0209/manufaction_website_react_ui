import React from 'react'


export default function Footer(){
return (
<footer className="bg-gray-900 text-gray-200 mt-12">
<div className="max-w-[var(--max-width)] mx-auto px-6 py-12 grid md:grid-cols-3 gap-6">
<div>
<img src="/public/assets/logo-white.png" alt="logo" className="h-10 mb-3"/>
<p className="text-sm">Copyright © {new Date().getFullYear()} Acme Manufacturing</p>
</div>
<div>
<h5 className="font-semibold">Quick Links</h5>
<ul className="mt-3 space-y-2 text-sm text-gray-300">
<li>Products</li>
<li>Services</li>
<li>Contact</li>
</ul>
</div>
<div>
<h5 className="font-semibold">Contact</h5>
<p className="text-sm mt-3">+91 98765 43210<br/>support@acme.com</p>
</div>
</div>
</footer>
)
}