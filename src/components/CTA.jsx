import React from 'react'


export default function CTA(){
return (
<section className="bg-primary text-white py-12">
<div className="max-w-[var(--max-width)] mx-auto px-6 flex flex-col md:flex-row items-center justify-between">
<div>
<h3 className="text-xl font-semibold">Ready to upgrade your plant?</h3>
<p className="text-sm mt-1">Talk to our engineers for a free consultation and quote.</p>
</div>
<div className="mt-6 md:mt-0">
<a className="px-6 py-3 bg-white text-primary rounded-md">Request Quote</a>
</div>
</div>
</section>
)
}