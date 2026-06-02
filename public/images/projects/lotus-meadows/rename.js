const fs = require("fs");
const path = require("path");

const folderPath = "./Villa"; // update if needed

fs.readdir(folderPath, (err, files) => {
  if (err) {
    console.error("Error reading folder:", err);
    return;
  }

  for (const file of files) {
    console.log(`Processing file: ${file}`);

    // Match TYPE + number (more flexible)
    const match = file.match(/TYPE\s*(\d+)/i);

    if (match) {
      const typeNumber = match[1];
      const ext = path.extname(file); // .jpg
      const oldPath = path.join(folderPath, file);
      const newFileName = `Type-${typeNumber}${ext.toLowerCase()}`;
      const newPath = path.join(folderPath, newFileName);

      // Avoid overwrite
      if (fs.existsSync(newPath)) {
        console.warn(`❌ ${newFileName} already exists. Skipping.`);
        continue;
      }

      try {
        fs.renameSync(oldPath, newPath);
        console.log(`✅ Renamed ${file} ➜ ${newFileName}`);
      } catch (err) {
        console.error(`❌ Error renaming ${file}:`, err);
      }
    } else {
      console.warn(`⚠️ No match for: ${file}`);
    }
  }
});
