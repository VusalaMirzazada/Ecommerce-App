import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <div className="page">
      <h1>404 - Səhifə tapılmadı</h1>
      <p className="state-message">Axtardığınız səhifə mövcud deyil!</p>
      <Link to="/" className="btn btn--primary">Əsas səhifəyə qayıt</Link>
    </div>
  );
}

export default NotFoundPage;