export default function HomePage() {
  return (
    <main>
      <img src="/me_pixel_800x800.png" alt="" width={80} height={80} />
      <h1>Aaron Pinto</h1>
      <p>
        I'm building <a href="https://persto.dev">Persto</a>. It lets you make your own AI model
        from the files you already have, no code.
      </p>

      <h2>Work</h2>
      <dl>
        <dt>Now</dt>
        <dd>Building Persto</dd>
        <dt>Age 20</dt>
        <dd>AI engineer at Leidos</dd>
        <dt>Age 18</dt>
        <dd>AWS, straight out of high school</dd>
      </dl>

      <h2>Also</h2>
      <p>
        Won a hackathon with ROTTED, a semantic search engine I wrote in Rust and Python.
      </p>

      <h2>Contact</h2>
      <p>
        <a href="https://github.com/Aaron-PintoTamayo">GitHub</a>
      </p>
    </main>
  );
}
