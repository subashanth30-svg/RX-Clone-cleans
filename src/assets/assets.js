// 📁 src/assets/assets.js

// ✅ Dynamically import all image files inside the assets folder
const images = import.meta.glob('../assets/*.{png,jpg,jpeg,svg,webp,gif}', { eager: true });

// ✅ Dynamically import all video files
const videos = import.meta.glob('../assets/*.{mp4,mov,webm,avi,mkv}', { eager: true });

// ✅ Convert into clean { key: value } -> { fileName: URL }
export const Images = Object.fromEntries(
  Object.entries(images).map(([path, module]) => {
    const name = path.split('/').pop().split('.')[0]; // remove folders & extension
    return [name, module.default];
  })
);

export const Videos = Object.fromEntries(
  Object.entries(videos).map(([path, module]) => {
    const name = path.split('/').pop().split('.')[0];
    return [name, module.default];
  })
);
