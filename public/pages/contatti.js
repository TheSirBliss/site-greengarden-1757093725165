```javascript
export default function Contatti() {
  const contactInfo = {
    address: "Via Roma 10, Milano",
    phone: "+39 345 678 9012",
    email: "info@greengarden.it",
  };

  return (
    <div className="container mx-auto p-8">
      <h1 className="text-3xl font-bold mb-4">Contatti</h1>
      <div className="mb-4">
        <p className="font-bold">Indirizzo:</p>
        <p>{contactInfo.address}</p>
      </div>
      <div className="mb-4">
        <p className="font-bold">Telefono:</p>
        <p><a href={`tel:${contactInfo.phone}`}>{contactInfo.phone}</a></p>
      </div>
      <div className="mb-4">
        <p className="font-bold">Email:</p>
        <p><a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a></p>
      </div>
      <form>
        {/* Aggiungere un form di contatto qui, se necessario */}
      </form>
    </div>
  );
}