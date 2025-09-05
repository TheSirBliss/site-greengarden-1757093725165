import Head from 'next/head';
import Footer from '../components/Footer';

export default function CookiePolicy() {
  return (
    <>
      <Head>
        <title>Cookie Policy | GreenGarden</title>
        <meta name="description" content="GreenGarden Cookie Policy" />
      </Head>
      <div className="container mx-auto p-8">
        <h1>Cookie Policy</h1>
        <p>Testo placeholder per la Cookie Policy.</p>
      </div>
      <Footer />
    </>
  );
}