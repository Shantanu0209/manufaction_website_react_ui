import React from 'react'
import ContactForm from '../components/ContactForm'


export default function Contact(){
return (
<div className="max-w-[var(--max-width)] mx-auto px-6 py-12 grid md:grid-cols-2 gap-8">
<div>
<h1 className="text-2xl font-bold">Contact Sales</h1>
<p className="mt-2 text-gray-600">Tell us about your project. We'll respond within 24 hours.</p>
<div className="mt-6">
<ContactForm />
</div>
</div>
<div>
<h3 className="font-semibold">Our Office</h3>
<p className="mt-2 text-sm text-gray-600">123 Industrial Road, Pune, Maharashtra, India</p>
<p className="mt-4 text-sm">Phone: +91 98765 43210</p>
<div className="mt-6">
<iframe title="map" src="https://maps.google.com/maps?q=pune&t=&z=13&ie=UTF8&iwloc=&output=embed" className="w-full h-64 border-0"/>
</div>
</div>
</div>
)
}