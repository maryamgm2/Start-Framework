import { useState } from "react"
export default function Card({ img , alt }) {
    const [open, setOpen] = useState(false)
    return (
    <>
      <div
        className="card shadow-sm border-0 position-relative overflow-hidden"
        onClick={() => setOpen(true)}
      >
        <img src={img} className="card-img" alt={alt} />
        <div className="overlay d-flex justify-content-center align-items-center position-absolute top-0 start-0 w-100 h-100">
          <i className="fa-solid fa-plus text-white fs-1"></i>
        </div>
      </div>

      {open && (
        <div
          className="fullscreen position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center "
          onClick={() => setOpen(false)}
        >
          <img src={img} alt="" className="display-img shadow-lg" />
        </div>
      )}
    </>
  );
}
