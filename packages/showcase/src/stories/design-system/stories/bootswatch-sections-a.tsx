import React from "react";

import {
  ComboboxField,
  DatepickerField,
  OTPInputField,
  PasswordStrengthField,
} from "@dblimp/bs6";

import {
  BW_COLORS,
  Demo,
  GalleryIcon,
  GallerySection,
} from "./bootswatch-shared";

const LANGUAGES = [
  { value: "en", label: "English" },
  { value: "fr", label: "French" },
  { value: "de", label: "German" },
  { value: "ja", label: "Japanese" },
];

const INTERESTS = [
  { value: "design", label: "Design" },
  { value: "music", label: "Music" },
  { value: "engineering", label: "Engineering" },
  { value: "sports", label: "Sports" },
];

function NavbarsSection() {
  return (
    <GallerySection id="navbars" title="Navbars">
      <Demo>
        <nav className="navbar bg-primary" data-bs-theme="dark">
          <div className="container-fluid">
            <a className="navbar-brand" href="#top">
              Bootswatch · DBLimp
            </a>
            <div className="d-flex flex-wrap align-items-center gap-2">
              <ul className="nav navbar-nav flex-row gap-1">
                <li className="nav-item">
                  <a className="nav-link active" aria-current="page" href="#navbars">
                    Home
                  </a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="#forms">
                    Forms
                  </a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="#chips">
                    Chips
                  </a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="#avatars">
                    Avatars
                  </a>
                </li>
              </ul>
              <form
                className="hstack gap-2"
                role="search"
                onSubmit={(event) => event.preventDefault()}
              >
                <input
                  className="form-control form-control-sm"
                  type="search"
                  placeholder="Search"
                  aria-label="Search"
                  data-bs-theme="light"
                />
                <button className="btn-solid theme-secondary btn-sm" type="submit">
                  Search
                </button>
              </form>
            </div>
          </div>
        </nav>
      </Demo>
      <Demo>
        <nav className="navbar bg-2" data-bs-theme="light">
          <div className="container-fluid">
            <a className="navbar-brand" href="#top">
              Navbar · Surface
            </a>
            <ul className="nav navbar-nav flex-row gap-2">
              <li className="nav-item">
                <a className="nav-link active" href="#navbars">
                  Overview
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#buttons">
                  Buttons
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link disabled" aria-disabled="true" href="#">
                  Disabled
                </a>
              </li>
            </ul>
          </div>
        </nav>
      </Demo>
    </GallerySection>
  );
}

function ButtonsSection() {
  return (
    <GallerySection id="buttons" title="Buttons">
      <Demo className="bw-row">
        {BW_COLORS.map((color) => (
          <button
            key={`solid-${color.id}`}
            type="button"
            className={`btn-solid theme-${color.id}`}
          >
            {color.label}
          </button>
        ))}
        <button type="button" className="btn-link">
          Link
        </button>
      </Demo>
      <Demo className="bw-row">
        {BW_COLORS.map((color) => (
          <button
            key={`solid-disabled-${color.id}`}
            type="button"
            className={`btn-solid theme-${color.id}`}
            disabled
          >
            {color.label}
          </button>
        ))}
        <button type="button" className="btn-link" disabled>
          Link
        </button>
      </Demo>
      <Demo className="bw-row">
        {BW_COLORS.map((color) => (
          <button
            key={`outline-${color.id}`}
            type="button"
            className={`btn-outline theme-${color.id}`}
          >
            {color.label}
          </button>
        ))}
      </Demo>
      <div className="bw-grid-2">
        <Demo className="bw-stack">
          <div className="bw-row">
            <button type="button" className="btn-solid theme-primary btn-lg">
              Large button
            </button>
            <button type="button" className="btn-solid theme-secondary btn-sm">
              Small button
            </button>
            <button type="button" className="btn-icon btn-outline theme-primary" aria-label="Search">
              <GalleryIcon name="search" />
            </button>
          </div>
          <div className="d-grid gap-2">
            <button type="button" className="btn-solid theme-primary btn-lg">
              Block button
            </button>
            <button type="button" className="btn-outline theme-secondary btn-lg">
              Block outline
            </button>
          </div>
        </Demo>
        <Demo className="bw-stack">
          <div className="btn-group" role="group" aria-label="Checkbox toggle group">
            <label className="btn-check btn-solid theme-primary">
              <input type="checkbox" defaultChecked /> Checkbox 1
            </label>
            <label className="btn-check btn-solid theme-primary">
              <input type="checkbox" /> Checkbox 2
            </label>
            <label className="btn-check btn-solid theme-primary">
              <input type="checkbox" /> Checkbox 3
            </label>
          </div>
          <div className="btn-group" role="group" aria-label="Radio toggle group">
            <label className="btn-check btn-outline theme-primary">
              <input type="radio" name="bw-btn-radio" defaultChecked /> Radio 1
            </label>
            <label className="btn-check btn-outline theme-primary">
              <input type="radio" name="bw-btn-radio" /> Radio 2
            </label>
            <label className="btn-check btn-outline theme-primary">
              <input type="radio" name="bw-btn-radio" /> Radio 3
            </label>
          </div>
        </Demo>
      </div>
    </GallerySection>
  );
}

