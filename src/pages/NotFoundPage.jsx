import { Link } from 'react-router-dom';

function NotFoundPage() {
  return (
    <section className="single-column-page">
      <div className="panel not-found">
        <h2>404</h2>
        <p>Halaman yang Anda cari tidak ditemukan.</p>
        <Link to="/" className="btn-primary inline-btn">
          Kembali ke beranda
        </Link>
      </div>
    </section>
  );
}

export default NotFoundPage;
