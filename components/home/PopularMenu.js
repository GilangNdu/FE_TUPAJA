function formatRupiah(value) {
  return `Rp${Number(value || 0).toLocaleString("id-ID")}`;
}

// Menu Populer hanya untuk dilihat; pemesanan lewat daftar Menu di bawah
export default function PopularMenu({ styles, items }) {
  return (
    <>
      <div className={styles.sectionTitle}>
        <i className="fa-solid fa-star" />
        Menu Populer
      </div>

      <div className={`${styles.horizontalMenu} ${styles.popularDivider}`}>
        {items.map((product, index) => (
          <article
            className={`${styles.popularCard} ${styles.cardEntrance} ${product.soldOut ? styles.soldOutCard : ""}`}
            style={{ "--card-index": index }}
            key={product.name}
          >
            <div className={`${styles.popularImage} ${product.soldOut ? styles.soldOutImage : ""}`}>
              <img src={product.image} alt={product.name} />
            </div>

            <h4>{product.name}</h4>

            {product.soldOut ? (
              <div className={styles.price} style={{ color: "var(--primary-red)", fontWeight: 700 }}>
                Stok Habis
              </div>
            ) : (
              <div className={styles.price}>{formatRupiah(product.price)}</div>
            )}

          </article>
        ))}
      </div>
    </>
  );
}