import React from 'react'


export default function About(){
return (
<div className="max-w-[var(--max-width)] mx-auto px-6 py-12">
<h1 className="text-3xl font-bold">About Us</h1>
<p className="text-gray-600 mt-4">We are a trusted manufacturer with decades of experience in building robust machines for the food, packaging and processing industries. Our factory and design teams focus on durability, hygiene and operator safety.</p>
<div className="mt-6 grid md:grid-cols-3 gap-6">
<div className="p-6 border rounded">Founded: 1998</div>
<div className="p-6 border rounded">ISO Certified</div>
<div className="p-6 border rounded">PAN India Service</div>
</div>
</div>
)
}