import Head from 'next/head';
import { Main } from '../components/main';

export default function Home() {
  return (
    <>
      <Head>
        <title>mutably GmbH | About and Contact</title>
        <meta
          name='description'
          content='Company and contact information for mutably GmbH.'
        />
      </Head>
      <Main />
    </>
  );
}
