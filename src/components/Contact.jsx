import TextAreaResize from "./TextAreaResize";

export default function Contact() {
  return (
    <section id="kapcsolat" className="font-krona w-full py-20 px-6 bg-mainbg">
      <h2 className="text-3xl md:text-4xl font-bold mb-6 text-mainblue">
        Kapcsolat
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-10 gap-12 w-full md:w-[90%] mx-auto items-center">

        {/* FORM */}
        <div className="md:col-span-7">
          <form className="flex flex-col gap-6">

            <input
              type="text"
              name="name"
              placeholder="Neved..."
              required
              className="w-full p-4 rounded-xl bg-white shadow-md outline-none focus:ring-2 focus:ring-mainblue"
            />

            <input
              type="text"
              name="phone"
              placeholder="Telefonszámod..."
              required
              className="w-full p-4 rounded-xl bg-white shadow-md outline-none focus:ring-2 focus:ring-mainblue"
            />

            <TextAreaResize />

            <button
              type="submit"
              id="kuldes"
              className=" mx-auto w-[40%] bg-mainblue text-white py-4 rounded-xl shadow-md hover:bg-blue-900 transition"
            >
              Küldés
            </button>

          </form>
        </div>

        {/* IMAGE */}
        <div className="md:col-span-3 flex justify-center">
          <img
            src="/projects/polaroid.webp"
            alt="Leírás a képről"
            className="w-[70%] md:w-full max-w-xs rounded-xl shadow-lg object-cover"
          />
        </div>

      </div>
    </section>
  );
}
