import { HomeIcon } from '@primer/octicons-react';
import Link from 'next/link'; 
import { ActiveLink } from '../active-link/ActiveLink';

const navItems = [
  { text: `About`,    path: `/about` },
  { text:  `Pricing`, path: `/pricing` },
  { text: `Contact`,  path: `/contact` },
];

export const Navbar = () =>{ 
 
  const isOpen = true;
  return (
    <nav className="flex navbar">
      <div className="container">
        
        <div className="logo">
          <Link href="/" className='flex items-center'>
            <HomeIcon size={15} className='mr-2'/>
              MiApp
          </Link>
        </div>
        
        {/* Links */}
        <ul className={`nav-links ${isOpen ? 'active' : ''}`}>
          {
            navItems.map((item)=>{
              return (
              <ActiveLink key={item.path+2} path={item.path} text={item.text} />)
            })
          }
        </ul>

      </div>
    </nav>
  );
}