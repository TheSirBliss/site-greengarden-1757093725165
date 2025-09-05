```javascript
import { useRouter } from 'next/router';

export default function BlogPost() {
  const router = useRouter();
  const { slug } = router.query;

  // In un'applicazione reale, recupereresti i dati del post dal database o da un'API
  const post = {
    title: `Post del Blog: ${slug}`,
    content: 'Questo è il contenuto del post del blog.',
  };

  return (
    <div className="container mx-auto p-8">
      <h1 className="text-3xl font-bold mb-4">{post.title}</h1>
      <p className="text-lg">{post.content}</p>
    </div>
  );
}