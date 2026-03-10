import { useRef, useState } from "react";

export default function TextAreaResize() {
  const textareaRef = useRef(null);
  const [value, setValue] = useState("");

  const handleChange = (e) => {
    setValue(e.target.value);

    const el = textareaRef.current;
    if (el) {
      el.style.height = "auto";
      el.style.height = el.scrollHeight + "px";
    }
  };

  return (
    <textarea
      ref={textareaRef}
      value={value}
      onChange={handleChange}
      rows={4}
      placeholder="Írd le röviden mivel keresnél meg minket, és mi felvesszük veled a kapcsolatot!"
      required
      style={{ resize: "none", overflow: "hidden" }}
      className="
        w-full
        p-4
        rounded-xl
        bg-white
        shadow-md
        outline-none
        text-textclr-800
        leading-relaxed
        focus:ring-2
        focus:ring-mainblue
        transition
      "
    />
  );
}
