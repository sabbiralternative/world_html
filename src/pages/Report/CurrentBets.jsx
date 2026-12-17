const CurrentBets = () => {
  return (
    <div className="center-main-content report-container">
      <div className="news-box d-none-desktop">
        <div className="news-bar d-none-desktop">
          <div className="marquee-wrapper">
            <div
              className="marquee-content no-marquee"
              style={{ animationDuration: "0s" }}
            >
              Play our new Matka Market Casino game and enjoy live draws,
              instant updates, real-time results, and win big.
            </div>
          </div>
          <div className="news-title">
            <img src="https://cdn.926assets.com/wver/v242/static/front/img/icons/speaker.svg" />
          </div>
        </div>
      </div>
      <div className="upcoming-fixure d-none-desktop">
        <div className="fixure-title">Upcoming Fixtures</div>
        <div className="fixure-box-container">
          <div
            id="carousel2"
            data-ride="carousel"
            data-interval={3000}
            className="carousel vert slide"
          ></div>
        </div>
      </div>
      <div className="report-box">
        <div className="report-title">
          <div className="report-name">Current Bets</div>
          <div className="report-search search-box">
            <div className="form-group mb-0">
              <input
                type="text"
                placeholder="Search"
                className="form-control"
              />
              <img
                src="https://cdn.926assets.com/wver/v242/static/front/img/search.svg"
                className="search-icon"
              />
            </div>
          </div>
        </div>
        <div className="casino-report-tabs">
          <ul className="nav nav-tabs">
            <li className="nav-item">
              <a
                data-toggle="tab"
                href="javascript:void(0)"
                className="nav-link active"
              >
                Sports
              </a>
            </li>
            <li className="nav-item">
              <a
                data-toggle="tab"
                href="javascript:void(0)"
                className="nav-link"
              >
                Casino
              </a>
            </li>
          </ul>
        </div>
        <div className="report-form">
          <div className="custom-control custom-radio custom-control-inline">
            <input
              type="radio"
              id="customRadio"
              name="example"
              defaultValue="matchbet"
              className="custom-control-input"
            />
            <label htmlFor="customRadio" className="custom-control-label">
              Matched
            </label>
          </div>

          <div className="custom-control custom-radio custom-control-inline">
            <input
              type="radio"
              id="customRadio2"
              name="example"
              defaultValue="deletebet"
              className="custom-control-input"
            />
            <label htmlFor="customRadio2" className="custom-control-label">
              Deleted
            </label>
          </div>
        </div>
        <div className="report-page-count">
          <div className="form-group mb-0">
            <label>Show</label>
            <select className="form-control">
              <option value={10}>10</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
              <option value={100}>100</option>
              <option value={200}>200</option>
              <option value={300}>300</option>
              <option value={400}>400</option>
              <option value={500}>500</option>
            </select>
            <label>Entries</label>
          </div>
          <div className="bet-types-container">
            <div className="custom-control custom-radio custom-control-inline">
              <input
                type="radio"
                id="soda-all"
                name="betType"
                defaultValue="all"
                className="custom-control-input"
              />
              <label htmlFor="soda-all" className="custom-control-label">
                All
              </label>
            </div>
            <div className="custom-control custom-radio custom-control-inline">
              <input
                type="radio"
                id="soda-back"
                name="betType"
                defaultValue="back"
                className="custom-control-input"
              />
              <label htmlFor="soda-back" className="custom-control-label">
                Back
              </label>
            </div>
            <div className="custom-control custom-radio custom-control-inline">
              <input
                type="radio"
                id="soda-lay"
                name="betType"
                defaultValue="lay"
                className="custom-control-input"
              />
              <label htmlFor="soda-lay" className="custom-control-label">
                Lay
              </label>
            </div>
          </div>
          <div className="custom-control-inline">
            <div>
              Total Bets:
              <span className="mr-2">0</span>
              Total Amount:
              <span>0</span>
            </div>
          </div>
          <div className="file-icons">
            <div>
              <i className="fas fa-file-pdf disabled" />
            </div>
            <div id="export_1797496114865">
              <i className="fas fa-file-excel disabled" />
            </div>
          </div>
        </div>
        <div className="report-table current-bets table-responsive">
          <table className="table table-hover">
            <thead>
              <tr>
                <th className="bet-sport">Sports</th>
                <th className="bet-event-name">Event Name</th>
                <th className="bet-nation">Market Name</th>
                <th className="bet-market-name">Nation</th>
                <th className="text-right bet-user-rate">User Rate</th>
                <th className="text-right bet-amount">Amount</th>
                <th className="bet-date">Place Date</th>
                <th className="text-right bet-user-rate">Action</th>
              </tr>
            </thead>
            <tbody>
              <tr className="no-record">
                <td colSpan={8}>no records found</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default CurrentBets;
