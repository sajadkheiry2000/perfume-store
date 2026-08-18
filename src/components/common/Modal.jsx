function Modal({
    show,
    title,
    message,
    onClose,
}) {
    if (!show) {
        return null;
    }

    return (
        <div className="custom-modal-backdrop">
            <div className="custom-modal">
                <button
                    className="modal-close-btn"
                    onClick={onClose}
                    aria-label="بستن"
                >
                    <i className="bi bi-x-lg"></i>
                </button>

                <h3>{title}</h3>

                <p>{message}</p>

                <button
                    className="btn btn-gold"
                    onClick={onClose}
                >
                    متوجه شدم
                </button>
            </div>
        </div>
    );
}

export default Modal;
