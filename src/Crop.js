import React, { useRef } from "react";
import { fabric } from "fabric";
import Cropper from "react-cropper";
import "cropperjs/dist/cropper.css";
import "./App.css";

export default function Crop({
  imageSrc,
  fabricCanvasRef,
  daa,
  me,
  size,
  firstImageRef,
  firstImageSizeRef,
}) {
  const cropperRef = useRef(null);

  const handleAddToCanvas = async () => {
    daa((prev) => !prev);
    me(false);

    if (!cropperRef.current || !fabricCanvasRef.current) {
      alert("Missing image or crop area");
      return;
    }

    try {
      const cropper = cropperRef.current.cropper;

      // Get cropped canvas from cropper.js
      const croppedCanvas = cropper.getCroppedCanvas();

      if (!croppedCanvas) return;

      const croppedUrl = croppedCanvas.toDataURL("image/png");

      fabric.Image.fromURL(croppedUrl, (img) => {
        firstImageRef.current = null;

        if (!firstImageRef.current) {
          const canvas = fabricCanvasRef.current;

          // Clear canvas
          canvas.clear();

          size({ width: img.width, height: img.height });

          canvas.setWidth(img.width);
          canvas.setHeight(img.height);

          img.set({
            left: 0,
            top: 0,
            originX: "left",
            originY: "top",
            selectable: true,
            evented: false,
          });

          canvas.add(img);

          firstImageRef.current = img;
          firstImageSizeRef.current = {
            width: img.width,
            height: img.height,
          };

          canvas.renderAll();
        }
      });
    } catch (err) {
      console.error("Error cropping image:", err);
    }
  };

  return (
    <div className="con">
      <div className="fun">
        <button style={{ top: "0", right: "0" }} onClick={() => me(false)}>
          close
        </button>

        <button onClick={handleAddToCanvas} style={{ top: "0", left: "0" }}>
          Crop image
        </button>
      </div>

      <div>
        {imageSrc && (
          <div className="co">
            <div className="disgin">
             <Cropper
  src={imageSrc}
  style={{ width: "100%", height: 400 }}
  guides={true}
  viewMode={1}
  responsive={true}
  autoCropArea={1}
  
  ref={cropperRef}
/>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}