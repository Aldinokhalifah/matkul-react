import { Link, useLocation } from "react-router"
import books from "../utils/books";

export default function Home() {
    const location = useLocation();

    const isActive = (path) => location.pathname === path;
    return(
        <>
            {/* Header */}
            <div className="container">
                <header className="d-flex flex-wrap align-items-center justify-content-center justify-content-md-between py-3 mb-4 border-bottom">
                <Link to="/" className="d-flex align-items-center col-md-3 mb-2 mb-md-0 text-dark text-decoration-none">
                    <i className="fa-solid fa-book-open fa-2xl" style={{color: "#FFD43B",}}></i>
                    <b>BookStore</b>
                </Link>

                <ul className="nav col-12 col-md-auto mb-2 justify-content-center mb-md-0">
                    <li><Link to="/" className={`nav-link px-2 link-primary ${isActive('/') ? 'fw-bold  link-warning' : ''}`}>Home</Link></li>
                    <li><Link to="/Book" className={`nav-link px-2 link-primary ${isActive('/Book') ? 'fw-bold link-warning ' : ''}`}>Book</Link></li>
                    <li><Link to="/Team" className={`nav-link px-2 link-primary ${isActive('/Team') ? 'fw-bold link-warning ' : ''}`}>Team</Link></li>
                    <li><Link to="/Contact" className={`nav-link px-2 link-primary ${isActive('/Contact') ? 'fw-bold link-warning ' : ''}`}>Contact</Link></li>
                </ul>

                <div className="col-md-3 text-end">
                    <button type="button" className="btn btn-outline-primary me-2">Login</button>
                    <button type="button" className="btn btn-primary">Register</button>
                </div>
                </header>
            </div>

            {/* Hero */}
            <div className="container col-xxl-8 px-4 py-5">
                <div className="row flex-lg-row-reverse align-items-center g-5 py-5">
                <div className="col-10 col-sm-8 col-lg-6">
                    <img src="https://images.unsplash.com/photo-1532012197267-da84d127e765?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Ym9va3xlbnwwfHwwfHx8MA%3D%3D" className="d-block mx-lg-auto img-fluid" 
                    alt="Bootstrap Themes" width="400" height="300" loading="lazy"
                    />
                </div>
                <div className="col-lg-6">
                    <h1 className="display-5 fw-bold lh-1 mb-3">Atommic Habits: Perubahan kecil yang memberikan hasil luar biasa</h1>
                    <p className="lead">Cara mudah untuk melakukan perubahan dengan langkah kecil akan memberikan hasil  yang besar</p>
                    <div className="d-grid gap-2 d-md-flex justify-content-md-start">
                    <button type="button" className="btn btn-primary btn-lg px-4 me-md-2">Buy Now</button>
                    <button type="button" className="btn btn-outline-secondary btn-lg px-4">View</button>
                    </div>
                </div>
                </div>
            </div>

            {/* Popular Books */}
            <div className="container px-4 py-5" id="custom-cards">
                <h2 className="pb-2 border-bottom">Popular Books</h2>

                <div className="row row-cols-1 row-cols-lg-3 align-items-stretch g-4 py-5">
                <div className="col">
                    <div className="card card-cover h-100 overflow-hidden text-white bg-dark rounded-5 shadow-lg" style={{backgroundImage: "url('https://images.unsplash.com/photo-1592496431122-2349e0fbc666?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Ym9vayUyMGNvdmVyfGVufDB8fDB8fHww')", backgroundPosition: "center"}}>
                    <div className="d-flex flex-column h-100 p-5 pb-3 text-white text-shadow-1">
                        <h2 className="pt-5 mt-5 mb-4 display-6 lh-1 fw-bold" style={{color: "black"}}>The Pshychology Of Money</h2>
                        <ul className="d-flex list-unstyled mt-auto">
                        <li className="me-auto">
                            <img src="https://picsum.photos/24/48" alt="Bootstrap" width="32" height="32" className="rounded-circle border border-white"/>
                        </li>
                        <li className="d-flex align-items-center me-3">
                            <svg className="bi me-2" width="1em" height="1em"><use xlink:href="#geo-fill"/></svg>
                            <small style={{color: "black", fontWeight: "bold"}}>Morgan Housel</small>
                        </li>
                        <li className="d-flex align-items-center">
                            <svg className="bi me-2" width="1em" height="1em"><use xlink:href="#calendar3"/></svg>
                        </li>
                        </ul>
                    </div>
                    </div>
                </div>

                <div className="col">
                    <div className="card card-cover h-100 overflow-hidden text-white bg-dark rounded-5 shadow-lg" style={{backgroundImage: "url('https://images.unsplash.com/photo-1641260199871-1c7145f3fc3b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mzh8fGJvb2slMjBjb3ZlcnxlbnwwfHwwfHx8MA%3D%3D')", backgroundPosition: "center", backgroundSize: "cover"}}>
                    <div className="d-flex flex-column h-100 p-5 pb-3 text-white text-shadow-1">
                        <h2 className="pt-5 mt-5 mb-4 display-6 lh-1 fw-bold" style={{color: "black"}}>Zero To One</h2>
                        <ul className="d-flex list-unstyled mt-auto">
                        <li className="me-auto">
                            <img src="https://picsum.photos/24/48" alt="Bootstrap" width="32" height="32" className="rounded-circle border border-white"/>
                        </li>
                        <li className="d-flex align-items-center me-3">
                            <svg className="bi me-2" width="1em" height="1em"><use xlink:href="#geo-fill"/></svg>
                            <small style={{color: "black", fontWeight: "bold"}}>Peter Thiel</small>
                        </li>
                        <li className="d-flex align-items-center">
                            <svg className="bi me-2" width="1em" height="1em"><use xlink:href="#calendar3"/></svg>
                        </li>
                        </ul>
                    </div>
                    </div>
                </div>

                <div className="col">
                    <div className="card card-cover h-100 overflow-hidden text-white bg-dark rounded-5 shadow-lg" style={{backgroundImage: "url('https://images.unsplash.com/photo-1686764288887-dae4e7d50d58?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')", backgroundPosition: "center", backgroundSize: "cover"}}>
                    <div className="d-flex flex-column h-100 p-5 pb-3 text-shadow-1">
                        <h2 className="pt-5 mt-5 mb-4 display-6 lh-1 fw-bold" style={{color: "white"}}>Atomic Habits</h2>
                        <ul className="d-flex list-unstyled mt-auto">
                        <li className="me-auto">
                            <img src="https://picsum.photos/24/48" alt="Bootstrap" width="32" height="32" className="rounded-circle border border-white"/>
                        </li>
                        <li className="d-flex align-items-center me-3">
                            <svg className="bi me-2" width="1em" height="1em"><use xlink:href="#geo-fill"/></svg>
                            <small style={{color: "white", fontWeight: "bold"}}>James Clear</small>
                        </li>
                        <li className="d-flex align-items-center">
                            <svg className="bi me-2" width="1em" height="1em"><use xlink:href="#calendar3"/></svg>
                        </li>
                        </ul>
                    </div>
                    </div>
                </div>
                </div>
            </div>

            {/* Books */}
            <div className="container px-2 py-5">
                <h2 className="pb-2 border-bottom">Books</h2>
                <div className="container my-4">
                    <div className="row">
                        {books.map((book, index) => (
                        <div key={index} className="col-md-4 mb-4">
                            <div className="card h-100 shadow-sm">
                            <img 
                                src={book.image} 
                                alt={book.title} 
                                className="card-img-top" 
                                style={{ height: "200px", objectFit: "fill" }}
                                loading="lazy"
                            />
                            <div className="card-body d-flex flex-column">
                                <h5 className="card-title">{book.title || "Judul Buku"}</h5>
                                <p className="card-text text-muted mb-1">
                                {book.author || "Penulis"} • {book.year || "Tahun"}
                                </p>
                                <p className="card-text" style={{ fontSize: "0.9rem", flexGrow: 1 }}>
                                {book.description || "Deskripsi singkat buku..."}
                                </p>
                                <a href="#" className="btn btn-primary btn-sm mt-auto">Detail</a>
                            </div>
                            </div>
                        </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Jumbotron */}
            <div className="p-5 mb-4 bg-light rounded-3">
                <div className="container-fluid py-5">
                    <h1 className="display-5 fw-bold">Selamat Datang di Perpustakaan Digital</h1>
                    <p className="col-md-8 fs-4">
                    Temukan ribuan koleksi buku dari berbagai kategori. Mulai dari novel, sejarah, sains, hingga buku pengembangan diri. 
                    Jelajahi dunia literasi dan tambah wawasan Anda dengan mudah di sini.
                    </p>
                    <Link to={"/Book"} className="btn btn-primary btn-lg" type="button">Jelajahi Koleksi</Link>
                </div>
                </div>

                <div className="row align-items-md-stretch">
                <div className="col-md-6">
                    <div className="h-100 p-5 text-white bg-dark rounded-3">
                    <h2>Rekomendasi Buku</h2>
                    <p>
                        Dapatkan saran bacaan pilihan setiap minggu. Dari buku terbaru hingga karya klasik, 
                        kami hadirkan untuk menemani perjalanan literasi Anda.
                    </p>
                    <Link to={"/Book"} className="btn btn-outline-light" type="button">Lihat Rekomendasi</Link>
                    </div>
                </div>
                <div className="col-md-6">
                    <div className="h-100 p-5 bg-light border rounded-3">
                    <h2>Koleksi Favorit</h2>
                    <p>
                        Simpan buku favorit Anda ke dalam daftar pribadi. Dengan fitur ini, Anda bisa dengan 
                        mudah melanjutkan membaca atau membeli kapan saja.
                    </p>
                    <Link to={"/Contact"} className="btn btn-outline-secondary" type="button">Lihat Favorit</Link>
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