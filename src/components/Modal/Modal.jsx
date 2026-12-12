import { CloseIcon } from "../Icons/Icons.jsx";
import "./Modal.css";

function Modal({ title, onClose, children }) {
  return (
    <div className="modal-overlay">
      {/* جعبه سفید مودال */}
      <div className="modal" role="dialog" aria-modal="true" aria-label={title}>
        {/* عنوان و دکمه بستن */}
        <div className="modal-header">
          <h3 className="modal-title">{title}</h3>

          <button className="modal-close" onClick={onClose} aria-label="بستن">
            <CloseIcon />
          </button>
        </div>

        {/* محتوای مودال */}
        {children}
      </div>
    </div>
  );
}

export default Modal;
