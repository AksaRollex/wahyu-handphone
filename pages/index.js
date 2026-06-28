import Head from 'next/head'
import styles from '../styles/Home.module.css'

const WHATSAPP_NUMBER = '6285749010318' 
const WHATSAPP_BASE = `https://wa.me/${WHATSAPP_NUMBER}`

// const products = [
//   // iPhone
//   {
//     id: 1,
//     brand: 'iPhone',
//     name: 'iPhone 15 Pro Max',
//     storage: '256GB',
//     color: 'Natural Titanium',
//     price: 'Rp 21.999.000',
//     badge: 'Terlaris',
//     badgeType: 'hot',
//     emoji: '📱',
//     specs: ['A17 Pro Chip', 'Camera 48MP', 'Layar 6.7"'],
//   },
//   {
//     id: 2,
//     brand: 'iPhone',
//     name: 'iPhone 14',
//     storage: '128GB',
//     color: 'Midnight',
//     price: 'Rp 11.499.000',
//     badge: 'Stok Ada',
//     badgeType: 'stock',
//     emoji: '📱',
//     specs: ['A15 Bionic', 'Camera 12MP', 'Layar 6.1"'],
//   },
//   {
//     id: 3,
//     brand: 'iPhone',
//     name: 'iPhone 13',
//     storage: '128GB',
//     color: 'Starlight',
//     price: 'Rp 8.999.000',
//     badge: 'Promo',
//     badgeType: 'promo',
//     emoji: '📱',
//     specs: ['A15 Bionic', 'Camera 12MP', 'Layar 6.1"'],
//   },
//   // Android Samsung
//   {
//     id: 4,
//     brand: 'Samsung',
//     name: 'Samsung Galaxy S24 Ultra',
//     storage: '256GB',
//     color: 'Titanium Black',
//     price: 'Rp 19.999.000',
//     badge: 'Baru',
//     badgeType: 'new',
//     emoji: '📲',
//     specs: ['Snapdragon 8 Gen 3', 'Camera 200MP', 'S Pen'],
//   },
//   {
//     id: 5,
//     brand: 'Samsung',
//     name: 'Samsung Galaxy A55',
//     storage: '128GB',
//     color: 'Awesome Navy',
//     price: 'Rp 4.999.000',
//     badge: 'Terlaris',
//     badgeType: 'hot',
//     emoji: '📲',
//     specs: ['Exynos 1480', 'Camera 50MP', 'Baterai 5000mAh'],
//   },
//   // Android lainnya
//   {
//     id: 6,
//     brand: 'Xiaomi',
//     name: 'Xiaomi 14',
//     storage: '256GB',
//     color: 'Black',
//     price: 'Rp 10.499.000',
//     badge: 'Stok Ada',
//     badgeType: 'stock',
//     emoji: '📲',
//     specs: ['Snapdragon 8 Gen 3', 'Leica Camera', 'Fast Charge 90W'],
//   },
//   {
//     id: 7,
//     brand: 'OPPO',
//     name: 'OPPO Reno 12',
//     storage: '256GB',
//     color: 'Matte Brown',
//     price: 'Rp 5.499.000',
//     badge: 'Baru',
//     badgeType: 'new',
//     emoji: '📲',
//     specs: ['MediaTek Dimensity 7300', 'Camera 50MP AI', 'Baterai 5000mAh'],
//   },
//   {
//     id: 8,
//     brand: 'Vivo',
//     name: 'Vivo V30',
//     storage: '256GB',
//     color: 'Peacock Green',
//     price: 'Rp 4.799.000',
//     badge: 'Promo',
//     badgeType: 'promo',
//     emoji: '📲',
//     specs: ['Snapdragon 7 Gen 3', 'Zeiss Camera', 'Baterai 5000mAh'],
//   },
// ]

const badgeColors = {
  hot: { bg: '#FF4B4B', text: '#fff' },
  new: { bg: '#48BB78', text: '#fff' },
  promo: { bg: '#F5A623', text: '#0F1923' },
  stock: { bg: '#4299E1', text: '#fff' },
}

