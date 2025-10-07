import React from 'react'
import Hero from '../components/Hero'
import ProductList from '../components/ProductList'
import { PRODUCTS } from '../data/products'
import ServiceItem from '../components/ServiceItem'
import CTA from '../components/CTA'


export default function Home(){
return (
<div>
<Hero />


<section className="max-w-[var(--max-width)] mx-auto px-6 py-12">
<h2 className="text-2xl font-semibold">Featured Products</h2>
<p className="text-gray-600 mt-2">Hand-picked machines for small and medium enterprises.</p>
<div className="mt-6">
<ProductList items={PRODUCTS} />
</div>
</section>


<section className="bg-gray-50 py-12">
<div className="max-w-[var(--max-width)] mx-auto px-6 grid md:grid-cols-3 gap-6">
<ServiceItem title="Custom Fabrication" desc="Tailored machine frames, guards and tooling." icon="⚙️" />
<ServiceItem title="Installation & Commissioning" desc="On-site setup and operator training." icon="🔧" />
<ServiceItem title="Spare Parts & Support" desc="Genuine parts and fast service contracts." icon="📦" />
</div>
</section>


<CTA />
</div>
)
}