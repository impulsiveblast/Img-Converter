import React, { useRef, useState } from "react";

const ImageConverter = () => {
  const fileInputRef = useRef(null);

  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [convertedUrl, setConvertedUrl] = useState(null);
  const [format, setFormat] = useState("png");

  const handleFileSelect = (e) => {
    const img = e.target.files[0];
    if (!img) return;

    setFile(img);
    setPreview(URL.createObjectURL(img));
    setConvertedUrl(null);
  };

  const convertImage = () => {
    if (!preview) return;

    const image = new Image();
    image.src = preview;

    image.onload = () => {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");

      canvas.width = image.width;
      canvas.height = image.height;

      ctx.drawImage(image, 0, 0);

      let mimeType = "image/png";
      if (format === "jpeg") mimeType = "image/jpeg";
      if (format === "webp") mimeType = "image/webp";

      const converted = canvas.toDataURL(mimeType);

      setConvertedUrl(converted);
    };
  };

  const downloadImage = () => {
    if (!convertedUrl) return;

    const link = document.createElement("a");
    link.href = convertedUrl;
    link.download = `converted.${format}`;
    link.click();
  };

  return (
    <div style={styles.page}>
      {/* HEADER */}
      <div style={styles.header}>
        <h1 style={styles.logo}>Your Friendly Image Converter 🌿</h1>
        <div style={styles.headerLinks}>
          <a href="tel:9341579799" style={styles.link}>
            Contact
          </a>

          <a href="mailto:brahamjeetrockzz@gmail.com" style={styles.link}>
            Mail
          </a>
        </div>
      </div>
      <p style={styles.subText}>Fast, simple image conversion in one click</p>
      {/* CARD */}
      <div style={styles.center}>
        <div style={styles.card}>
          {/* UPLOAD BUTTON */}
          <button
            style={styles.uploadBtn}
            onClick={() => fileInputRef.current.click()}
          >
            Select Files
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            hidden
            onChange={handleFileSelect}
          />

          {/* FORMAT SELECT DROPDOWN */}
          {preview && (
            <div style={styles.dropdownBox}>
              <select
                style={styles.select}
                value={format}
                onChange={(e) => setFormat(e.target.value)}
              >
                <option value="png">PNG</option>
                <option value="jpeg">JPEG</option>
                <option value="webp">WEBP</option>
              </select>
            </div>
          )}

          {/* CONVERT BUTTON */}
          {preview && (
            <button style={styles.convertBtn} onClick={convertImage}>
              Convert Image
            </button>
          )}

          {/* PREVIEW */}
          {preview && (
            <img src={preview} alt="preview" style={styles.preview} />
          )}

          {/* DOWNLOAD BUTTON */}
          {convertedUrl && (
            <button style={styles.downloadBtn} onClick={downloadImage}>
              Download Image
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

const styles = {
  subText: {
    color: "#66bb6a",
    fontSize: "25px", // bigger than before, closer to title
    marginTop: "40px",
    fontWeight: "500",
    textAlign: "center", // ✅ centers the text
  },

  page: {
    minHeight: "100vh",
    backgroundColor: "#eafaf1",
    fontFamily: "Arial",
  },

  header: {
    padding: "20px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#ffffff",
    boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
  },

  logo: {
    color: "#1b5e20",
    margin: 0,
  },

  center: {
    display: "flex",
    justifyContent: "center",
    marginTop: "60px",
  },

  card: {
    background: "white",
    padding: "40px",
    borderRadius: "12px",
    textAlign: "center",
    boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
    width: "400px",
  },

  title: {
    marginBottom: "20px",
    color: "#2e7d32",
  },

  uploadBtn: {
    padding: "25px 40px",
    backgroundColor: "#2e7d32",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    width: "100%",
    fontSize: "30px", // 👈 controls text size
    fontWeight: "bold", // optional but makes it cleaner
  },

  dropdownBox: {
    marginTop: "20px",
  },

  select: {
    width: "100%",
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    cursor: "pointer",
  },

  convertBtn: {
    marginTop: "15px",
    padding: "12px 30px",
    backgroundColor: "#90ee90", // light green
    color: "black",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    width: "100%", // same size as upload button
    fontWeight: "bold",
    fontSize: "25px",
  },

  preview: {
    width: "100%",
    marginTop: "20px",
    borderRadius: "8px",
  },

  downloadBtn: {
    marginTop: "20px",
    padding: "12px 30px",
    backgroundColor: "skyblue",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    width: "100%",
    fontWeight: "bold",
    transition: "0.3s",
    fontSize: "30px",
  },

  headerLinks: {
    display: "flex",
    gap: "20px",
    alignItems: "center",
  },

  link: {
    textDecoration: "none",
    color: "#2e7d32",
    fontWeight: "500",
    fontSize: "16px",
    cursor: "pointer",
  },
};
export default ImageConverter;
