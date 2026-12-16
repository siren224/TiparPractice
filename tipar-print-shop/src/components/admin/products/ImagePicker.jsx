import { useRef, useState } from "react";
import { ImagePlus, Trash2 } from "lucide-react";

function toDataUrl(file, maxSide = 600) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      let quality = 0.8;
      let data;
      do {
        data = canvas.toDataURL("image/jpeg", quality);
        quality -= 0.15;
      } while (data.length > 90000 && quality > 0.2);
      data.length > 95000
        ? reject(new Error("Слишком сложное изображение, выберите другое"))
        : resolve(data);
    };
    img.onerror = () => reject(new Error("Не удалось прочитать изображение"));
    img.src = url;
  });
}

function ImagePicker({ value, onChange, error, inputClass }) {
  const fileRef = useRef(null);
  const [fileError, setFileError] = useState("");
  const [failedSrc, setFailedSrc] = useState("");
  const broken = value && failedSrc === value;

  async function handleFile(e) {
    const file = e.target.files[0];
    e.target.value = "";
    if (!file) return;
    if (!file.type.startsWith("image/"))
      return setFileError("Выбурите файл-изображение");
    try {
      onChange(await toDataUrl(file));
      setFileError("");
    } catch (err) {
      setFileError(err.message);
    }
  }

  return (
    <div>
      <span className="mb-1.5 block text-sm font-medium">Изображение</span>
      <div className="flex aspect-square w-full items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-line bg-surface-2 text-muted">
        {value && !broken ? (
          <img
            src={value}
            alt="Предпросмотр"
            onError={() => setFailedSrc(value)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex flex-col items-center gap-2 px-4 text-center text-sm">
            <ImagePlus className="h-8 w-8" />
            {broken
              ? "Не удалось загрузить изображение по ссылке"
              : "Здесь появится предпросмотр"}
          </div>
        )}
      </div>

      <div className="mt-3 flex gap-2">
        <button
          type="button"
          onClick={() => fileRef.current.click()}
          className="flex-1 rounded-lg border border-line px-4 py-2 text-sm hover:bg-surface-2 transition cursor-pointer"
        >
          Выбрать файл
        </button>
        {value && (
          <button
            type="button"
            onClick={() => onChange("")}
            aria-label="Убрать изображение"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-line text-red-500 hover:bg-red-500/10 transition cursor-pointer"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        )}
      </div>
      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        onChange={handleFile}
        className="hidden"
      />

      <input
        name="image"
        value={value.startsWith("data:") ? "" : value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="или вставьте ссылку https://..."
        className={`mt-3 ${inputClass}`}
      />
      {(error || fileError) && (
        <p className="mt-1 text-xs text-red-500">{error || fileError}</p>
      )}
    </div>
  );
}

export default ImagePicker;
