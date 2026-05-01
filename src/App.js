import React, { useState, useRef, useEffect } from "react";
import { fabric } from "fabric";
import { FaDownload } from "react-icons/fa";
import { FaFilter } from "react-icons/fa";
import { MdImage } from "react-icons/md";

import CanvasControls from "./CanvasControls";
import TextTool from "./TextTool";
import Crop from "./Crop";
import './App.css';

export default function App() {
  const [activeTool, setActiveTool] = useState("me");
   const canvasRef = useRef(null);
  const fabricRef = useRef(null);
  const [zoom, setZoom] = useState(100);
  const firstImageRef = useRef(null); // store first image object
  const firstImageSizeRef = useRef({ width: 0, height: 0 }); //    // Overlay images
 const [orginal, setoriginal]=useState({width:0,height:0});
  const [cropdata, setcropdata] = useState(null);
  const [hoo, sethoo] = useState(false);
  const [data, setdata] = useState(false);
  const containerref =useRef(null);

  

  // ==== ZOOM HELPERS ====
  

  

    // Overlay images maintain 40% of background size
  

   useEffect(() => {
    const canvas = new fabric.Canvas(canvasRef.current, {
      backgroundColor: "#f3f3f3",
      selection: false,
    });
    fabricRef.current = canvas;

    return () => canvas.dispose();
  }, [hoo]);

  // Decide zoom % based on device width + height
  const getDeviceZoom = () => {
    const screenW = window.innerWidth;
    const height=window.innerHeight*0.4;
    const width =screenW*0.3;
    const canvas=fabricRef.current;
    setTimeout(()=>{
    // Base zoom by width
    const scale=Math.min(width/canvas.width,height/canvas.height)
    let zoomPercent=scale*100;
    
      
   
  

 
    const firstSize = firstImageSizeRef.current;
    if (!canvas || !firstSize.width) return;

    const zoomFactor = zoomPercent /100;

    canvas.setZoom(zoomFactor);
    
    

   
    
canvas.setWidth(firstSize.width * zoomFactor);
    canvas.setHeight(firstSize.height * zoomFactor);
    canvas.renderAll();
    setZoom(zoomPercent);
    },3000)
      
    // Height adjustment: base = 800px

    }
    



  // === SINGLE UPLOAD HANDLER ===
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const canvas = fabricRef.current;
    const url = URL.createObjectURL(file);

    fabric.Image.fromURL(url, (img) => {
      if (!firstImageRef.current) {
        // First image → canvas background
        canvas.clear();
 setoriginal({width: img.width,height:img.height})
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
        firstImageRef.current = img; // store first image object
        firstImageSizeRef.current = { width: img.width, height: img.height };
        const screenW = window.innerWidth;
    const height=window.innerHeight*0.4;
    const width =screenW*0.3;
  
    
    // Base zoom by width
    const scale=Math.min(width/canvas.width,height/canvas.height)
    let zoomPercent=scale*100;
     const firstSize = firstImageSizeRef.current;
    if (!canvas || !firstSize.width) return;

    const zoomFactor = zoomPercent /100;
    canvas.setZoom(zoomFactor);

    // Use original first image size to calculate canvas width/height
    canvas.setWidth(firstSize.width * zoomFactor);
    canvas.setHeight(firstSize.height * zoomFactor);

    canvas.renderAll();
    setZoom(zoomPercent);
    
      } else {
        // Second image → 40% size of first image
        const { width: firstW, height: firstH } = firstImageSizeRef.current;

        const scaleX = (firstW * 0.4) / img.width;
        const scaleY = (firstH * 0.4) / img.height;
   img.set({
          left: firstW / 2,
          top: firstH / 2,
          scaleX,
          scaleY,
          originX: "center",
          originY: "center",
          selectable: true,
          evented: true,
        });

        canvas.add(img);
        canvas.bringToFront(img);
      }

      canvas.renderAll();

      // apply initial device zoom
       
      
    });
  };
  const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const canvas = fabricRef.current;
    const url = URL.createObjectURL(file);

    fabric.Image.fromURL(url, (img) => {
      if (!firstImageRef.current) {
        // First image → canvas background
        canvas.clear();
 setoriginal({width: img.width,height:img.height})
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
        firstImageRef.current = img; // store first image object
        firstImageSizeRef.current = { width: img.width, height: img.height };
        setActiveTool('home');
      } else {
        // Second image → 40% size of first image
        const { width: firstW, height: firstH } = firstImageSizeRef.current;

        const scaleX = (firstW * 0.4) / img.width;
        const scaleY = (firstH * 0.4) / img.height;
   img.set({
          left: firstW / 2,
          top: firstH / 2,
          scaleX,
          scaleY,
          originX: "center",
          originY: "center",
          selectable: true,
          evented: true,
        });

        canvas.add(img);
        canvas.bringToFront(img);
      }

      canvas.renderAll();

      // apply initial device zoom
  
    
      setActiveTool('home');
    });
  };

    const applyZoom = (zoomPercent) => {
    const canvas = fabricRef.current;
    const firstSize = firstImageSizeRef.current;
    if (!canvas || !firstSize.width) return;

    const zoomFactor = zoomPercent /100;
    canvas.setZoom(zoomFactor);

    // Use original first image size to calculate canvas width/height
    canvas.setWidth(firstSize.width * zoomFactor);
    canvas.setHeight(firstSize.height * zoomFactor);

    canvas.renderAll();
    setZoom(zoomPercent);
  };

  // Manual zoom buttons
  const handleZoomIn = () => {
    let newZoom = zoom + 4;
    applyZoom(newZoom);
  };

  const handleZoomOut = () => {
    let newZoom = zoom - 4;
    applyZoom(newZoom);
  };

 useEffect(() => {
    const handleResize = () => {
      if (!firstImageSizeRef.current.width) return;
       getDeviceZoom();
      
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);




  // Download cropped version
  const handleDownload = () => {
    const canvas = fabricRef.current;
  if (!canvas) return;

  // Get original canvas size
  const {width,height}=orginal;

  // Save current zoom & transform
  const prevZoom = canvas.getZoom();
  const prevTransform = canvas.viewportTransform;

  // Reset zoom to 100% for export
  canvas.setViewportTransform([1, 0, 0, 1, 0, 0]);
  canvas.setZoom(1);

  // Export full canvas image
  const dataURL = canvas.toDataURL({
    format: "png",
    quality: 1,
    width: width,
    height: height,
    multiplier: 1, // can increase (e.g. 2) for higher resolution
  });

  // Restore previous zoom & transform
  canvas.setViewportTransform(prevTransform);
  canvas.setZoom(prevZoom);

  // Download
  const link = document.createElement("a");
  link.href = dataURL;
  link.download = "canvas-image.png";
link.click();
  };

  const handleSave = () => {
    const canvas = fabricRef.current;
    if (!canvas) return;
    setcropdata(canvas.toDataURL({ format: "png", quality: 1 }));
    setdata(true);
  };

  // Zoom buttons
  

  return (
    <>
      <div className="con">
        {data && (
          <Crop
            imageSrc={cropdata}
            fabricCanvasRef={fabricRef}
            daa={sethoo}
            me={setdata}
            size={setoriginal}
            firstImageRef={firstImageRef}
            firstImageSizeRef={firstImageSizeRef}
          />
        )}
<div className="co"> 
        <div className="canvass" ref={containerref} >
          <canvas
            id="fabric-canvas"
            ref={canvasRef}
            style={{
              display: data || activeTool==='me' ? "none" : "inline-block",
              border: "1px solid #ccc",
              width:"800px",
              height:"400px"
              
            }}
          />
        </div>
        </div>
        {activeTool==='me'&&(
          <div>
            <h1>this is home page</h1>
             <input
                    type="file"
                    accept="image/*"
                    onChange={handleImage}
                    id="upload-image"
                    style={{ display: "none" }}
                  />
                  <label
                    htmlFor="upload-image"
                    style={{
                      backgroundColor: "blue",
                      color: "white",
                      padding: "17px 12px",
                      borderRadius: 4,
                      cursor: "pointer",
                      marginRight: 10,
                    }}
                  >
                    Upload Image
                  </label>
                  <button onClick={()=>setActiveTool('home')}>open Editor</button>
                                
            </div>
        )}

        {!data && (
          <div>
            {activeTool === "home" && (
              <div>
                <div className="top" style={{ marginBottom: 20 }}>
                  
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    id="upload-image"
                    style={{ display: "none" }}
                  />
                  <label
                    htmlFor="upload-image"
                    style={{
                      backgroundColor: "blue",
                      color: "white",
                      padding: "17px 12px",
                      borderRadius: 4,
                      cursor: "pointer",
                      marginRight: 10,
                    }}
                  >
                    Upload Image
                  </label>

                  <h2 style={{ display: "inline-block", marginLeft: 20 }}>
                    Image Editor
                  </h2>

                  <button
                    onClick={handleDownload}
                    style={{
                      marginLeft: 20,
                      padding: "19px 12px",
                      cursor: "pointer",
                      backgroundColor: "blue",
                    }}
                  >
                    Download
                  </button>
                </div>

                
                 <div className="mobile" style={{ marginBottom: 20 }}>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleImageUpload(e, "background")}
                    id="upload-bg"
                    style={{ display: "none" }}
                  />
                  <label
                    htmlFor="upload-bg"
                    style={{
                      backgroundColor: "blue",
                      color: "white",
                      padding: "10px 6px",
                      borderRadius: 4,
                      cursor: "pointer",
                      
                    }}
                  >
                   <MdImage size={32} />  
                  </label>

                

                  <h2 style={{ display: "inline-block", marginLeft: 20 }}>
                    Image Editor
                  </h2>

                  <button
                    onClick={handleDownload}
                    style={{
                    
                      padding: "10px 6px",
                      cursor: "pointer",
                      backgroundColor:"blue",
                    }}
                  >
                      <FaDownload title="downlad" size={20}style={{color:"red"}}/>
                  </button>
                </div>

                <div className="bar">
                  <button onClick={()=> setActiveTool('me')}>home</button>
                  <button onClick={() => setActiveTool("filter")}>
                    <FaFilter size={20} style={{ marginRight: 8 }} />
                    Filter
                  </button>
                  <button onClick={() => setActiveTool("text")}>Text</button>
                  <button onClick={handleSave}>Crop</button>

                  <button onClick={handleZoomIn}>+</button>
                  <button onClick={handleZoomOut}>-</button>
                  <span style={{ marginLeft: 8 }}>Zoom: {zoom}%</span>
                </div>
              </div>
            )}

            {activeTool === "filter" && (
              <CanvasControls fabricRef={fabricRef} bun={setActiveTool} />
              
            )}
            {activeTool === "text" && (
              <TextTool fabricRef={fabricRef} bun={setActiveTool} />
            )}
          </div>
        )}
      </div>
    </>
  );
}



