import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "Nara punya hujan sendiri. Setiap ia sedih, awan kecil di atas kepalanya menetes, membasahi buku, roti, dan orang-orang yang tidak sabar menunggu bus. Ia membencinya, jadi ia memakai payung bahkan saat matahari terik. Suatu pagi, payungnya hilang. Nara berlari ke sekolah sambil menahan tangis, dan hujannya jatuh lebih deras dari biasanya. Di gerbang, seorang anak baru bernama Bimo berdiri tanpa bergerak. Ia tidak lari. Ia membuka telapak tangannya, menampung tetes itu, lalu tersenyum. Dingin, katanya. Seperti es teh tanpa gula. Nara tertawa untuk pertama kalinya minggu itu, dan hujannya berubah warna: bukan abu-abu, melainkan bening berkilau, memantulkan pelangi kecil di trotoar. Sejak hari itu, Nara tidak lagi meminta hujannya pergi. Ia belajar membawa dua gelas kosong: satu untuk hari buruknya, satu untuk siapa pun yang mau duduk sebentar dan mendengarkan.";

const characterCount = Array.from(entry).length;
if (entry.trim().length === 0 || characterCount < 1 || characterCount > 1000) {
  throw new Error("Entry must be non-empty and contain 1–1000 characters.");
}

// This fixed entry must retain its verified character count.
if (characterCount !== 869) {
  throw new Error(`Expected 869 characters, received ${characterCount}.`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
// Preserve the supplied text exactly: UTF-8, with no trailing newline.
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
