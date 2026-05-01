import React, { useState } from "react";
import { fabric } from "fabric";
import { SketchPicker } from "react-color";

// Text Input Component
function TextInputComponent({ fabricRef }) {
  
const addTextToCanvas = () => {
  if (!fabricRef.current) return;

  const canvas = fabricRef.current;
  const center = canvas.getCenter();

  const newText = new fabric.Textbox("double click for add text", {
    fontSize: 40,
    fontFamily: "Arial",
    fill: "#000000",
    editable: true,
    originX: "center",
    originY: "center",
    left: center.left,
    top: center.top,
    width: 300, // important for Textbox
  });

  canvas.add(newText);
  canvas.setActiveObject(newText);
  canvas.requestRenderAll();
};


  return (
    <div >
      
      
          
        
        <button onClick={addTextToCanvas} style={{ padding: "8px 15px" }}>
          Add Text
        </button>
      
    </div>
  );
}

// Main component that accepts fabricRef as a prop
export default function TextTool({ fabricRef,bun}) {
  const [color, setColor] = useState("#000000");
  const [showPicker, setShowPicker] = useState(false);
  const [fontFamily, setFontFamily] = useState("Arial");
  const [fontWeight, setFontWeight] = useState("normal");
  const [fontStyle, setFontStyle] = useState("normal");
  const [textFontSize, setTextFontSize] = useState(40);

  const fontFamilies = [
    { name: "Arial", family: "Arial" },
    { name: "Times New Roman", family: "Times New Roman" },
    { name: "Courier New", family: "Courier New" },
    { name: "Georgia", family: "Georgia" },
    { name: "Verdana", family: "Verdana" },
    { name: "Impact", family: "Impact" },
    { name: "Comic Sans MS", family: "Comic Sans MS" },
    { name: "Trebuchet MS", family: "Trebuchet MS" },
    { name: "Palatino", family: "Palatino Linotype" },
    { name: "Garamond", family: "Garamond" },
    { name: "Brush Script MT", family: "Brush Script MT" },
    { name: "Lucida Handwriting", family: "Lucida Handwriting" },
    { name: "Papyrus", family: "Papyrus" },
    { name: "Copperplate", family: "Copperplate" },
    { name: "Futura", family: "Futura" }
  ];

  const handleColorChange = (newColor) => {
    setColor(newColor.hex);

    if (fabricRef.current) {
      const activeObject = fabricRef.current.getActiveObject();
      
      if (activeObject && activeObject.type === "textbox") {
        const selectionStart = activeObject.selectionStart;
        const selectionEnd = activeObject.selectionEnd;

        if (selectionStart !== selectionEnd && selectionStart >= 0) {
          activeObject.setSelectionStyles({ fill: newColor.hex }, selectionStart, selectionEnd);
        } else {
          activeObject.set({ fill: newColor.hex });
        }
        fabricRef.current.requestRenderAll();
      } else if (activeObject) {
        activeObject.set({ fill: newColor.hex });
        fabricRef.current.requestRenderAll();
      }
    }
  };

  const handleFontChange = (property, value) => {
    if (fabricRef.current) {
      const activeObject = fabricRef.current.getActiveObject();
      
      if (activeObject && activeObject.type === "textbox") {
        const selectionStart = activeObject.selectionStart;
        const selectionEnd = activeObject.selectionEnd;

        if (selectionStart !== selectionEnd && selectionStart >= 0) {
          // Apply to selected text only
          activeObject.setSelectionStyles({ [property]: value }, selectionStart, selectionEnd);
        } else {
          // Apply to entire text
          activeObject.set(property, value);
        }
        
        fabricRef.current.requestRenderAll();
        
        // Update state
        if (property === "fontFamily") setFontFamily(value);
        if (property === "fontWeight") setFontWeight(value);
        if (property === "fontStyle") setFontStyle(value);
      }
    }
  };

  const handleFontSizeChange = (newSize) => {
    setTextFontSize(newSize);
    
    if (fabricRef.current) {
      const activeObject = fabricRef.current.getActiveObject();
      
      if (activeObject && activeObject.type === "textbox") {
        const selectionStart = activeObject.selectionStart;
        const selectionEnd = activeObject.selectionEnd;

        if (selectionStart !== selectionEnd && selectionStart >= 0) {
          // Apply to selected text only
          activeObject.setSelectionStyles({ fontSize: newSize }, selectionStart, selectionEnd);
        } else {
          // Apply to entire text
          activeObject.set({ fontSize: newSize });
        }
        
        fabricRef.current.requestRenderAll();
      }
    }
  };

  // Function to get font style for display
  const getFontStyle = (fontFamilyName) => {
    return {
      fontFamily: fontFamilyName,
      fontSize: "14px",
      padding: "5px"
    };
  };

  return (
<>
      {showPicker && (
        <div className="canvass">
           <button onClick={() => setShowPicker(!showPicker)}>
          {showPicker ? "Close Color Picker" : "Pick Color"}
        </button>
          <SketchPicker color={color} onChange={handleColorChange} />
        </div>
      )}

    <div className="bar">
      {/* Text Input Component */}
      <TextInputComponent fabricRef={fabricRef} />
      <button onClick={()=>{bun("home")}}>close</button>
      
      <div >
        <button onClick={() => setShowPicker(!showPicker)}>
          {showPicker ? "Close Color Picker" : "Pick Color"}
        </button>

        <div>
          <label htmlFor="fontSizeControl">Size: </label>
          <input
            id="fontSizeControl"
            type="number"
            value={textFontSize}
            onChange={(e) => handleFontSizeChange(Number(e.target.value))}
            min="10"
            max="200"
            
          />
        </div>

        <div>
          <label htmlFor="fontFamily">Font: </label>
          <select 
            id="fontFamily"
            value={fontFamily} 
            onChange={(e) => handleFontChange("fontFamily", e.target.value)}
            style={{ 
              marginLeft: "5px", 
              minWidth: "150px",
              fontFamily: fontFamily
            }}
          >
            {fontFamilies.map(font => (
              <option 
                key={font.family} 
                value={font.family}
                style={getFontStyle(font.family)}
              >
                {font.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="fontWeight">Weight: </label>
          <select 
            id="fontWeight"
            value={fontWeight} 
            onChange={(e) => handleFontChange("fontWeight", e.target.value)}
        
          >
            <option value="normal" style={{ fontWeight: "normal" }}>Normal</option>
            <option value="bold" style={{ fontWeight: "bold" }}>Bold</option>
            <option value="100" style={{ fontWeight: "100" }}>Thin (100)</option>
            <option value="300" style={{ fontWeight: "300" }}>Light (300)</option>
            <option value="500" style={{ fontWeight: "500" }}>Medium (500)</option>
            <option value="700" style={{ fontWeight: "700" }}>Bold (700)</option>
            <option value="900" style={{ fontWeight: "900" }}>Black (900)</option>
          </select>
        </div>

        <div>
          <label htmlFor="fontStyle">Style: </label>
          <select 
            id="fontStyle"
            value={fontStyle} 
            onChange={(e) => handleFontChange("fontStyle", e.target.value)}
            style={{ 
              marginLeft: "5px",
              fontStyle: fontStyle
            }}
          >
            <option value="normal" style={{ fontStyle: "normal" }}>Normal</option>
            <option value="italic" style={{ fontStyle: "italic" }}>Italic</option>
            <option value="oblique" style={{ fontStyle: "oblique" }}>Oblique</option>
          </select>
        </div>
      </div>

    
      
    </div>
    </>
  );
}