import React from "react";
import ImageCard from "./ImageCard";
import "./Gallery.css";

function Gallery() {
  const images = [
    {
      id: 1,
      url: "https://images.unsplash.com/photo-1500534623283-312aade485b7",
      title: "Mountain",
      description: "Beautiful mountain view"
    },
    {
      id: 2,
      url: "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
      title: "Nature",
      description: "Beautiful nature scenery"
    },
    {
      id: 3,
      url: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e",
      title: "Forest",
      description: "Green and peaceful forest"
    },
    {
      id: 4,
      url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
      title: "Sunset",
      description: "Sunset view over the ocean"
    },
    {
      id: 5,
      url: "https://images.unsplash.com/photo-1433086966358-54859d0ed716",
      title: "Waterfall",
      description: "Peaceful waterfall in nature"
    },
    {
      id: 6,
      url: "https://images.unsplash.com/photo-1500534623283-312aade485b7",
      title: "Beach",
      description: "Beautiful beach and sea"
    },
    {
      id: 7,
      url: "https://images.unsplash.com/photo-1519501025264-65ba15a82390",
      title: "City Lights",
      description: "City lights at night"
    },
    {
      id: 8,
      url: "https://images.unsplash.com/photo-1490750967868-88aa4486c946",
      title: "Flower",
      description: "Beautiful pink flower"
    }
  ];

  return (
    <>
      <div className="gallery-container">
        <h1>Image Gallery</h1>

        <div className="gallery-grid">
          {images.map((image) => (
            <ImageCard key={image.id} image={image} />
          ))}
        </div>
      </div>
    </>
  );
}

export default Gallery;