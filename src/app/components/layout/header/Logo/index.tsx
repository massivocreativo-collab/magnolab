import Image from 'next/image';
import Link from 'next/link';

interface HeaderProps { }
const Logo: React.FC<HeaderProps> = () => {
    return (
        <Link href="/">
            <Image
                src="/images/logo/Logo_Magnolab.svg"
                alt="logo"
                width={140}
                height={40}
                quality={100}
                priority={true}
                className='h-10 w-auto dark:hidden'
            />
            <Image
                src="/images/logo/Logo_Magnolab.svg"
                alt="logo"
                width={140}
                height={40}
                quality={100}
                className='h-10 w-auto dark:block hidden'
            />
        </Link>
    );
};

export default Logo;
