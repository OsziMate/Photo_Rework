export default function About() {
  return (
    <section id="rolunk" className="font-krona w-full py-20 px-6 bg-mainbg">
      <h2 className="text-3xl md:text-4xl font-bold mb-6 text-mainblue">
            Rólunk
      </h2>
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

        <div>

          <p className="text-lg text-textclr-800 leading-relaxed mb-4 text-justify">
            A KFST Media egy kreatív média csapat, amely fotózással,
            videókészítéssel és vizuális tartalomgyártással foglalkozik.
          </p>

          <p className="text-lg text-textclr-800 leading-relaxed text-justify">
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Odit suscipit distinctio saepe ipsum et voluptas corporis amet quod totam qui, minima fuga sit sapiente dignissimos quidem modi culpa iure esse.
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Nisi expedita recusandae eum consequatur atque aspernatur, eveniet, placeat ab aperiam obcaecati perspiciatis? Debitis neque recusandae aperiam iure eum, unde eius nam.
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Excepturi aut libero aliquam quas assumenda saepe voluptatibus, mollitia harum, omnis accusantium accusamus officiis velit fuga veniam vitae nulla a? Eum, fugiat!
          </p>
        </div>

        <div className="w-full mx-auto flex justify-center">
          <img
            src="/projects/polaroid.webp"
            alt="KFST Media"
            className="w-[70%] h-auto rounded-xl shadow-lg object-cover"
          />
        </div>

      </div>
    </section>
  );
}