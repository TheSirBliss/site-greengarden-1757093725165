import Head from 'next/head';
import Footer from '../components/Footer';

export default function PrivacyPolicy() {
  return (
    <>
      <Head>
        <title>Privacy Policy | GreenGarden</title>
        <meta name="description" content="GreenGarden Privacy Policy" />
      </Head>
      <div className="container mx-auto p-8">
        <h1>Privacy Policy</h1>
        <p>Testo placeholder per la Privacy Policy.</p>
      </div>
      <Footer />
    </>
  );
}