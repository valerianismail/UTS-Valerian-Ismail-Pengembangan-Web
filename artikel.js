const articles = [
  {
    title: "Produksi GTR-R35,Resmi dihentikan",
    content: "Setelah 18 tahun menjadi ikon supercar Jepang, Nissan resmi menghentikan produksi GT-R R35, menandai berakhirnya era “Godzilla” yang legendaris sejak debutnya pada tahun 2007. Selama hampir dua dekade, GT-R R35 dikenal dengan performa luar biasa dari mesin V6 twin-turbo, sistem penggerak all-wheel drive, serta reputasinya sebagai “pembunuh supercar” karena kemampuannya menyaingi mobil-mobil jauh lebih mahal. Keputusan penghentian produksi ini dipicu oleh regulasi emisi dan keamanan yang semakin ketat, sehingga sulit bagi Nissan untuk mempertahankan karakter ekstrem mobil tersebut tanpa mengorbankan kepatuhan terhadap standar modern. Dengan total sekitar 48.000 unit diproduksi secara global, GT-R R35 kini menjadi incaran kolektor di seluruh dunia, sementara Nissan memberi isyarat bahwa nama GT-R akan kembali dalam bentuk baru — kemungkinan besar dengan teknologi hibrida atau listrik — sebagai langkah menuju masa depan performa tinggi yang lebih ramah lingkungan tanpa meninggalkan semangat balap khasnya.",
    image: "images/GT-R.jpeg"
  },
  {
    title: "Ferrari LaFerrari: Puncak Inovasi dan Keanggunan Supercar Italia",
    content: "Ferrari LaFerrari merupakan puncak inovasi dan keanggunan supercar Italia yang diluncurkan pada tahun 2013 sebagai mobil hibrida pertama dalam sejarah Ferrari. Mobil ini menggabungkan mesin V12 berkapasitas 6,3 liter dengan motor listrik bertenaga 161 hp melalui sistem HY-KERS (Hybrid Kinetic Energy Recovery System), menghasilkan total tenaga hingga 950 hp dan mampu melesat dari 0–100 km/jam hanya dalam 2,6 detik dengan kecepatan maksimum lebih dari 350 km/jam. Desainnya futuristik dan aerodinamis dengan bodi serat karbon ringan serta pintu gullwing yang menambah kesan eksklusif, sementara interiornya menghadirkan perpaduan kemewahan dan nuansa balap dengan material serat karbon dan Alcantara. Hanya diproduksi sebanyak 499 unit di seluruh dunia, LaFerrari menjadi koleksi langka bernilai tinggi yang kini mencapai jutaan dolar di pasar kolektor. Sebagai simbol kemajuan teknologi dan semangat balap khas Maranello, Ferrari LaFerrari menegaskan posisi Ferrari sebagai pelopor supercar masa depan yang memadukan performa ekstrem dengan efisiensi modern.",
    image: "images/frari.jpeg"
  },
  {
    title: "Mercedes-Benz SLS AMG: Perpaduan Antara Kekuatan, Keanggunan, dan Warisan Legendaris",
    content: "Mercedes-Benz SLS AMG adalah mahakarya supercar yang menjadi simbol kekuatan, keanggunan, dan warisan teknik Jerman modern. Diluncurkan pada tahun 2009 oleh divisi performa tinggi Mercedes-AMG, mobil ini merupakan penerus spiritual dari Mercedes 300SL “Gullwing” legendaris tahun 1950-an yang terkenal dengan pintu khasnya yang membuka ke atas. Ditenagai mesin V8 naturally aspirated 6.2 liter (M159) bertenaga 563 hp dan torsi 650 Nm, SLS AMG mampu berakselerasi dari 0–100 km/jam dalam 3,7 detik dengan kecepatan puncak 317 km/jam. Mesin ini dirakit secara manual dengan filosofi “one man, one engine”, menjadikannya salah satu mesin V8 AMG paling ikonik yang pernah dibuat. Desain eksteriornya yang memukau — dengan kap mesin panjang, hidung rendah, dan garis bodi aerodinamis — mencerminkan karakter mobil sport sejati yang elegan sekaligus agresif. Interiornya menghadirkan perpaduan antara kemewahan dan performa, menggunakan material premium seperti kulit, aluminium, dan serat karbon untuk memberikan pengalaman berkendara yang eksklusif. Produksi SLS AMG berlangsung hingga tahun 2014 dengan beberapa varian istimewa seperti SLS AMG Roadster, SLS AMG GT, dan SLS AMG Black Series yang menghasilkan tenaga hingga 622 hp, menjadikannya puncak performa AMG pada masanya sebelum akhirnya digantikan oleh Mercedes-AMG GT. Kini, SLS AMG tidak hanya dikenal sebagai mobil sport berperforma tinggi, tetapi juga sebagai karya seni otomotif yang menggabungkan nostalgia, inovasi, dan semangat balap dalam satu wujud yang abadi — menjadikannya salah satu ikon otomotif paling berkesan dalam sejarah Mercedes-Benz.",
    image: "images/sls.jpeg"
  }
];

const articleImg = document.getElementById("articleImg");
const articleTitle = document.getElementById("articleTitle");
const articleContent = document.getElementById("articleContent");
const container = document.querySelector(".article-container");

const backBtn = document.getElementById("backBtn");
const nextBtn = document.getElementById("nextBtn");
const outBtn = document.getElementById("outBtn");

let currentIndex = 0;

// Menampilkan artikel dengan animasi fade
function showArticle(index) {
  container.classList.remove("show");
  setTimeout(() => {
    const article = articles[index];
    articleImg.src = article.image;
    articleTitle.textContent = article.title;
    articleContent.textContent = article.content;
    container.classList.add("show");
  }, 300);
}

nextBtn.onclick = () => {
  currentIndex = (currentIndex + 1) % articles.length;
  showArticle(currentIndex);
};

backBtn.onclick = () => {
  currentIndex = (currentIndex - 1 + articles.length) % articles.length;
  showArticle(currentIndex);
};

outBtn.onclick = () => {
  alert("Terima kasih! Anda akan keluar dari galeri artikel.");
  window.location.href = "index.html";
};

showArticle(currentIndex);