function TypographySection() {
  return (
    <GallerySection id="typography" title="Typography">
      <div className="bw-grid-3">
        <Demo>
          <h1>Heading 1</h1>
          <h2>Heading 2</h2>
          <h3>Heading 3</h3>
          <h4>Heading 4</h4>
          <h5>Heading 5</h5>
          <h6>Heading 6</h6>
          <h3>
            Heading <small className="fg-3">with muted text</small>
          </h3>
          <p className="fs-lg fw-light">
            Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor.
          </p>
        </Demo>
        <Demo>
          <h2>Example body text</h2>
          <p>
            Nullam quis risus eget <a href="#typography">urna mollis ornare</a> vel
            eu leo. Cum sociis natoque penatibus et magnis dis parturient montes,
            nascetur ridiculus mus.
          </p>
          <p>
            <small>This line of text is meant to be treated as fine print.</small>
          </p>
          <p>
            The following is <strong>rendered as bold text</strong>.
          </p>
          <p>
            The following is <em>rendered as italicized text</em>.
          </p>
          <p>
            An abbreviation of the word attribute is <abbr title="attribute">attr</abbr>.
          </p>
          <p>
            You can use the mark tag to <mark>highlight</mark> text.
          </p>
        </Demo>
        <Demo>
          <h2>Emphasis classes</h2>
          <p className="fg-3">.fg-3 (muted)</p>
          {BW_COLORS.map((color) => (
            <p key={color.id} className={`fg-${color.id}`}>
              .fg-{color.id}
            </p>
          ))}
          <p className="fg-emphasis-primary">.fg-emphasis-primary</p>
        </Demo>
      </div>
      <h3>Blockquotes</h3>
      <div className="bw-grid-3">
        {[
          ["", "left"],
          ["text-center", "center"],
          ["text-end", "end"],
        ].map(([alignClass]) => (
          <Demo key={alignClass || "left"}>
            <figure className={`blockquote ${alignClass}`.trim()}>
              <blockquote>
                <p>A well-known quote, contained in a blockquote element.</p>
              </blockquote>
              <figcaption className="blockquote-footer">
                Someone famous in <cite title="Source Title">Source Title</cite>
              </figcaption>
            </figure>
          </Demo>
        ))}
      </div>
    </GallerySection>
  );
}

