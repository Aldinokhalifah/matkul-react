export default function Contact() {
    return(
        <>
          {/* Header */}
          <div className="container">
            <header className="d-flex flex-wrap align-items-center justify-content-center justify-content-md-between py-3 mb-4 border-bottom">
              <a href="/" className="d-flex align-items-center col-md-3 mb-2 mb-md-0 text-dark text-decoration-none">
                <i className="fa-solid fa-book-open fa-2xl" style={{color: "#FFD43B",}}></i>
                <b>BookStore</b>
              </a>

              <ul className="nav col-12 col-md-auto mb-2 justify-content-center mb-md-0">
                <li><a href="#" className="nav-link px-2 link-primary">Home</a></li>
                <li><a href="#" className="nav-link px-2 link-primary">Book</a></li>
                <li><a href="#" className="nav-link px-2 link-primary">Team</a></li>
                <li><a href="#" className="nav-link px-2 link-primary">Contact</a></li>
              </ul>

              <div className="col-md-3 text-end">
                <button type="button" className="btn btn-outline-primary me-2">Login</button>
                <button type="button" className="btn btn-primary">Register</button>
              </div>
            </header>
          </div>

          {/* Contact */}
          <div className="container my-5">
            <h2 className="text-center mb-4">Hubungi Kami</h2>
            <p className="text-center mb-5">
              Punya pertanyaan, saran, atau ingin bekerja sama? Silakan isi form di bawah ini atau hubungi kami langsung.
            </p>

            <div className="row">
              <div className="col-md-6 mb-4">
                <form>
                  <div className="mb-3">
                    <label htmlFor="name" className="form-label">Nama</label>
                    <input type="text" className="form-control" id="name" placeholder="Masukkan nama Anda" />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="email" className="form-label">Email</label>
                    <input type="email" className="form-control" id="email" placeholder="nama@email.com" />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="message" className="form-label">Pesan</label>
                    <textarea className="form-control" id="message" rows="5" placeholder="Tulis pesan Anda di sini..."></textarea>
                  </div>
                  <button type="submit" className="btn btn-primary">Kirim Pesan</button>
                </form>
              </div>

              <div className="col-md-6 mb-4">
                <h5>Informasi Kontak</h5>
                <p><i className="bi bi-geo-alt"></i> Jl. Merdeka No. 123, Jakarta</p>
                <p><i className="bi bi-telephone"></i> +62 812 3456 7890</p>
                <p><i className="bi bi-envelope"></i> info@BookStore.com</p>
                
                <h5 className="mt-4">Lokasi Kami</h5>
                <div className="ratio ratio-16x9">
                  <iframe src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d15866.851108271798!2d106.8532496!3d-6.16920175!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sid!2sid!4v1758802603363!5m2!1sid!2sid" 
                    width="600" 
                    height="450" 
                    style={{border: "0"}}
                    allowfullscreen="" 
                    loading="lazy" 
                    referrerpolicy="no-referrer-when-downgrade">
                  </iframe>
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
            <footer className="bg-dark text-white mt-5 py-4">
                <div className="container">
                    <div className="row">
                    <div className="col-md-4 mb-3">
                        <h5>Tentang Kami</h5>
                        <p>
                        Perpustakaan Digital yang menyediakan koleksi buku dari berbagai kategori. 
                        Misi kami adalah mendukung budaya membaca dan memudahkan akses literasi untuk semua.
                        </p>
                    </div>
                    <div className="col-md-4 mb-3">
                        <h5>Navigasi</h5>
                        <ul className="list-unstyled">
                        <li><a href="#" className="text-white text-decoration-none">Home</a></li>
                        <li><a href="#" className="text-white text-decoration-none">Book</a></li>
                        <li><a href="#" className="text-white text-decoration-none">Team</a></li>
                        <li><a href="#" className="text-white text-decoration-none">Contact</a></li>
                        </ul>
                    </div>
                    <div className="col-md-4 mb-3">
                        <h5>Ikuti Kami</h5>
                        <p>Temukan update terbaru dan rekomendasi bacaan di media sosial kami:</p>
                        <a href="#" className="text-white me-3"><i className="bi bi-facebook"></i></a>
                        <a href="#" className="text-white me-3"><i className="bi bi-instagram"></i></a>
                        <a href="#" className="text-white"><i className="bi bi-twitter"></i></a>
                    </div>
                    </div>
                    <div className="text-center pt-3 border-top border-light">
                    <p className="mb-0">&copy; {new Date().getFullYear()} BookStore. Copyright.</p>
                    </div>
                </div>
            </footer>
        </>
    )
}