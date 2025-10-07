import React from 'react'
import { PRODUCTS } from '../data/products'
import ProductList from '../components/ProductList'


export default function Products(){
return (
<div className="max-w-[var(--max-width)] mx-auto px-6 py-12">
<h1 className="text-3xl font-bold">Products</h1>
<p className="text-gray-600 mt-2">Browse our product range — equipment for processing and SME manufacturing.</p>
<div className="mt-6">
<ProductList items={PRODUCTS} />
</div>
</div>
)
}