export default function Team() {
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

            {/* Team */}
            <div className="container my-5">
                <h2 className="text-center mb-4">Tim Kami</h2>
                <p className="text-center mb-5">
                    Kami adalah tim yang berdedikasi untuk menghadirkan pengalaman membaca terbaik melalui 
                    perpustakaan digital ini.
                </p>
                
                <div className="row text-center">
                    <div className="col-md-4 mb-4">
                        <div className="card h-100 shadow-sm">
                            <img src="https://plus.unsplash.com/premium_photo-1678197937465-bdbc4ed95815?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8cGVyc29ufGVufDB8fDB8fHww" className="card-img-top rounded-circle p-4" alt="Anggota Tim" />
                            <div className="card-body">
                                <h5 className="card-title">Andi Pratama</h5>
                                <p className="card-text">CEO & Founder</p>
                            </div>
                        </div>
                    </div>
                    
                    <div className="col-md-4 mb-4">
                        <div className="card h-100 shadow-sm">
                            <img src="https://plus.unsplash.com/premium_photo-1690407617542-2f210cf20d7e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cGVyc29ufGVufDB8fDB8fHww" className="card-img-top rounded-circle p-4" alt="Anggota Tim" />
                            <div className="card-body">
                                <h5 className="card-title">Siti Lestari</h5>
                                <p className="card-text">Content Manager</p>
                            </div>
                        </div>
                    </div>
                    
                    <div className="col-md-4 mb-4">
                        <div className="card h-100 shadow-sm">
                            <img src="https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=700&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cGVyc29ufGVufDB8fDB8fHww" className="card-img-top rounded-circle p-4" alt="Anggota Tim" />
                            <div className="card-body">
                                <h5 className="card-title">Budi Santoso</h5>
                                <p className="card-text">Backend Developer</p>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-4 mb-4">
                        <div className="card h-100 shadow-sm">
                            <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=700&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8cGVyc29ufGVufDB8fDB8fHww" className="card-img-top rounded-circle p-4" alt="Anggota Tim" />
                            <div className="card-body">
                                <h5 className="card-title">Amelia Sinti</h5>
                                <p className="card-text">Frontend Developer</p>
                            </div>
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