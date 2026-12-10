import React, { useContext } from "react";
import { useLoaderData } from "react-router";
import { GamesDataContext } from "../Context/GamesContext";

const GamesDeatils = () => {
  const {data} = useLoaderData();
  // console.log(data);

  const {addToFav, favourite} = useContext(GamesDataContext);
  return (
    <div className="min-h-screen bg-black text-slate-100">

      <main className="max-w-6xl mx-auto px-5 py-12">

        {/* Hero */}
        <div className="relative rounded-2xl overflow-hidden  mb-12 shadow-2xl">

          <img
            src={`${data.background_image}`}
            alt="Game"
            className="w-full h-full object-cover"
          />

          <div className="absolute inset-0 from-black via-black/30 to-transparent" />

          <div className="absolute bottom-0 left-0 p-8 md:p-12 w-full flex flex-col md:flex-row md:items-end justify-between gap-6">

            <div>

              <div className="flex items-center gap-3 mb-3">

                <span className="px-2 py-1 bg-blue-600 text-white text-xs font-bold uppercase rounded">
                  Editor's Choice
                </span>

                <div className="flex items-center gap-1 text-yellow-400">
                  ⭐
                  <span className="text-sm font-semibold text-white">
                    {data?.rating || "4.9"}
                  </span>
                </div>

              </div>

              <h1 className="text-4xl md:text-6xl font-black tracking-tight">
                {data?.name || "Cyberpunk 2077"}
              </h1>

              <p className="text-slate-300 mt-2 font-medium">
                CD Projekt Red • Dec 10, 2020
              </p>

            </div>


            <div className="flex gap-4">

              <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-xl transition-all">
                🛒 Buy Now
              </button>

              <button onClick={()=> addToFav(data)} className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white font-bold py-3 px-6 rounded-xl border border-white/10">
                ♡ Add to Favorites
              </button>

            </div>

          </div>
        </div>


        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

          {/* Left */}
          <div className="lg:col-span-2 space-y-12">

            {/* About */}
            <section>

              <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                <span className="text-blue-500">📄</span>
                About the Game
              </h2>

              <div className="text-slate-400 leading-relaxed space-y-4">

                <p>
                  ${data.description_raw}
                </p>

              </div>

            </section>


            {/* Features */}
            <section className="grid grid-cols-2 sm:grid-cols-3 gap-4">

              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
                <div className="text-blue-500 text-xl mb-2">🖥️</div>

                <p className="text-xs text-slate-500 font-medium">
                  Platforms
                </p>

                <p className="text-sm font-bold">
                  PC, PS5, Xbox Series X
                </p>
              </div>


              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
                <div className="text-blue-500 text-xl mb-2">🎯</div>

                <p className="text-xs text-slate-500 font-medium">
                  Genre
                </p>

                <p className="text-sm font-bold">
                  Action RPG, Open World
                </p>
              </div>


              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
                <div className="text-blue-500 text-xl mb-2">👥</div>

                <p className="text-xs text-slate-500 font-medium">
                  Players
                </p>

                <p className="text-sm font-bold">
                  Single-player
                </p>
              </div>

            </section>


            {/* Gallery */}
            <section>

              <h2 className="text-xl font-bold mb-6">
                Media Gallery
              </h2>

              <div className="grid grid-cols-2 gap-4">

                <div className="rounded-xl overflow-hidden aspect-video">
                  <img
                    src={
                      data?.background_image ||
                      "https://images.unsplash.com/photo-1511512578047-dfb367046420"
                    }
                    alt="Game screenshot"
                    className="w-full h-full object-cover hover:scale-105 transition-transform"
                  />
                </div>

                <div className="rounded-xl overflow-hidden aspect-video">
                  <img
                    src={
                      data?.background_image_additional ||
                      data?.background_image ||
                      "https://images.unsplash.com/photo-1542751371-adc38448a05e"
                    }
                    alt="Game screenshot"
                    className="w-full h-full object-cover hover:scale-105 transition-transform"
                  />
                </div>

              </div>

            </section>

          </div>


          {/* Right Sidebar */}
          <div className="space-y-8">

            {/* Reviews */}
            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800">

              <h3 className="text-lg font-bold mb-6">
                Player Reviews
              </h3>

              <div className="flex items-center gap-4 mb-8">

                <div className="text-5xl font-black text-blue-500">
                  {data?.rating || "4.9"}
                </div>

                <div>

                  <div className="text-blue-500 text-lg">
                    ★★★★★
                  </div>

                  <p className="text-sm text-slate-500 font-medium">
                    154,230 reviews
                  </p>

                </div>

              </div>


              {/* Rating Bars */}
              <div className="space-y-3">

                {[
                  ["5", "90%"],
                  ["4", "6%"],
                  ["3", "2%"],
                ].map(([rating, percentage]) => (

                  <div
                    key={rating}
                    className="grid grid-cols-[20px_1fr_40px] items-center gap-4"
                  >

                    <span className="text-xs font-bold">
                      {rating}
                    </span>

                    <div className="h-2 bg-slate-800 rounded-full overflow-hidden">

                      <div
                        className="h-full bg-blue-600 rounded-full"
                        style={{ width: percentage }}
                      />

                    </div>

                    <span className="text-xs text-slate-500 text-right">
                      {percentage}
                    </span>

                  </div>

                ))}

              </div>

            </div>


            {/* Tags */}
            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800">

              <h3 className="text-lg font-bold mb-4">
                Tags
              </h3>

              <div className="flex flex-wrap gap-2">

                {[
                  "RPG",
                  "Sci-fi",
                  "Open World",
                  "Cyberpunk",
                  "Action",
                ].map((tag) => (

                  <span
                    key={tag}
                    className="px-3 py-1.5 bg-slate-800 text-xs font-semibold rounded-lg hover:bg-blue-600/20 hover:text-blue-500 transition-colors cursor-pointer"
                  >
                    {tag}
                  </span>

                ))}

              </div>

            </div>


            {/* Requirements */}
            <div className="p-6 rounded-2xl bg-blue-600/10 border border-blue-500/20">

              <div className="flex items-center gap-3 mb-2 text-blue-500">

                <span>ⓘ</span>

                <h3 className="font-bold">
                  System Requirements
                </h3>

              </div>

              <p className="text-sm text-slate-400">
                Requires a 64-bit processor and operating system.
                Recommended RTX 30-series for Ray Tracing.
              </p>

            </div>

          </div>

        </div>

      </main>

    </div>
  );
};

export default GamesDeatils;

