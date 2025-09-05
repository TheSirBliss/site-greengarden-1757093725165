```javascript
import Link from 'next/link';

const servizi = [
  { name: "Manutenzione giardini", description: "Cura periodica del verde e potature." },
  { name: "Progettazione", description: "Creazione di spazi verdi personalizzati." },
];

export default function Servizi() {
  return (
    <div className="container mx-auto p-8">
      <h1 className="text-3xl font-bold mb-4">I Nostri Servizi</h1>
      {servizi.map((servizio, index) => (
        <div key={index} className="mb-8 border p-4 rounded shadow">
          <h2 className="text-2xl font-bold mb-2">{servizio.name}</h2>
          <p className="text-lg mb-4">{servizio.description}</p>
          <Link href={`/servizi/${servizio.name.toLowerCase().replace(/ /g, '-')}`}>
            <a className="bg-accent text-white px-6 py-3 rounded-full hover:bg-yellow-600">Prenota</a>
          </Link>
        </div>
      ))}
    </div>
  );
}