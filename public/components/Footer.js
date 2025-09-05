export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white p-4 text-center mt-8">
      <p>&copy; {new Date().getFullYear()} GreenGarden - <Link href="/privacy-policy">Privacy Policy</Link> - <Link href="/cookie-policy">Cookie Policy</Link></p>
    </footer>
  );
}