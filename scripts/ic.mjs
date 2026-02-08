import sharp from "sharp"

const sizes = [16, 32, 48, 128]


for (const size of sizes) {

    await sharp("assets/download.svg")
        .resize(size, size)
        .png()
        .toFile(`assets/icon-${size}.png`)
}
