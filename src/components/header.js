

function Header(){
    return (
        <nav className="navbar navbar-expand-lg bg-body-secondary fixed-top">
          <div className="container">
            <a className="navbar-brand" href="test.com">
                <img src="https://getbootstrap.com/docs/5.3/assets/brand/bootstrap-logo.svg" alt="Bootstrap" width="30" height="24"/>    
                Navbar
            </a>
            <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="test.comnavbarNavDropdown" aria-controls="navbarNavDropdown" aria-expanded="false" aria-label="Toggle navigation">
              <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse" id="navbarNavDropdown">
              <ul className="navbar-nav ms-auto">
                <li className="nav-item">
                  <a className="nav-link active" aria-current="page" href="test.com">Trang chủ</a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="test.com">Trang 1</a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="test.com">Trang 2</a>
                </li>
                <li className="nav-item dropdown">
                  <a className="nav-link dropdown-toggle" href="test.com" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                    Mục lục
                  </a>
                  <ul className="dropdown-menu">
                    <li><a className="dropdown-item" href="test.com">Phân trang 1</a></li>
                    <li><a className="dropdown-item" href="test.com">Phân trang 2</a></li>
                    <li><a className="dropdown-item" href="test.com">Phân trang 3</a></li>
                  </ul>
                </li>
              </ul>
            </div>
          </div>
        </nav>
    )
}

export default Header;