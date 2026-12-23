export default function HomePage() {
  return (
    <main>
      <img src="/me_pixel_800x800.png" alt="" width={80} height={80} />
      <h1>Aaron Pinto</h1>
      <p>
        I'm building <a href="https://persto.dev">Persto</a>. I became an AI engineer at Leidos at
        20. Before that I was at AWS, where I started at 18.
      </p>

      <h2>What I'm building</h2>
      <p>
        General AI models know a little about everything and nothing about your work. Training one
        for a specific job usually means hiring specialists, and most people can't do that.
      </p>
      <p>
        With Persto, you bring the files you already have and describe the job in your own words.
        It cleans the data, trains a model and tests it on your own examples. You get back a
        chatbot you can share or an API you can call from your code.
      </p>

      <h2>How I got here</h2>
      <p>
        I'm Bolivian and grew up in Arlington, Virginia. I didn't go to college in person. I
        couldn't afford it and I needed to earn. So I started at AWS straight out of high school
        and worked full-time while studying computer science online at WGU.
      </p>
      <p>
        I had real engineering experience before I ever started college. I built internal tools,
        trained a model that sorts through test defects, and learned that if something can be
        automated, it should be.
      </p>

      <h2>Things I've made</h2>
      <p>
        ROTTED won first place at a hackathon. It searches huge sets of documents by meaning
        instead of keywords. It shrinks each piece of text down to 384 bits and compares them in
        Rust, so it uses little memory and runs fast.
      </p>
      <p>
        At an Amazon hackathon I worked on an emergency system that recognizes faces with no
        internet. It sends data over long-range radio, up to 5 km. It took third place.
      </p>
      <p>
        The last version of this site had a 3D character and a chatbot I trained to talk like me.
        I replaced it with this page.
      </p>

      <h2>Off the clock</h2>
      <p>
        I like taking things apart to see how they work: modding hardware, reverse engineering,
        reading assembly. I also play basketball, go to the gym and play competitive games.
      </p>
      <p>
        My code is on <a href="https://github.com/Aaron-PintoTamayo">GitHub</a>.
      </p>
    </main>
  );
}
