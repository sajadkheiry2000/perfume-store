import { useState } from "react";

function ProductGallery({ images = [], productName }) {
  const [selectedImage, setSelectedImage] = useState(images[0]);
  return (
    <div className="product-gallery">
      <div className="main-product-image">
        <img src={selectedImage} alt={productName} />
      </div>
      <div className="thumbnail-list">
        {images.map((image, index) => (
          <button key={image} className={`thumbnail-btn ${selectedImage === image ? "active" : ""}`} onClick={() => setSelectedImage(image)}>
            <img src={image} alt={`${productName} ${index + 1}`} />
          </button>
        ))}
      </div>
    </div>
  );
}
export default ProductGallery;
