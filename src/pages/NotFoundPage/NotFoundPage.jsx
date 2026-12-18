import notFoundImage from "../../assets/not-found.png";
import "./NotFoundPage.css";

function NotFoundPage() {
  return (
    <div className="not-found">
      <div className="card not-found-card">
        <img className="not-found-image" src={notFoundImage} alt="خطای ۴۰۴" />
        <p className="not-found-text">صفحه مورد نظر پیدا نشد!</p>
      </div>
    </div>
  );
}

export default NotFoundPage;
