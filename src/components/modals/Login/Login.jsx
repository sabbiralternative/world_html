const Login = ({ setShowLogin }) => {
  return (
    <div
      id="login___BV_modal_outer_"
      style={{ position: "absolute", zIndex: 1040 }}
    >
      <div
        id="login"
        role="dialog"
        aria-describedby="login___BV_modal_body_"
        className="modal fade show modal-login-new"
        aria-modal="true"
        style={{ display: "block", paddingRight: "15px" }}
      >
        <div className="modal-dialog modal-md modal-dialog-centered">
          <span tabIndex={0} />
          <div
            id="login___BV_modal_content_"
            tabIndex={-1}
            className="modal-content"
          >
            <header id="login___BV_modal_header_" className="modal-header">
              <div aria-label="Close" className="close-login-modal">
                <h5>Login</h5>{" "}
                <img
                  onClick={() => setShowLogin(false)}
                  src="https://cdn.926assets.com/wver/v242/static/front/img/close.svg"
                  alt="close"
                />
              </div>
            </header>
            <div id="login___BV_modal_body_" className="modal-body">
              {" "}
              <form autoComplete="off" className="login-form mt-0">
                <div className="form-group">
                  <label className="user-email-text">Username</label>{" "}
                  <input
                    type="text"
                    placeholder="Enter Username"
                    className="form-control"
                  />{" "}
                </div>{" "}
                <div className="form-group">
                  <label className="user-email-text">Password</label>{" "}
                  <div className="input-group">
                    <input
                      placeholder="Enter Password"
                      type="password"
                      className="form-control"
                    />{" "}
                    <div className="input-group-append">
                      <button
                        type="button"
                        className="btn btn-secondary password-visible"
                      >
                        <i aria-hidden="true" className="fa fa-eye" />
                      </button>
                    </div>
                  </div>{" "}
                </div>{" "}
                <div className="form-group">
                  <div className="custom-control custom-checkbox d-inline-block">
                    <input
                      type="checkbox"
                      id="customCheck"
                      name="example1"
                      className="custom-control-input"
                    />{" "}
                    <label
                      htmlFor="customCheck"
                      className="custom-control-label"
                    >
                      I am at least
                      <a
                        href="javascript:void(0)"
                        className="text-danger"
                        role="button"
                      >
                        18 years
                      </a>
                      of age and I have read, accept and agree to the
                      <a href="/terms-and-conditions" className target="_blank">
                        Terms and Conditions{" "}
                      </a>
                      ,
                      <a href="/responsible-gaming" className target="_blank">
                        Responsible Gaming{" "}
                      </a>
                      ,{" "}
                      <a href="https://www.gamcare.org.uk/" target="_blank">
                        GamCare
                      </a>
                      ,
                      <a
                        href="https://www.gamblingtherapy.org/en"
                        target="_blank"
                      >
                        Gambling Therapy
                      </a>
                    </label>
                  </div>
                </div>{" "}
                <div className="form-group mb-1">
                  <button
                    type="submit"
                    className="btn btn-primary btn-block"
                    disabled="disabled"
                  >
                    Login
                  </button>{" "}
                  <div className="login-btn-devider">or</div>{" "}
                  <button type="button" className="btn btn-primary btn-block">
                    Request a Demo
                  </button>{" "}
                </div>{" "}
              </form>
            </div>
          </div>
          <span tabIndex={0} />
        </div>
      </div>
      <div id="login___BV_modal_backdrop_" className="modal-backdrop" />
    </div>
  );
};

export default Login;