function TablesSection() {
  return (
    <GallerySection id="tables" title="Tables">
      <Demo>
        <div className="table-responsive">
          <table className="table table-hover">
            <thead>
              <tr>
                <th scope="col">Type</th>
                <th scope="col">Column heading</th>
                <th scope="col">Column heading</th>
                <th scope="col">Column heading</th>
              </tr>
            </thead>
            <tbody>
              <tr className="table-active">
                <th scope="row">Active</th>
                <td>Column content</td>
                <td>Column content</td>
                <td>Column content</td>
              </tr>
              <tr>
                <th scope="row">Default</th>
                <td>Column content</td>
                <td>Column content</td>
                <td>Column content</td>
              </tr>
              {BW_COLORS.map((color) => (
                <tr key={color.id} className={`theme-${color.id}`}>
                  <th scope="row">{color.label}</th>
                  <td>Column content</td>
                  <td>Column content</td>
                  <td>Column content</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Demo>
      <Demo>
        <div className="table-responsive">
          <table className="table table-striped">
            <thead>
              <tr>
                <th scope="col">#</th>
                <th scope="col">First</th>
                <th scope="col">Last</th>
                <th scope="col">Handle</th>
              </tr>
            </thead>
            <tbody>
              {[
                [1, "Mark", "Otto", "@mdo"],
                [2, "Jacob", "Thornton", "@fat"],
                [3, "John", "Doe", "@social"],
              ].map(([id, first, last, handle]) => (
                <tr key={String(id)}>
                  <th scope="row">{id}</th>
                  <td>{first}</td>
                  <td>{last}</td>
                  <td>{handle}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Demo>
    </GallerySection>
  );
}

function FormsSection() {
  return (
    <GallerySection id="forms" title="Forms">
      <div className="bw-grid-2">
        <Demo>
          <form className="vstack gap-4" onSubmit={(event) => event.preventDefault()}>
            <div className="form-field">
              <label className="form-label" htmlFor="bwFormEmail">
                Email address
              </label>
              <input
                type="email"
                className="form-control"
                id="bwFormEmail"
                placeholder="Enter email"
                aria-describedby="bwEmailHelp"
              />
              <div id="bwEmailHelp" className="form-text">
                We&apos;ll never share your email with anyone else.
              </div>
            </div>
            <div className="form-field">
              <label className="form-label" htmlFor="bwFormPassword">
                Password
              </label>
              <input
                type="password"
                className="form-control"
                id="bwFormPassword"
                placeholder="Password"
                autoComplete="off"
              />
            </div>
            <div className="form-field">
              <label className="form-label" htmlFor="bwFormSelect">
                Example select
              </label>
              <select className="form-control" id="bwFormSelect" defaultValue="3">
                {["1", "2", "3", "4", "5"].map((value) => (
                  <option key={value} value={value}>
                    {value}
                  </option>
                ))}
              </select>
            </div>
            <div className="form-field">
              <label className="form-label" htmlFor="bwFormTextarea">
                Example textarea
              </label>
              <textarea className="form-control" id="bwFormTextarea" rows={3} />
            </div>
            <div className="form-field">
              <label className="form-label" htmlFor="bwFormFile">
                Default file input
              </label>
              <input className="form-control" type="file" id="bwFormFile" />
            </div>
          </form>
        </Demo>
        <Demo className="bw-stack">
          <div className="form-field">
            <span className="form-label">Floating labels</span>
            <div className="form-floating">
              <label htmlFor="bwFloatingInput">Email address</label>
              <input
                className="form-control"
                id="bwFloatingInput"
                placeholder="name@example.com"
              />
            </div>
            <div className="form-floating">
              <label htmlFor="bwFloatingPassword">Password</label>
              <input
                type="password"
                className="form-control"
                id="bwFloatingPassword"
                placeholder="Password"
                autoComplete="off"
              />
            </div>
          </div>
          <fieldset className="form-field">
            <legend className="form-label">Checkboxes</legend>
            <div className="form-field">
              <input type="checkbox" className="check" id="bwCheckDefault" defaultChecked />
              <label htmlFor="bwCheckDefault">Checked checkbox</label>
            </div>
            <div className="form-field">
              <input type="checkbox" className="check" id="bwCheckUnchecked" />
              <label htmlFor="bwCheckUnchecked">Default checkbox</label>
            </div>
          </fieldset>
          <fieldset className="form-field">
            <legend className="form-label">Radio buttons</legend>
            <div className="form-field">
              <input
                type="radio"
                className="radio"
                name="bw-radio"
                id="bwRadio1"
                defaultChecked
              />
              <label htmlFor="bwRadio1">Option one is this and that</label>
            </div>
            <div className="form-field">
              <input type="radio" className="radio" name="bw-radio" id="bwRadio2" />
              <label htmlFor="bwRadio2">Option two can be something else</label>
            </div>
          </fieldset>
          <fieldset className="form-field">
            <legend className="form-label">Switches</legend>
            <div className="form-field">
              <div className="switch">
                <input
                  type="checkbox"
                  id="bwSwitchDefault"
                  role="switch"
                  defaultChecked
                />
              </div>
              <label htmlFor="bwSwitchDefault">Checked switch checkbox input</label>
            </div>
            <div className="form-field">
              <div className="switch">
                <input type="checkbox" id="bwSwitchUnchecked" role="switch" />
              </div>
              <label htmlFor="bwSwitchUnchecked">Default switch checkbox input</label>
            </div>
          </fieldset>
          <div className="form-field">
            <label className="form-label" htmlFor="bwRange">
              Example range
            </label>
            <div className="form-range">
              <input
                type="range"
                className="form-range-input"
                id="bwRange"
                min={0}
                max={100}
                defaultValue={40}
              />
            </div>
          </div>
          <div className="input-group">
            <span className="input-group-text">@</span>
            <input className="form-control" placeholder="Username" aria-label="Username" />
          </div>
        </Demo>
      </div>

      <h3 id="forms-combobox">Comboboxes</h3>
      <div className="bw-grid-2">
        <ComboboxField
          name="bwLanguage"
          label="Language"
          placeholder="Choose a language"
          options={LANGUAGES}
        />
        <ComboboxField
          name="bwInterests"
          label="Interests"
          multiple
          placeholder="Add an interest"
          options={INTERESTS}
          default={["design", "engineering"]}
        />
      </div>

      <h3 id="forms-adorn">Form adorns</h3>
      <Demo className="vstack gap-3">
        <label className="form-control form-adorn">
          <span className="form-adorn-icon" aria-hidden="true">
            <GalleryIcon name="search" />
          </span>
          <input
            type="search"
            className="form-ghost"
            placeholder="Search..."
            aria-label="Search"
          />
        </label>
        <label className="form-control form-adorn form-adorn-end">
          <span className="form-adorn-icon" aria-hidden="true">
            <GalleryIcon name="mail" />
          </span>
          <input
            type="email"
            className="form-ghost"
            placeholder="you@example.com"
            aria-label="Email"
          />
        </label>
        <label className="form-control form-adorn">
          <span className="form-adorn-text">https://</span>
          <input
            type="text"
            className="form-ghost"
            placeholder="example.com"
            aria-label="Website"
          />
        </label>
      </Demo>

      <h3 id="forms-datepicker">Datepickers</h3>
      <div className="bw-grid-2">
        <DatepickerField
          name="bwDepartureDate"
          label="Departure date"
          placeholder="Choose a date…"
          toggleLabel="Choose departure date"
        />
        <DatepickerField
          name="bwTripDates"
          label="Trip dates"
          selectionMode="multiple-ranged"
          placeholder="Choose a date range…"
          toggleLabel="Choose trip dates"
        />
      </div>

      <h3 id="forms-otp">OTP inputs</h3>
      <div className="bw-grid-2">
        <OTPInputField
          name="bwOtp"
          label="Verification code"
          length={6}
          placeholder="••••••"
        />
        <OTPInputField
          name="bwOtpGrouped"
          label="Verification code with separator"
          length={6}
          groups={[3, 3]}
          connected
          separator="·"
        />
      </div>

      <h3 id="forms-strength">Password strength</h3>
      <div className="bw-grid-2">
        <PasswordStrengthField
          name="bwPasswordStrength"
          label="Password"
          placeholder="Enter password"
        />
        <Demo className="vstack gap-3 fg-3">
          {["weak", "fair", "good", "strong"].map((level) => (
            <div key={level}>
              <small className="text-capitalize">{level}</small>
              <div className="strength-bar" data-bs-strength={level} />
            </div>
          ))}
        </Demo>
      </div>
    </GallerySection>
  );
}

export default function SectionsA() {
  return (
    <>
      <NavbarsSection />
      <ButtonsSection />
      <TypographySection />
      <TablesSection />
      <FormsSection />
    </>
  );
}
