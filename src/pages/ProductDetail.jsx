import React from 'react'
import { useParams } from 'react-router-dom'
import { PRODUCTS } from '../data/products'


export default function ProductDetail(){
const {slug} = useParams()
const p = PRODUCTS.find(x=> x.slug === slug)
if(!p) return <div className="p-6">Product not found</div>
return (
<div className="max-w-[var(--max-width)] mx-auto px-6 py-12 grid md:grid-cols-2 gap-8">
<div>
<img src={p.image} alt={p.title} className="w-full rounded"/>
</div>
<div>
<h1 className="text-2xl font-bold">{p.title}</h1>
<p className="text-gray-600 mt-4">{p.description}</p>
<div className="mt-6">
<h4 className="font-semibold">Specifications</h4>
<ul className="mt-2 text-sm text-gray-700 space-y-1">
{Object.entries(p.specs).map(([k,v])=> <li key={k}><strong>{k}:</strong> {v}</li>)}
</ul>
</div>
<div className="mt-6 flex gap-4">
<button className="px-4 py-2 bg-primary text-white rounded">Enquire</button>
<button className="px-4 py-2 border rounded">Download Brochure</button>
</div>
</div>
</div>
)
}