export default function Home() {
  // const iphones = products.filter(p => p.brand === 'iPhone')
  // const androids = products.filter(p => p.brand !== 'iPhone')

  const waHref = (msg) => `${WHATSAPP_BASE}?text=${encodeURIComponent(msg)}`

  return (
    <>
      <Head>
        <title>Wahyu Handphone – Jual Beli HP Terpercaya</title>
        <meta name="description" content="Wahyu Handphone – Jual beli iPhone & Android terpercaya. Kami juga beli HP bekas Anda dengan harga terbaik. Hubungi kami via WhatsApp!" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      {/* NAVBAR */}
      <nav className={styles.navbar}>
        <div className={styles.navInner}>
          <div className={styles.navLogo}>
            <span className={styles.logoIcon}>📱</span>
            <span className={styles.logoText}>Wahyu <span className={styles.logoGold}>Handphone</span></span>
          </div>
          <div className={styles.navLinks}>
            {/* <a href="#produk">Produk</a> */}
            <a href="#beli-hp">Jual HP</a>
            <a href="#kontak">Kontak</a>
            <a
              href={waHref('Halo Wahyu Handphone, saya ingin bertanya tentang produk.')}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.navCta}
            >
              💬 WhatsApp
            </a>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.heroGlow} />
        <div className={styles.heroContent}>
          <div className={styles.heroBadge}>✨ Terpercaya sejak 2018</div>
          <h1 className={styles.heroTitle}>
            Temukan HP Impianmu<br />
            <span className={styles.heroGold}>di Wahyu Handphone</span>
          </h1>
          <p className={styles.heroSub}>
            iPhone & Android original bergaransi. Harga transparan, pelayanan ramah.<br />
            Kami juga <strong>beli HP bekas</strong> kamu dengan harga terbaik!
          </p>
          <div className={styles.heroBtns}>
            {/* <a href="#produk" className={styles.btnPrimary}>Lihat Produk</a> */}
            <a
              href={waHref('Halo, saya ingin tanya harga handphone.')}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.btnSecondary}
            >
              💬 Tanya via WA
            </a>
          </div>
          <div className={styles.heroStats}>
            <div className={styles.statItem}>
              <span className={styles.statNum}>500+</span>
              <span className={styles.statLabel}>HP Terjual</span>
            </div>
            <div className={styles.statDivider} />
            <div className={styles.statItem}>
              <span className={styles.statNum}>8 Thn</span>
              <span className={styles.statLabel}>Pengalaman</span>
            </div>
            <div className={styles.statDivider} />
            <div className={styles.statItem}>
              <span className={styles.statNum}>100%</span>
              <span className={styles.statLabel}>Original</span>
            </div>
          </div>
        </div>
        <div className={styles.heroVisual}>
          <div className={styles.phoneShowcase}>
            <div className={styles.phoneFloat}>📱</div>
            <div className={styles.phoneFloat2}>📲</div>
            <div className={styles.phoneRing} />
            <div className={styles.phoneRing2} />
          </div>
        </div>
      </section>

      {/* PRODUK IPHONE */}
      {/* <section id="produk" className={styles.section}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionEyebrow}>🍎 Apple</span>
            <h2 className={styles.sectionTitle}>iPhone Original</h2>
            <p className={styles.sectionSub}>Garansi resmi, kondisi mulus, harga kompetitif</p>
          </div>
          <div className={styles.productGrid}>
            {iphones.map(p => (
              <ProductCard key={p.id} product={p} waHref={waHref} />
            ))}
          </div>
        </div>
      </section> */}

      {/* PRODUK ANDROID */}
      {/* <section className={styles.section} style={{ paddingTop: 0 }}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionEyebrow}>🤖 Android</span>
            <h2 className={styles.sectionTitle}>Smartphone Android</h2>
            <p className={styles.sectionSub}>Samsung, Xiaomi, OPPO, Vivo & lebih banyak pilihan</p>
          </div>
          <div className={styles.productGrid}>
            {androids.map(p => (
              <ProductCard key={p.id} product={p} waHref={waHref} />
            ))}
          </div>
        </div>
      </section> */}

      {/* BELI HP BANNER */}
      <section id="beli-hp" className={styles.buySection}>
        <div className={styles.container}>
          <div className={styles.buyCard}>
            <div className={styles.buyLeft}>
              <span className={styles.buyIcon}>💰</span>
              <div>
                <h2 className={styles.buyTitle}>Mau Jual HP Lama Kamu?</h2>
                <p className={styles.buySub}>
                  Kami <strong>beli handphone bekas</strong> kamu — iPhone maupun Android —<br />
                  dengan penawaran harga terbaik dan proses cepat!
                </p>
                <ul className={styles.buyList}>
                  <li>✅ Harga di atas pasaran</li>
                  <li>✅ Proses cek &amp; bayar di tempat</li>
                  <li>✅ Semua merek diterima</li>
                  <li>✅ Tidak perlu booking — langsung datang atau hubungi dulu</li>
                </ul>
                <a
                  href={waHref('Halo Wahyu Handphone, saya mau jual HP saya. Bisa bantu cek harganya?')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.buyBtn}
                >
                  📲 Chat WA untuk Penawaran
                </a>
              </div>
            </div>
            <div className={styles.buyRight}>
              <div className={styles.buyEmoji}>📦</div>
            </div>
          </div>
        </div>
      </section>

      {/* KENAPA KAMI */}
      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Kenapa Pilih Kami?</h2>
          </div>
          <div className={styles.featureGrid}>
            {[
              { icon: '🛡️', title: 'Garansi Resmi', desc: 'Semua produk kami bergaransi resmi. Beli dengan tenang!' },
              { icon: '💯', title: 'Barang Original', desc: 'Kami hanya jual HP original, bukan KW atau tiruan.' },
              { icon: '⚡', title: 'Respon Cepat', desc: 'Chat kami via WhatsApp, dibalas dalam hitungan menit.' },
              { icon: '🤝', title: 'Harga Jujur', desc: 'Harga transparan, tidak ada biaya tersembunyi.' },
            ].map((f, i) => (
              <div key={i} className={styles.featureCard}>
                <div className={styles.featureIcon}>{f.icon}</div>
                <h3 className={styles.featureTitle}>{f.title}</h3>
                <p className={styles.featureDesc}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* KONTAK & LOKASI */}
      <section id="kontak" className={styles.section}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Hubungi & Kunjungi Kami</h2>
            <p className={styles.sectionSub}>Siap melayani kamu setiap hari!</p>
          </div>
          <div className={styles.kontakGrid}>
            {/* Info kontak */}
            <div className={styles.kontakInfo}>
              <div className={styles.kontakItem}>
                <div className={styles.kontakIcon}>📍</div>
                <div>
                  <div className={styles.kontakLabel}>Lokasi Toko</div>
                  <div className={styles.kontakValue}>Jl. Petemon IV No.17, Petemon,<br /> Kec. Sawahan, Surabaya, Jawa Timur 60253</div>
                  <a
                    href="https://share.google/Bd5yeMmf4yYgBXkR2"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.kontakLink}
                  >
                    🗺️ Buka di Google Maps
                  </a>
                </div>
              </div>
              <div className={styles.kontakItem}>
                <div className={styles.kontakIcon}>⏰</div>
                <div>
                  <div className={styles.kontakLabel}>Jam Buka</div>
                  <div className={styles.kontakValue}>Senin – Sabtu: 09.00 – 21.00<br />Minggu: 10.00 – 18.00</div>
                </div>
              </div>
              <div className={styles.kontakItem}>
                <div className={styles.kontakIcon}>💬</div>
                <div>
                  <div className={styles.kontakLabel}>WhatsApp</div>
                  <div className={styles.kontakValue}>6285749010318</div>
                  <a
                    href={waHref('Halo Wahyu Handphone!')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.waBtn}
                  >
                    <span>💬</span> Chat WhatsApp Sekarang
                  </a>
                </div>
              </div>
            </div>

            {/* Maps embed placeholder */}
            <div className={styles.mapBox}>
              <iframe
                src="https://maps.google.com/maps?q=Jl.+Petemon+IV+No.17,+Petemon,+Sawahan,+Surabaya&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0, borderRadius: '12px' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Lokasi Wahyu Handphone"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className={styles.footer}>
        <div className={styles.container}>
          <div className={styles.footerInner}>
            <div className={styles.footerLogo}>
              <span className={styles.logoIcon}>📱</span>
              <span className={styles.logoText}>Wahyu <span className={styles.logoGold}>Handphone</span></span>
            </div>
            <p className={styles.footerText}>Jual beli iPhone &amp; Android terpercaya di Surabaya.</p>
            <a
              href={waHref('Halo Wahyu Handphone!')}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.footerWa}
            >
              💬 Hubungi via WhatsApp
            </a>
          </div>
          <div className={styles.footerBottom}>
            © {new Date().getFullYear()} Wahyu Handphone. All rights reserved.
          </div>
        </div>
      </footer>

      {/* FLOATING WA BUTTON */}
      <a
        href={waHref('Halo Wahyu Handphone, saya mau tanya-tanya dulu.')}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.floatingWa}
        aria-label="Chat WhatsApp"
      >
        <svg viewBox="0 0 24 24" width="28" height="28" fill="white">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
        <span>Chat WA</span>
      </a>
    </>
  )
}

function ProductCard({ product, waHref }) {
  const badge = badgeColors[product.badgeType]
  const msg = `Halo Wahyu Handphone, saya tertarik dengan ${product.name} ${product.storage}. Apakah masih tersedia?`
  return (
    <div className={styles.productCard}>
      <div className={styles.productTop}>
        <div
          className={styles.productBadge}
          style={{ backgroundColor: badge.bg, color: badge.text }}
        >
          {product.badge}
        </div>
        <div className={styles.productEmoji}>{product.emoji}</div>
      </div>
      <div className={styles.productBrand}>{product.brand}</div>
      <h3 className={styles.productName}>{product.name}</h3>
      <div className={styles.productDetails}>
        <span>{product.storage}</span>
        <span>·</span>
        <span>{product.color}</span>
      </div>
      <ul className={styles.productSpecs}>
        {product.specs.map((s, i) => (
          <li key={i}>{s}</li>
        ))}
      </ul>
      <div className={styles.productPrice}>{product.price}</div>
      <a
        href={waHref(msg)}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.productBtn}
      >
        💬 Tanya Ketersediaan
      </a>
    </div>
  )
}
