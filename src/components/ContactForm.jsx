import React from 'react'


export default function ContactForm(){
const [form, setForm] = React.useState({name:'',email:'',message:''})
const submit = e =>{
e.preventDefault()
alert('Form submitted (demo)')
}
return (
<form onSubmit={submit} className="space-y-4">
<input className="w-full border rounded p-3" placeholder="Name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/>
<input className="w-full border rounded p-3" placeholder="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/>
<textarea className="w-full border rounded p-3" placeholder="Message" value={form.message} onChange={e=>setForm({...form,message:e.target.value})}/>
<div className="flex gap-4">
<button className="px-4 py-2 bg-primary text-white rounded">Send Message</button>
<button type="reset" className="px-4 py-2 border rounded">Reset</button>
</div>
</form>
)
}