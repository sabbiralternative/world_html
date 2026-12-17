/* eslint-disable react/no-unknown-property */

const EditStake = ({ setShowEditStake }) => {
  return (
    <div
      id="__BVID__26424___BV_modal_outer_"
      style={{ position: "absolute", zIndex: 1040 }}
    >
      <div
        id="__BVID__26424"
        role="dialog"
        aria-labelledby="__BVID__26424___BV_modal_title_"
        aria-describedby="__BVID__26424___BV_modal_body_"
        className="modal fade show"
        aria-modal="true"
        style={{ display: "block", paddingRight: "15px" }}
      >
        <div className="modal-dialog modal-md">
          <span tabIndex={0} />
          <div
            id="__BVID__26424___BV_modal_content_"
            tabIndex={-1}
            className="modal-content"
          >
            <header
              id="__BVID__26424___BV_modal_header_"
              className="modal-header"
            >
              <h5 id="__BVID__26424___BV_modal_title_" className="modal-title">
                Set Button Value
              </h5>
              <button
                onClick={() => setShowEditStake(false)}
                type="button"
                aria-label="Close"
                className="close"
              >
                ×
              </button>
            </header>
            <div id="__BVID__26424___BV_modal_body_" className="modal-body">
              <div className>
                {/**/}{" "}
                <ul className="nav nav-tabs buttons-tabs">
                  <li className="nav-item">
                    <a
                      data-toggle="tab"
                      href="#game-btn"
                      className="active nav-link"
                    >
                      <span>Game Buttons</span>
                    </a>
                  </li>{" "}
                  <li className="nav-item">
                    <a
                      data-toggle="tab"
                      href="#casino-btn"
                      className="nav-link"
                    >
                      <span>Casino Buttons</span>
                    </a>
                  </li>
                </ul>{" "}
                <div className="tab-content">
                  <div id="game-btn" className="bet-table tab-pane active">
                    <div className="table-responsive">
                      <table className="table button-value">
                        <thead>
                          <tr>
                            <th>Price Label</th> <th>Price Value</th>
                          </tr>
                        </thead>{" "}
                        <tbody>
                          <tr>
                            <td>
                              <input
                                type="text"
                                onkeypress="return (event.charCode >= 48 && event.charCode <= 57) || (event.charCode >= 65 && event.charCode <= 90) || (event.charCode >= 97 && event.charCode <= 122)"
                                className="form-control"
                              />{" "}
                              {/**/}
                            </td>{" "}
                            <td>
                              <input
                                type="number"
                                onkeypress="return event.charCode >= 48 && event.charCode <= 57"
                                className="form-control"
                              />{" "}
                              {/**/}
                            </td>
                          </tr>
                          <tr>
                            <td>
                              <input
                                type="text"
                                onkeypress="return (event.charCode >= 48 && event.charCode <= 57) || (event.charCode >= 65 && event.charCode <= 90) || (event.charCode >= 97 && event.charCode <= 122)"
                                className="form-control"
                              />{" "}
                              {/**/}
                            </td>{" "}
                            <td>
                              <input
                                type="number"
                                onkeypress="return event.charCode >= 48 && event.charCode <= 57"
                                className="form-control"
                              />{" "}
                              {/**/}
                            </td>
                          </tr>
                          <tr>
                            <td>
                              <input
                                type="text"
                                onkeypress="return (event.charCode >= 48 && event.charCode <= 57) || (event.charCode >= 65 && event.charCode <= 90) || (event.charCode >= 97 && event.charCode <= 122)"
                                className="form-control"
                              />{" "}
                              {/**/}
                            </td>{" "}
                            <td>
                              <input
                                type="number"
                                onkeypress="return event.charCode >= 48 && event.charCode <= 57"
                                className="form-control"
                              />{" "}
                              {/**/}
                            </td>
                          </tr>
                          <tr>
                            <td>
                              <input
                                type="text"
                                onkeypress="return (event.charCode >= 48 && event.charCode <= 57) || (event.charCode >= 65 && event.charCode <= 90) || (event.charCode >= 97 && event.charCode <= 122)"
                                className="form-control"
                              />{" "}
                              {/**/}
                            </td>{" "}
                            <td>
                              <input
                                type="number"
                                onkeypress="return event.charCode >= 48 && event.charCode <= 57"
                                className="form-control"
                              />{" "}
                              {/**/}
                            </td>
                          </tr>
                          <tr>
                            <td>
                              <input
                                type="text"
                                onkeypress="return (event.charCode >= 48 && event.charCode <= 57) || (event.charCode >= 65 && event.charCode <= 90) || (event.charCode >= 97 && event.charCode <= 122)"
                                className="form-control"
                              />{" "}
                              {/**/}
                            </td>{" "}
                            <td>
                              <input
                                type="number"
                                onkeypress="return event.charCode >= 48 && event.charCode <= 57"
                                className="form-control"
                              />{" "}
                              {/**/}
                            </td>
                          </tr>
                          <tr>
                            <td>
                              <input
                                type="text"
                                onkeypress="return (event.charCode >= 48 && event.charCode <= 57) || (event.charCode >= 65 && event.charCode <= 90) || (event.charCode >= 97 && event.charCode <= 122)"
                                className="form-control"
                              />{" "}
                              {/**/}
                            </td>{" "}
                            <td>
                              <input
                                type="number"
                                onkeypress="return event.charCode >= 48 && event.charCode <= 57"
                                className="form-control"
                              />{" "}
                              {/**/}
                            </td>
                          </tr>
                          <tr>
                            <td>
                              <input
                                type="text"
                                onkeypress="return (event.charCode >= 48 && event.charCode <= 57) || (event.charCode >= 65 && event.charCode <= 90) || (event.charCode >= 97 && event.charCode <= 122)"
                                className="form-control"
                              />{" "}
                              {/**/}
                            </td>{" "}
                            <td>
                              <input
                                type="number"
                                onkeypress="return event.charCode >= 48 && event.charCode <= 57"
                                className="form-control"
                              />{" "}
                              {/**/}
                            </td>
                          </tr>
                          <tr>
                            <td>
                              <input
                                type="text"
                                onkeypress="return (event.charCode >= 48 && event.charCode <= 57) || (event.charCode >= 65 && event.charCode <= 90) || (event.charCode >= 97 && event.charCode <= 122)"
                                className="form-control"
                              />{" "}
                              {/**/}
                            </td>{" "}
                            <td>
                              <input
                                type="number"
                                onkeypress="return event.charCode >= 48 && event.charCode <= 57"
                                className="form-control"
                              />{" "}
                              {/**/}
                            </td>
                          </tr>
                          <tr>
                            <td>
                              <input
                                type="text"
                                onkeypress="return (event.charCode >= 48 && event.charCode <= 57) || (event.charCode >= 65 && event.charCode <= 90) || (event.charCode >= 97 && event.charCode <= 122)"
                                className="form-control"
                              />{" "}
                              {/**/}
                            </td>{" "}
                            <td>
                              <input
                                type="number"
                                onkeypress="return event.charCode >= 48 && event.charCode <= 57"
                                className="form-control"
                              />{" "}
                              {/**/}
                            </td>
                          </tr>
                          <tr>
                            <td>
                              <input
                                type="text"
                                onkeypress="return (event.charCode >= 48 && event.charCode <= 57) || (event.charCode >= 65 && event.charCode <= 90) || (event.charCode >= 97 && event.charCode <= 122)"
                                className="form-control"
                              />{" "}
                              {/**/}
                            </td>{" "}
                            <td>
                              <input
                                type="number"
                                onkeypress="return event.charCode >= 48 && event.charCode <= 57"
                                className="form-control"
                              />{" "}
                              {/**/}
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>{" "}
                    <div className="text-right">
                      <button className="btn btn-primary btn-block">
                        Submit
                      </button>
                    </div>
                  </div>{" "}
                  <div id="casino-btn" className="bet-table tab-pane fade">
                    <div className="table-responsive">
                      <table className="table button-value">
                        <thead>
                          <tr>
                            <th>Price Label</th> <th>Price Value</th>
                          </tr>
                        </thead>{" "}
                        <tbody>
                          <tr>
                            <td>
                              <input
                                type="text"
                                onkeypress="return (event.charCode >= 48 && event.charCode <= 57) || (event.charCode >= 65 && event.charCode <= 90) || (event.charCode >= 97 && event.charCode <= 122)"
                                className="form-control"
                              />{" "}
                              {/**/}
                            </td>{" "}
                            <td>
                              <input
                                type="number"
                                onkeypress="return event.charCode >= 48 && event.charCode <= 57"
                                className="form-control"
                              />{" "}
                              {/**/}
                            </td>
                          </tr>
                          <tr>
                            <td>
                              <input
                                type="text"
                                onkeypress="return (event.charCode >= 48 && event.charCode <= 57) || (event.charCode >= 65 && event.charCode <= 90) || (event.charCode >= 97 && event.charCode <= 122)"
                                className="form-control"
                              />{" "}
                              {/**/}
                            </td>{" "}
                            <td>
                              <input
                                type="number"
                                onkeypress="return event.charCode >= 48 && event.charCode <= 57"
                                className="form-control"
                              />{" "}
                              {/**/}
                            </td>
                          </tr>
                          <tr>
                            <td>
                              <input
                                type="text"
                                onkeypress="return (event.charCode >= 48 && event.charCode <= 57) || (event.charCode >= 65 && event.charCode <= 90) || (event.charCode >= 97 && event.charCode <= 122)"
                                className="form-control"
                              />{" "}
                              {/**/}
                            </td>{" "}
                            <td>
                              <input
                                type="number"
                                onkeypress="return event.charCode >= 48 && event.charCode <= 57"
                                className="form-control"
                              />{" "}
                              {/**/}
                            </td>
                          </tr>
                          <tr>
                            <td>
                              <input
                                type="text"
                                onkeypress="return (event.charCode >= 48 && event.charCode <= 57) || (event.charCode >= 65 && event.charCode <= 90) || (event.charCode >= 97 && event.charCode <= 122)"
                                className="form-control"
                              />{" "}
                              {/**/}
                            </td>{" "}
                            <td>
                              <input
                                type="number"
                                onkeypress="return event.charCode >= 48 && event.charCode <= 57"
                                className="form-control"
                              />{" "}
                              {/**/}
                            </td>
                          </tr>
                          <tr>
                            <td>
                              <input
                                type="text"
                                onkeypress="return (event.charCode >= 48 && event.charCode <= 57) || (event.charCode >= 65 && event.charCode <= 90) || (event.charCode >= 97 && event.charCode <= 122)"
                                className="form-control"
                              />{" "}
                              {/**/}
                            </td>{" "}
                            <td>
                              <input type="number" className="form-control" />{" "}
                              {/**/}
                            </td>
                          </tr>
                          <tr>
                            <td>
                              <input type="text" className="form-control" />{" "}
                              {/**/}
                            </td>{" "}
                            <td>
                              <input type="number" className="form-control" />{" "}
                              {/**/}
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>{" "}
                    <div className="text-right">
                      <button className="btn btn-primary btn-block">
                        Submit
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/**/}
          </div>
          <span tabIndex={0} />
        </div>
      </div>
      <div id="__BVID__26424___BV_modal_backdrop_" className="modal-backdrop" />
    </div>
  );
};

export default EditStake;
