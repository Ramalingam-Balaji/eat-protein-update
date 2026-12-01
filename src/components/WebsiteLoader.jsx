import { useEffect, useState } from "react";

const WebsiteLoader = () => {
  const [visible, setVisible] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    // Show the loader for 2.5 seconds
    const timer = setTimeout(() => {
      setFadeOut(true);

      // Remove loader after fade animation
      const removeTimer = setTimeout(() => {
        setVisible(false);
      }, 500);

      return () => clearTimeout(removeTimer);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-[9999] flex items-center justify-center
        bg-white transition-opacity duration-500 ease-in-out
        ${fadeOut ? "opacity-0" : "opacity-100"}`}
    >
      <div className="flex flex-col items-center justify-center">

        {/* MP4 Loader */}
        <video
          src="/eatprotein-loader.mp4"
          autoPlay
          muted
          loop
          playsInline
          className="w-44 h-44 sm:w-56 sm:h-56 object-contain"
        />

        {/* If you want to use GIF instead, replace video with:
        <img
          src="/eatprotein-loader.gif"
          alt="EatProtein Loading"
          className="w-44 h-44 sm:w-56 sm:h-56 object-contain"
        />
        */}

        {/* Loading Text */}
        <p className="mt-3 text-sm font-semibold tracking-widest text-[#258440]">
          LOADING...
        </p>

      </div>
    </div>
  );
};

export default WebsiteLoader;
