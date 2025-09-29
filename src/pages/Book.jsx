import { Link, useLocation } from "react-router"
import books from "../utils/books";
import { useState } from "react";

export default function Book() {
    const location = useLocation();
    const [book, setBook] = useState(books);

    const handleOnClick = () => {
        const newBook = {
            id: book.id++, 
            title: "Effective JavaScript",
            author: "David Herman",
            year: 2012,
            description: "68 specific ways to harness the power of JavaScript.",
            image: "data:image/jpeg;base64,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"
        };

        setBook([...book, newBook]); 
        console.log(`Berhasil menambah buku dengan judul: ${newBook.title}`);
    };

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
                        {book.map((book, index) => (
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

                    {/* Tombol Tambah Buku */}
                    <div className="text-center mt-4">
                        <button className="btn btn-success" onClick={handleOnClick}>
                        + Tambah Buku
                        </button>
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
    );
}