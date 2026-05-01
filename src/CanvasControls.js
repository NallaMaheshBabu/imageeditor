import React from "react";
import {fabric} from 'fabric';


export default function CanvasControls({ fabricRef,bun}) {
  const canvas = fabricRef.current;

  if (!canvas) return null;
  const remo=()=>{
     const canvas = fabricRef.current;
    const img = canvas.getObjects().find((obj) => obj.type === "image");
     if (!img) return;

    img.filters =[];
     img.applyFilters();
    img.dirty=true;
    canvas.renderAll();

  }

  const applyFilter = (filterFn) => {
      const canvas = fabricRef.current;
    const img = canvas.getObjects().find((obj) => obj.type === "image");

    if (!img) return;

    img.filters = filterFn ? [filterFn] : [];
    img.applyFilters();
    img.dirty=true;
    canvas.renderAll();
  

  };

  const filters = {
    grayscale: new fabric.Image.filters.Grayscale(),
    sepia:  new fabric.Image.filters.Sepia(),
    invert:  new fabric.Image.filters.Invert(),
    blur: new fabric.Image.filters.Blur({ blur: 0.5 }),
    brightness:  new fabric.Image.filters.Brightness({ brightness: 0.2 }),
    contrast: new fabric.Image.filters.Contrast({ contrast: 0.3 }),
    saturate: new fabric.Image.filters.Saturation({ saturation: 0.3 }),
    noise:  new fabric.Image.filters.Noise({ noise: 100 }),
  };

  

  return (<>    
  <div className="fun">
      <button className="disk" onClick={()=>{remo();bun("home")}}>close</button>
       <button className="mob" onClick={()=>{ remo();bun("home")}}>x</button>
      <h2 >filter</h2>
      <button  onClick={()=>{bun("home")}}>save</button>
</div>
<div className="ho">
    <div className="filter">
     
       
      <button onClick={() => applyFilter(filters.grayscale)}>Grayscale</button>
      <button onClick={() => applyFilter(filters.sepia)}>Sepia</button>
      <button onClick={() => applyFilter(filters.invert)}>Invert</button>
      <button onClick={() => applyFilter(filters.blur)}>Blur</button>
      <button onClick={() => applyFilter(filters.brightness)}>Brightness</button>
      <button onClick={() => applyFilter(filters.contrast)}>Contrast</button>
      <button onClick={() => applyFilter(filters.saturate)}>Saturate</button>
      <button onClick={() => applyFilter(filters.noise)}>Noise</button>
    </div>
    </div>
    </>
  );
}