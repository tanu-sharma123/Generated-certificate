import React, { forwardRef, useState } from "react";
import { Rnd } from "react-rnd";

const CertificateTemplate = forwardRef(
  (
    {
      name = "Pat N. Toffis",
      title = "CERTIFICATE OF COMPLETION",
      body = "This certificate is proudly presented to",
      date = "November 2025",
      editable = false,
      logo = null,
      decor = null,
      theme = {},
      onTextChange, 
    },
    ref
  ) => {
    const [logoPos, setLogoPos] = useState({
      x: 20,
      y: 20,
      width: 80,
      height: 80,
    });

    const handleBlur = (e, field) => {
      if (!editable) return;
      if (onTextChange) onTextChange(field, e.target.innerText);
    };

    const bgGradient = theme.bgGradient || "white";
    const borderColor = theme.borderColor || "#d1d5db";
    const textColor = theme.textColor || "#374151";

    return (
      <div
        ref={ref}
        className="relative shadow-xl w-full max-w-2xl aspect-[4/3] mx-auto rounded-xl overflow-hidden"
        style={{ background: bgGradient, border: `4px solid ${borderColor}` }}
      >
        {/* Logo */}
        {logo && editable && (
          <Rnd
            size={{ width: logoPos.width, height: logoPos.height }}
            position={{ x: logoPos.x, y: logoPos.y }}
            onDragStop={(e, d) => setLogoPos({ ...logoPos, x: d.x, y: d.y })}
            onResizeStop={(e, direction, ref, delta, position) => {
              setLogoPos({
                x: position.x,
                y: position.y,
                width: parseInt(ref.style.width, 10),
                height: parseInt(ref.style.height, 10),
              });
            }}
            bounds="parent"
            enableResizing={{
              top: true,
              right: true,
              bottom: true,
              left: true,
              topRight: true,
              bottomRight: true,
              bottomLeft: true,
              topLeft: true,
            }}
            style={{ zIndex: 20, position: "absolute" }}
          >
            <img
              src={logo}
              alt="Logo"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "contain",
                display: "block",
              }}
            />
          </Rnd>
        )}

        {logo && !editable && (
          <img
            src={logo}
            alt="Logo"
            className="absolute top-4 left-4 w-20 h-20 object-contain"
          />
        )}

        {/* Certificate Content */}
        <div className="relative z-10 p-10 flex flex-col justify-center items-center text-center h-full">
          {/* HEADER */}
          <h2
            className="text-sm font-semibold tracking-widest uppercase mb-1"
            style={{ color: textColor }}
            contentEditable={editable}
            suppressContentEditableWarning={true}
            onBlur={(e) => handleBlur(e, "header")}
          >
            Ginger Plant Association
          </h2>

          {/* TITLE */}
          <h1
            className="text-3xl font-bold mb-2"
            style={{ color: textColor }}
            contentEditable={editable}
            suppressContentEditableWarning={true}
            onBlur={(e) => handleBlur(e, "title")}
          >
            {title}
          </h1>

          {/* BODY */}
          <p
            className="text-base mb-2"
            style={{ color: textColor }}
            contentEditable={editable}
            suppressContentEditableWarning={true}
            onBlur={(e) => handleBlur(e, "body")}
          >
            {body}
          </p>

          {/* NAME*/}
          <div
            className="my-4 text-2xl font-semibold text-center"
            style={{ color: textColor }}
            contentEditable={editable}
            suppressContentEditableWarning={true}
            onBlur={(e) => handleBlur(e, "name")}
          >
            {name}
          </div>

          { }
          <p
            className="max-w-lg text-sm"
            style={{ color: textColor }}
            contentEditable={editable}
            suppressContentEditableWarning={true}
            onBlur={(e) => handleBlur(e, "paragraph")}
          >
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry.
          </p>

          { }
          <div className="mt-10 w-full flex justify-around text-center">
            <div>
              <p
                className="font-semibold"
                style={{ color: textColor }}
                contentEditable={editable}
                suppressContentEditableWarning={true}
                onBlur={(e) => handleBlur(e, "directorName")}
              >
                P. Ann Olstad
              </p>
              <p className="text-sm" style={{ color: textColor }}>
                Director
              </p>
            </div>

            <div>
              <p
                className="font-semibold"
                style={{ color: textColor }}
                contentEditable={editable}
                suppressContentEditableWarning={true}
                onBlur={(e) => handleBlur(e, "trainerName")}
              >
                Leo A. Sun
              </p>
              <p className="text-sm" style={{ color: textColor }}>
                Trainer
              </p>
            </div>
          </div>

          {/* DATE */}
          <div
            className="absolute bottom-3 left-1/2 -translate-x-1/2 text-sm"
            style={{ color: textColor }}
            contentEditable={editable}
            suppressContentEditableWarning={true}
            onBlur={(e) => handleBlur(e, "date")}
          >
            {date}
          </div>
        </div>
      </div>
    );
  }
);

export default CertificateTemplate;
