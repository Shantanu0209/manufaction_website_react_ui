import React from 'react'
import ServiceItem from '../components/ServiceItem'


export default function Services(){
return (
<div className="max-w-[var(--max-width)] mx-auto px-6 py-12">
<h1 className="text-3xl font-bold">Services</h1>
<p className="text-gray-600 mt-2">From design to maintenance — we cover the complete lifecycle.</p>
<div className="mt-6 grid md:grid-cols-2 gap-6">
<ServiceItem title="Turnkey Projects" desc="Full plant design and supply." icon="🏗️" />
<ServiceItem title="Retrofit & Upgrades" desc="Modernize existing equipment." icon="🔩" />
<ServiceItem title="Spare Parts" desc="Genuine spares with fast delivery." icon="📦" />
<ServiceItem title="Field Service" desc="Trained technicians across regions." icon="🧰" />
</div>
</div>
)
}