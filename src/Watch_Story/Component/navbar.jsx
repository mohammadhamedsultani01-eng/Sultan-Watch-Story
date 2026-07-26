import { Link } from "react-router-dom";
import { FaHome, FaShoppingCart } from "react-icons/fa";
import { useContext } from "react";
import { CartContext } from "../pages/cartcontext";

export function Navbar() {
    const { cart } = useContext(CartContext);

    return (
        <nav className="navbar navbar-dark bg-dark px-3 py-2">
            <div className="container-fluid d-flex align-items-center justify-content-between">
                
                {/* بخش سمت چپ: برند + لینک‌ها دقیقاً متصل و در امتداد آن */}
                <div className="d-flex align-items-center gap-4">
                    <Link to="/" className="navbar-brand text-danger m-0 fw-bold fs-3 show pe-2">
                        Sultan Watch Story
                    </Link>

                    <Link to='/' className="nav-link text-light d-flex align-items-center gap-1">
                        <FaHome /> Home
                    </Link>
                    <Link to='/watches' className="nav-link text-light">
                        Watches
                    </Link>
                    <Link to='/register' className="nav-link text-light">
                        Register
                    </Link>
                </div>

                {/* بخش سمت راست: فقط آیکون سبد خرید */}
                <div className="d-flex align-items-center pe-2">
                    <Link to="/cart" className="nav-link text-light position-relative">
                        <FaShoppingCart size={22} />
                        {cart.length > 0 && (
                            <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                                {cart.length}
                            </span>
                        )}
                    </Link>
                </div>

            </div>
        </nav>
    );
}