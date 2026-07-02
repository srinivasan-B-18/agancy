import Image from 'next/image'
import logo from "@/assets/images/logo-mix.svg"
import Link from 'next/link'

const Navbar = () => {
  return (
    <div>
        <div className='bg-neutral-900 text-white'>
            <div className='container mx-auto border-b border-gray-500'>
                <nav className='p-4 pb-6 flex items-center justify-between'>
                    <Image src={logo} alt='logo'/>
                    <div className='flex gap-6 uppercase font-semibold tracking-widest'>
                        <Link href={'/'}>Home</Link>
                        <Link href={'/'}>About</Link>
                        <Link href={'/'}>Service</Link>
                    </div>
                    <button className='p-2 px-5 rounded-full text-sm capitalize border-2'>Book a Call</button>
                </nav>
            </div>
        </div>
    </div>
  )
}

export default Navbar