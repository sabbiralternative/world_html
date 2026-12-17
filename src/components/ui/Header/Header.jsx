import { useState } from "react";
import { useNavigate } from "react-router-dom";
import EditStake from "../../modals/EditStake/EditStake";

const Header = ({ classname }) => {
  const navigate = useNavigate();
  const [showDropdown, setShowDropdown] = useState(false);
  const [showEditStake, setShowEditStake] = useState(false);

  const handleLogout = () => {
    sessionStorage.removeItem("demo");
    navigate("/home");
  };
  return (
    <>
      {showEditStake && <EditStake setShowEditStake={setShowEditStake} />}
      <header className={`header  ${classname || ""}`}>
        <div className="menu-button-mobile d-none-desktop">
          <span className="menu-button-bar" />
          <span className="menu-button-bar" />
          <span className="menu-button-bar" />
        </div>

        <div tabIndex={-1} className="b-sidebar-outer">
          <div
            id="sidebar-border"
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-hidden="true"
            className="b-sidebar shadow bg-light text-dark d-none-desktop"
            style={{ width: "80%", display: "none" }}
          >
            <div className="b-sidebar-body">
              <div id="sidebar-left-mo" className="sidebar-left">
                <div className="menu-scrolable">
                  <div className="search-box">
                    <div className="form-group d-inline-block mb-0">
                      <input
                        type="text"
                        placeholder="Search"
                        autoComplete="off"
                        className="form-control"
                        style={{ textTransform: "lowercase" }}
                      />
                      <img
                        src="https://cdn.926assets.com/wver/v242/static/front/img/search.svg"
                        className="search-icon"
                      />
                    </div>
                    <div className="menu-button-mobile d-none-desktop">
                      <span className="menu-button-bar" />
                      <span className="menu-button-bar" />
                      <span className="menu-button-bar" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div
            className="b-sidebar-backdrop bg-dark"
            style={{ display: "none" }}
          />
        </div>
        <div className="logo-box d-none-desktop">
          <a
            href="/"
            aria-current="page"
            className="router-link-exact-active router-link-active"
          >
            <div className="logo">
              <img
                src="https://sitethemedata.com/sitethemes/goexch777.com/front/logo.png"
                className="img-fluid"
              />
            </div>
          </a>
        </div>
        <div className="upcoming-fixure d-none-mobile">
          <div className="fixure-title">Upcoming Fixure</div>
          <div className="fixure-box-container">
            <div
              id="carousel0"
              data-ride="carousel"
              data-interval={3000}
              className="carousel vert slide"
            >
              <div className="carousel-inner">
                <div className="carousel-item">
                  <div className="fixure-box">
                    <a
                      href="/sport/game/A4fTq8UQzPc5rBLirrqdng==/EPRwtX2GynzrTP3s6M3nyQ=="
                      className
                    >
                      <div>
                        <i className="d-icon mr-2 icon-58" />
                        South Alabama Jaguars - Fresno State Bulldogs
                      </div>
                      <div>17/12/2026 06:30:00 (UTC+06:00)</div>
                    </a>
                  </div>
                </div>
                <div className="carousel-item">
                  <div className="fixure-box">
                    <a
                      href="/sport/game/%2Fc+BohE+k+EfApXiDXod7A==/ME%2FXsEF9ITF0gxToHsUUoA=="
                      className
                    >
                      <div>
                        <i className="d-icon mr-2 icon-15" />
                        Cruzeiro Basquete - Mogi das Cruzes
                      </div>
                      <div>17/12/2026 04:30:00 (UTC+06:00)</div>
                    </a>
                  </div>
                </div>
                <div className="carousel-item">
                  <div className="fixure-box">
                    <a
                      href="/sport/game/lcGw+5gPrIfA7I18BQFUsw==/ZtOnIZJPkMmowSvRGS9Cdg=="
                      className
                    >
                      <div>
                        <i className="d-icon mr-2 icon-1" />
                        Mineros Potosi v ADB Boliviano
                      </div>
                      <div>17/12/2026 05:00:00 (UTC+06:00)</div>
                    </a>
                  </div>
                </div>
                <div className="carousel-item">
                  <div className="fixure-box">
                    <a
                      href="/sport/game/Ky3Lwv5A1ABHmil6Q0cleg==/Q2Qc1WxUzRaRg0%2FH0keEfg=="
                      className
                    >
                      <div>
                        <i className="d-icon mr-2 icon-65" />
                        Harlow
                      </div>
                      <div>17/12/2026 03:09:00 (UTC+06:00)</div>
                    </a>
                  </div>
                </div>
                <div className="carousel-item">
                  <div className="fixure-box">
                    <a
                      href="/sport/game/a5FVGBEunEp9xHJrLilzVA==/FdmdCGQjbKJ9Vs8Ez2p0AQ=="
                      className
                    >
                      <div>
                        <i className="d-icon mr-2 icon-10" />
                        Turfway Park
                      </div>
                      <div>17/12/2026 05:25:00 (UTC+06:00)</div>
                    </a>
                  </div>
                </div>
                <div className="carousel-item">
                  <div className="fixure-box">
                    <a
                      href="/sport/game/Mv1qUHVhzVyTEtA2KA7K6w==/Hcg9a4lcbYvAjdejbPmtvg=="
                      className
                    >
                      <div>
                        <i className="d-icon mr-2 icon-8" />
                        Mihail Trinta - Lubor Sulava
                      </div>
                      <div>17/12/2026 03:30:00 (UTC+06:00)</div>
                    </a>
                  </div>
                </div>
                <div className="carousel-item">
                  <div className="fixure-box">
                    <a
                      href="/sport/game/ZMsVdzACxXZhtFWzJX9BDA==/T1orLJ+avyYLI6kKcVEmWQ=="
                      className
                    >
                      <div>
                        <i className="d-icon mr-2 icon-2" />
                        Malacarne v E Ribeiro
                      </div>
                      <div>17/12/2026 03:30:00 (UTC+06:00)</div>
                    </a>
                  </div>
                </div>
                <div className="carousel-item">
                  <div className="fixure-box">
                    <a
                      href="/sport/game/wEN2Sr3uW+4yxJQHhrtUrg==/IxKvvCywkGtWOeiKsMYUBA=="
                      className
                    >
                      <div>
                        <i className="d-icon mr-2 icon-18" />
                        Velez Sarsfield - River Plate
                      </div>
                      <div>17/12/2026 03:00:00 (UTC+06:00)</div>
                    </a>
                  </div>
                </div>
                <div className="carousel-item">
                  <div className="fixure-box">
                    <a
                      href="/sport/game/SeK7puKGhm+IDlF%2FzygDVg==/EMYa3UTfGCy42%2FJOhQlZWw=="
                      className
                    >
                      <div>
                        <i className="d-icon mr-2 icon-4" />
                        Australia v New Zealand
                      </div>
                      <div>17/12/2026 06:30:00 (UTC+06:00)</div>
                    </a>
                  </div>
                </div>
                <div className="carousel-item active">
                  <div className="fixure-box">
                    <a
                      href="/sport/game/%2Fc+BohE+k+EfApXiDXod7A==/Nj4av+H7utv%2FvXp5%2Fdizrg=="
                      className
                    >
                      <div>
                        <i className="d-icon mr-2 icon-15" />
                        Utah Jazz @ Chicago Bulls
                      </div>
                      <div>17/12/2026 07:10:00 (UTC+06:00)</div>
                    </a>
                  </div>
                </div>
                <div className="carousel-item">
                  <div className="fixure-box">
                    <a
                      href="/sport/game/lcGw+5gPrIfA7I18BQFUsw==/HqrLhfGeguvxCznqppmV5g=="
                      className
                    >
                      <div>
                        <i className="d-icon mr-2 icon-1" />
                        Atletico Bucaramanga v Santa Fe
                      </div>
                      <div>17/12/2026 06:30:00 (UTC+06:00)</div>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="news-bar d-none-mobile">
          <div className="marquee-wrapper">
            <div
              className="marquee-content"
              style={{ animationDuration: "19.7467s" }}
            >
              Play our new Matka Market Casino game and enjoy live draws,
              instant updates, real-time results, and win big.
            </div>
          </div>
          <div className="news-title">
            <img src="https://cdn.926assets.com/wver/v242/static/front/img/icons/speaker.svg" />
          </div>
        </div>
        <div className="float-right header-right">
          <div className="balance d-none-mobile">
            <div>
              <i className="fas fa-wallet" />
            </div>
            <div>
              <span className="balance-value">pts: : 1500</span>
              <span className="balance-value">exp: 0</span>
            </div>
          </div>
          <div
            onClick={() => setShowDropdown((prev) => !prev)}
            data-toggle="collapse"
            data-target="#user-dropdown"
            className="username-info d-none-mobile collapsed"
            aria-expanded="false"
          >
            <span className="user-icon">
              <i className="fas fa-user" />
            </span>
            <span className="username">Demo</span>
            <img src="https://cdn.926assets.com/wver/v242/static/front/img/arrow-down.svg" />
          </div>
          <div
            id="user-dropdown"
            className={`collapse user-dropdown ${showDropdown ? "show" : ""}`}
          >
            <a href="/report/accountstatement" className>
              Account Statement
            </a>

            <a href="/report/currentbets" className>
              Current Bets
            </a>

            <a href="/report/casinoresult" className>
              Casino Results
            </a>
            <a onClick={() => setShowEditStake(true)}>Set Button Value</a>
            <div className="login-seperator" />
            <a onClick={handleLogout}>Logout</a>
          </div>
          <div className="text-center d-none-desktop bal-point">
            pts:
            <span>1500</span> <span>| 0</span>
          </div>
          <div className="setting-box-container d-none-desktop">
            <div
              data-toggle="collapse"
              data-target="#settings-toggle"
              className="setting-icon"
            >
              <i className="fas fa-cog" />
            </div>
            <div id="settings-toggle" className="collapse setting-box">
              <div>
                <h4>Theme</h4>
                <div
                  id="select-theme"
                  className="collapse show setting-sub-box"
                >
                  <div className="switch-theme">
                    <div className="selected">
                      <span>Dark</span> <i className="fas fa-moon ml-2" />
                    </div>
                    <div className>
                      <span>Light</span> <i className="fas fa-sun ml-2" />
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <h4>Language</h4>
                <div
                  id="select-language"
                  className="collapse show setting-sub-box"
                >
                  <div className="language-list">
                    <div className="selected">English</div>
                    <div className>मराठी</div>
                    <div className>ગુજરાતી</div>
                    <div className>தமிழ்</div>
                    <div className>हिंदी</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="username-info d-none-desktop">
            <div
              onClick={() => setShowDropdown((prev) => !prev)}
              data-toggle="collapse"
              data-target="#user-dropdown"
              className="d-inline-block collapsed"
              aria-expanded="false"
            >
              <span className="user-icon">
                <i className="fas fa-user" />
              </span>
              <span className="username">Demo</span>
              <img src="https://cdn.926assets.com/wver/v242/static/front/img/arrow-down.svg" />
            </div>
            <div
              id="user-dropdown"
              className={`user-dropdown collapse ${showDropdown ? "show" : ""}`}
              style={{}}
            >
              <a href="/report/accountstatement" className>
                Account Statement
              </a>

              <a href="/report/currentbets" className>
                Current Bets
              </a>

              <a href="/report/casinoresult" className>
                Casino Results
              </a>
              <a onClick={() => setShowEditStake(true)}>Set Button Value</a>
              <div className="login-seperator" />
              <a onClick={handleLogout}>Logout</a>
            </div>
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;
