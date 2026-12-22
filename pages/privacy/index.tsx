import Head from 'next/head';
import Link from 'next/link';
import DataPrivacyComponent from '../../components/dataprivacy';

export default function PrivacyPage() {
  return (
    <main lang='de' className='min-h-screen bg-gray-900'>
      <Head>
        <title>mutably GmbH | Datenschutzerklärung</title>
      </Head>
      <div className='mx-auto max-w-7xl px-4 pt-8 text-sm sm:px-6 lg:px-8'>
        <Link href='/' className='text-gray-400 hover:text-white'>
          mutably GmbH
        </Link>
      </div>
      <DataPrivacyComponent />
    </main>
  );
}
