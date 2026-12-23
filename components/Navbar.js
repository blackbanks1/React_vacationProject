import Link from 'next/link';


function Navbar() {
    const Navlinks = [
        {href:"/" , label: "Home"},
        {href:"/subjects" , label:"Subjects"},
        {href:"/practice" , label:"Practice"},
        {href:"/quiz", label:"Quiz"},
        {href:"/dashboard" , label:"Dashboard"},
    ];
  return (
    <nav className ="flex items-center justify-between bg-blue-800 px-6 py-4 text-white">
        <Link href = "/" className = "text-xl font-bold tracking-tight">
        Smart School
        </Link>

    <div className="flex items-center gap-6">
        {Navlinks.map((link)=>(
            <Link
            key = {link.href}
            href = {link.href}
            className="text-sm font-medium text-slate-100 focus:font-bold focus:text-md hover:font-bold transition">
                {link.label}
                </Link>
        ))}
        <Link href = "/login" className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover: transition">
        Login
        </Link>
        </div>
    </nav>    
  );
}

export default Navbar