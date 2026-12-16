import React, { useEffect, useRef, useState } from "react";

import NavOverflow from "bootstrap/js/dist/nav-overflow.js";
import Popover from "bootstrap/js/dist/popover.js";
import Tooltip from "bootstrap/js/dist/tooltip.js";

import { Avatar, AvatarGroup, Chip, Stepper } from "@dblimp/bs6";

import {
  BW_COLORS,
  Demo,
  GalleryIcon,
  GallerySection,
} from "./bootswatch-shared";

const TABS = [
  {
    id: "home",
    label: "Home",
    text: "Raw denim you probably haven't heard of them jean shorts Austin. Nesciunt tofu stumptown aliqua, retro synth master cleanse.",
  },
  {
    id: "profile",
    label: "Profile",
    text: "Food truck fixie locavore, accusamus mcsweeney's marfa nulla single-origin coffee squid. Exercitation +1 labore velit.",
  },
  {
    id: "disabled",
    label: "Disabled",
    disabled: true,
    text: "Etsy mixtape wayfarers, ethical wes anderson tofu before they sold out.",
  },
];

function TabsDemo() {
  const [active, setActive] = useState("home");
  return (
    <Demo>
      <ul className="nav nav-tabs" role="tablist">
        {TABS.map((tab) => (
          <li className="nav-item" role="presentation" key={tab.id}>
            <button
              type="button"
              role="tab"
              id={`bw-${tab.id}-tab`}
              className={`nav-link${active === tab.id ? " active" : ""}`}
              aria-selected={active === tab.id}
              aria-controls={`bw-${tab.id}`}
              disabled={tab.disabled}
              onClick={() => !tab.disabled && setActive(tab.id)}
            >
              {tab.label}
            </button>
          </li>
        ))}
      </ul>
      <div className="tab-content pt-4">
        {TABS.map((tab) => (
          <div
            key={tab.id}
            id={`bw-${tab.id}`}
            role="tabpanel"
            aria-labelledby={`bw-${tab.id}-tab`}
            className={`tab-pane fade${active === tab.id ? " show active" : ""}`}
            tabIndex={0}
          >
            <p className="mb-0">{tab.text}</p>
          </div>
        ))}
      </div>
    </Demo>
  );
}

function NavsSection() {
  const overflowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = overflowRef.current;
    if (!element) return;
    const navOverflow = new NavOverflow(element, { moreText: "More" });
    const onResize = () => navOverflow.update();
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      navOverflow.dispose();
    };
  }, []);

  return (
    <GallerySection id="navs" title="Navs">
      <div className="bw-grid-2">
        <div id="nav-tabs">
          <h3>Tabs</h3>
          <TabsDemo />
        </div>
        <div id="nav-pills">
          <h3>Pills</h3>
          <Demo>
            <ul className="nav nav-pills">
              <li className="nav-item">
                <a className="nav-link active" aria-current="page" href="#navs">
                  Active
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#nav-underline">
                  Link
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link disabled" aria-disabled="true" href="#">
                  Disabled
                </a>
              </li>
            </ul>
          </Demo>
          <Demo>
            <ul className="nav nav-pills nav-pills-vertical">
              <li className="nav-item">
                <a className="nav-link active" aria-current="page" href="#navs">
                  Active
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#nav-underline">
                  Link
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link disabled" aria-disabled="true" href="#">
                  Disabled
                </a>
              </li>
            </ul>
          </Demo>
        </div>
      </div>

      <div className="bw-grid-2">
        <div id="nav-breadcrumbs">
          <h3>Breadcrumbs</h3>
          <Demo>
            <nav aria-label="breadcrumb">
              <ol className="breadcrumb">
                <li className="breadcrumb-item" aria-current="page">
                  <a className="breadcrumb-link active" href="#navs">
                    Home
                  </a>
                </li>
              </ol>
            </nav>
            <nav aria-label="breadcrumb">
              <ol className="breadcrumb">
                <li className="breadcrumb-item">
                  <a className="breadcrumb-link" href="#navs">
                    Home
                  </a>
                </li>
                <li className="breadcrumb-divider" />
                <li className="breadcrumb-item" aria-current="page">
                  <a className="breadcrumb-link active" href="#navs">
                    Library
                  </a>
                </li>
              </ol>
            </nav>
            <nav aria-label="breadcrumb">
              <ol className="breadcrumb">
                <li className="breadcrumb-item">
                  <a className="breadcrumb-link" href="#navs">
                    Home
                  </a>
                </li>
                <li className="breadcrumb-divider" />
                <li className="breadcrumb-item">
                  <a className="breadcrumb-link" href="#navs">
                    Library
                  </a>
                </li>
                <li className="breadcrumb-divider" />
                <li className="breadcrumb-item" aria-current="page">
                  <a className="breadcrumb-link active" href="#navs">
                    Data
                  </a>
                </li>
              </ol>
            </nav>
          </Demo>
        </div>
        <div id="pagination">
          <h3>Pagination</h3>
          <Demo>
            {["", "pagination-lg", "pagination-sm"].map((size, index) => (
              <nav key={size || "default"} aria-label={`${index ? size : "Default"} pagination`}>
                <ul className={`pagination ${size}`.trim()}>
                  <li className="page-item disabled">
                    <a className="page-link" href="#pagination">
                      &laquo;
                    </a>
                  </li>
                  {["1", "2", "3", "4", "5"].map((page, pageIndex) => (
                    <li
                      key={page}
                      className={`page-item${pageIndex === 0 ? " active" : ""}`}
                    >
                      <a className="page-link" href="#pagination">
                        {page}
                      </a>
                    </li>
                  ))}
                  <li className="page-item">
                    <a className="page-link" href="#pagination">
                      &raquo;
                    </a>
                  </li>
                </ul>
              </nav>
            ))}
          </Demo>
        </div>
      </div>

      <div className="bw-grid-2">
        <div id="nav-underline">
          <h3>Underline</h3>
          <Demo>
            <ul className="nav nav-underline">
              <li className="nav-item">
                <a className="nav-link active" aria-current="page" href="#navs">
                  Active
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#navs">
                  Link
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#navs">
                  Link
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link disabled" aria-disabled="true" href="#">
                  Disabled
                </a>
              </li>
            </ul>
          </Demo>
        </div>
        <div id="nav-overflow">
          <h3>Overflow</h3>
          <Demo>
            <div className="nav-overflow" ref={overflowRef}>
              <ul className="nav nav-pills">
                {[
                  "Home",
                  "Dashboard",
                  "Products",
                  "Services",
                  "Analytics",
                  "Reports",
                  "Settings",
                  "Help",
                ].map((label, index) => (
                  <li className="nav-item" key={label}>
                    <a
                      className={`nav-link${index === 0 ? " active" : ""}`}
                      aria-current={index === 0 ? "page" : undefined}
                      href="#nav-overflow"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </Demo>
        </div>
      </div>

      <h3 id="stepper">Stepper</h3>
      <div className="bw-grid-2">
        <Demo>
          <Stepper
            name="bwStepperBasic"
            items={[
              { label: "Create account", active: true },
              { label: "Confirm email", active: true },
              { label: "Update profile" },
              { label: "Finish" },
            ]}
          />
        </Demo>
        <Demo>
          <Stepper
            name="bwStepperColors"
            items={[
              { label: "Create account", active: true, color: "accent" },
              { label: "Confirm email", active: true, color: "success" },
              { label: "Update profile", active: true, color: "danger" },
              { label: "Finish" },
            ]}
          />
        </Demo>
      </div>
    </GallerySection>
  );
}

function IndicatorsSection() {
  return (
    <GallerySection id="indicators" title="Indicators">
      <h3 id="alerts">Alerts</h3>
      <Demo>
        <div className="alert theme-warning" role="alert">
          <div>
            <h4 className="alert-heading mb-2">Warning!</h4>
            <p className="mb-0">
              Best check yo self, you&apos;re not looking too good. Nulla vitae elit
              libero, a pharetra augue. Praesent commodo cursus magna,{" "}
              <a href="#alerts" className="alert-link">
                vel scelerisque nisl consectetur et
              </a>
              .
            </p>
          </div>
          <button
            type="button"
            className="btn-close ms-auto"
            aria-label="Close"
          />
        </div>
      </Demo>
      <div className="bw-grid-3">
        {[
          ["danger", "Oh snap!", "Change a few things up and try submitting again."],
          ["success", "Well done!", "You successfully read this important alert message."],
          ["info", "Heads up!", "This alert needs your attention, but it's not super important."],
        ].map(([color, title, text]) => (
          <Demo key={color}>
            <div className={`alert theme-${color}`} role="alert">
              <div>
                <p className="mb-0">
                  <strong>{title}</strong>{" "}
                  <a href="#alerts" className="alert-link">
                    {text}
                  </a>
                  .
                </p>
              </div>
              <button
                type="button"
                className="btn-close ms-auto"
                aria-label="Close"
              />
            </div>
          </Demo>
        ))}
      </div>

      <h3 id="badges">Badges</h3>
      <Demo className="bw-row">
        {BW_COLORS.map((color) => (
          <span key={`badge-${color.id}`} className={`badge theme-${color.id}`}>
            {color.label}
          </span>
        ))}
      </Demo>
      <Demo className="bw-row">
        {BW_COLORS.map((color) => (
          <span
            key={`badge-subtle-${color.id}`}
            className={`badge badge-subtle theme-${color.id}`}
          >
            {color.label}
          </span>
        ))}
      </Demo>
      <Demo className="bw-row">
        {BW_COLORS.map((color) => (
          <span
            key={`badge-outline-${color.id}`}
            className={`badge badge-outline rounded-pill theme-${color.id}`}
          >
            {color.label}
          </span>
        ))}
      </Demo>

      <h3 id="chips">Chips</h3>
      <Demo className="bw-row">
        <Chip name="bwChipBasic" label="Basic chip" />
        <Chip name="bwChipIcon" label="With icon" icon="check" />
        <Chip name="bwChipDismiss" label="Dismissible" dismissible />
        <Chip name="bwChipAction" label="Action chip" action color="success" />
        <Chip name="bwChipLink" label="Link chip" href="#chips" color="danger" />
      </Demo>
      <Demo className="bw-row">
        {BW_COLORS.map((color) => (
          <Chip
            key={`chip-${color.id}`}
            name={`bwChipColor${color.label}`}
            label={color.label}
            color={color.id}
          />
        ))}
      </Demo>
      <Demo className="bw-row">
        {BW_COLORS.map((color) => (
          <Chip
            key={`chip-selected-${color.id}`}
            name={`bwChipSelected${color.label}`}
            label={color.label}
            color={color.id}
            selected
          />
        ))}
      </Demo>

      <h3 id="avatars">Avatars</h3>
      <Demo className="bw-row bw-row-lg">
        {BW_COLORS.map((color) => (
          <Avatar
            key={`avatar-${color.id}`}
            name={`bwAvatar${color.label}`}
            label={color.label.slice(0, 2).toUpperCase()}
            color={color.id}
          />
        ))}
      </Demo>
      <Demo className="bw-row bw-row-lg">
        {BW_COLORS.map((color) => (
          <Avatar
            key={`avatar-subtle-${color.id}`}
            name={`bwAvatarSubtle${color.label}`}
            label={color.label.slice(0, 2).toUpperCase()}
            color={color.id}
            subtle
          />
        ))}
      </Demo>
      <Demo className="bw-row bw-row-lg">
        <Avatar name="bwAvatarSm" label="SM" size="sm" color="primary" status="online" />
        <Avatar name="bwAvatarMd" label="MD" color="accent" status="busy" />
        <Avatar name="bwAvatarLg" label="LG" size="lg" color="success" status="away" />
        <AvatarGroup name="bwAvatarStack">
          <Avatar name="bwAvatarStack5" label="+5" color="secondary" />
          <Avatar name="bwAvatarStack2" label="EF" color="danger" />
          <Avatar name="bwAvatarStack1" label="CD" color="info" />
          <Avatar name="bwAvatarStack0" label="AB" color="primary" />
        </AvatarGroup>
      </Demo>

      <span id="progress" />
      <h3>Progress</h3>
      <Demo className="vstack gap-3">
        <div
          className="progress"
          role="progressbar"
          aria-label="Basic example"
          aria-valuenow={25}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div className="progress-bar" style={{ width: "25%" }} />
        </div>
        <div className="progress" role="progressbar" aria-label="Colored progress">
          <div className="progress-bar theme-success" style={{ width: "25%" }} />
          <div className="progress-bar theme-info" style={{ width: "25%" }} />
          <div className="progress-bar theme-warning" style={{ width: "25%" }} />
          <div className="progress-bar theme-danger" style={{ width: "25%" }} />
        </div>
        <div
          className="progress"
          role="progressbar"
          aria-label="Animated striped example"
          aria-valuenow={75}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className="progress-bar progress-bar-striped progress-bar-animated"
            style={{ width: "75%" }}
          />
        </div>
      </Demo>
    </GallerySection>
  );
}

function ContainersSection() {
  return (
    <GallerySection id="containers" title="Containers">
      <h3 id="list-groups">List groups</h3>
      <div className="bw-grid-3">
        <Demo>
          <ul className="list-group">
            {[
              ["Cras justo odio", "14"],
              ["Dapibus ac facilisis in", "2"],
              ["Morbi leo risus", "1"],
            ].map(([label, count]) => (
              <li
                key={label}
                className="list-group-item d-flex justify-content-between align-items-center"
              >
                {label}
                <span className="badge theme-primary rounded-pill">{count}</span>
              </li>
            ))}
          </ul>
        </Demo>
        <Demo>
          <div className="list-group">
            <a
              href="#list-groups"
              className="list-group-item list-group-item-action active"
              aria-current="true"
            >
              Cras justo odio
            </a>
            <a href="#list-groups" className="list-group-item list-group-item-action">
              Dapibus ac facilisis in
            </a>
            <a
              className="list-group-item list-group-item-action disabled"
              aria-disabled="true"
            >
              Morbi leo risus
            </a>
          </div>
        </Demo>
        <Demo>
          <div className="list-group">
            {[0, 1].map((index) => (
              <a
                key={index}
                href="#list-groups"
                className={`list-group-item list-group-item-action flex-column align-items-start${
                  index === 0 ? " active" : ""
                }`}
                aria-current={index === 0 ? "true" : undefined}
              >
                <div className="d-flex w-100 justify-content-between">
                  <h5 className="mb-1">List group item heading</h5>
                  <small>3 days ago</small>
                </div>
                <p className="mb-1">
                  Donec id elit non mi porta gravida at eget metus. Maecenas sed
                  diam eget risus varius blandit.
                </p>
                <small>Donec id elit non mi porta.</small>
              </a>
            ))}
          </div>
        </Demo>
      </div>

      <h3 id="cards">Cards</h3>
      <div className="bw-grid-4">
        {BW_COLORS.map((color) => (
          <Demo key={`card-${color.id}`}>
            <div className={`card theme-${color.id}`}>
              <div className="card-header">Header</div>
              <div className="card-body">
                <h4 className="card-title">{color.label} card title</h4>
                <p className="card-text mb-0">
                  Some quick example text to build on the card title and make up the
                  bulk of the card&apos;s content.
                </p>
              </div>
            </div>
          </Demo>
        ))}
      </div>
      <div className="bw-grid-3">
        <Demo>
          <div className="card">
            <h3 className="card-header">Card header</h3>
            <div className="card-body">
              <h5 className="card-title">Special title treatment</h5>
              <p className="card-text">
                With supporting text below as a natural lead-in to additional
                content.
              </p>
              <a href="#cards" className="btn-solid theme-primary">
                Go somewhere
              </a>
            </div>
          </div>
        </Demo>
        <Demo>
          <div className="card card-subtle">
            <div className="card-body">
              <h5 className="card-title">Subtle card</h5>
              <p className="card-text mb-0">
                A lighter card surface built from BS6 tokens.
              </p>
            </div>
          </div>
        </Demo>
        <Demo>
          <div className="card">
            <div className="card-body">
              <h5 className="card-title">Card with footer</h5>
              <p className="card-text">
                Uses header, body and footer slots.
              </p>
            </div>
            <div className="card-footer fg-3">Last updated 3 mins ago</div>
          </div>
        </Demo>
      </div>

      <h3 id="accordions">Accordions</h3>
      <Demo>
        <div className="accordion">
          {[1, 2, 3].map((item) => (
            <details
              key={item}
              className="accordion-item"
              open={item === 1}
            >
              <summary className="accordion-header">
                Accordion Item #{item}
                <GalleryIcon name="chevron" className="accordion-icon" />
              </summary>
              <div className="accordion-body">
                <strong>This is item {item}&apos;s accordion body.</strong> It uses
                the native BS6 <code>details</code>/<code>summary</code> pattern for
                the accordion behavior.
              </div>
            </details>
          ))}
        </div>
      </Demo>
    </GallerySection>
  );
}

function OverlaysSection() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const drawerRef = useRef<HTMLDialogElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const popovers = Array.from(
      popoverRef.current?.querySelectorAll<HTMLElement>(
        '[data-bs-toggle="popover"]'
      ) ?? []
    ).map((element) => Popover.getOrCreateInstance(element));
    const tooltips = Array.from(
      tooltipRef.current?.querySelectorAll<HTMLElement>(
        '[data-bs-toggle="tooltip"]'
      ) ?? []
    ).map((element) => Tooltip.getOrCreateInstance(element));
    return () => {
      popovers.forEach((instance) => instance.dispose());
      tooltips.forEach((instance) => instance.dispose());
    };
  }, []);

  return (
    <GallerySection id="dialogs" title="Dialogs & Drawers">
      <div className="bw-grid-2">
        <Demo>
          <h3 id="dialogs-heading">Dialogs</h3>
          <button
            type="button"
            className="btn-solid theme-primary"
            data-testid="bw-open-dialog"
            onClick={() => dialogRef.current?.showModal()}
          >
            Open dialog
          </button>
          <dialog
            ref={dialogRef}
            className="dialog"
            id="bwExampleDialog"
            aria-labelledby="bwExampleDialogLabel"
          >
            <div className="dialog-header">
              <h1 className="dialog-title" id="bwExampleDialogLabel">
                Dialog title
              </h1>
              <button
                type="button"
                className="btn-close"
                aria-label="Close"
                onClick={() => dialogRef.current?.close()}
              />
            </div>
            <div className="dialog-body">
              <p className="mb-0">Dialog body text goes here.</p>
            </div>
            <div className="dialog-footer">
              <button
                type="button"
                className="btn-solid theme-secondary"
                onClick={() => dialogRef.current?.close()}
              >
                Close
              </button>
              <button
                type="button"
                className="btn-solid theme-primary"
                onClick={() => dialogRef.current?.close()}
              >
                Save changes
              </button>
            </div>
          </dialog>
        </Demo>
        <Demo>
          <h3 id="drawers">Drawers</h3>
          <button
            type="button"
            className="btn-solid theme-primary"
            data-testid="bw-open-drawer"
            onClick={() => drawerRef.current?.showModal()}
          >
            Open drawer
          </button>
          <dialog
            ref={drawerRef}
            className="drawer drawer-start"
            id="bwDrawerExample"
            aria-labelledby="bwDrawerExampleLabel"
          >
            <div className="drawer-header">
              <h5 className="drawer-title" id="bwDrawerExampleLabel">
                Drawer
              </h5>
              <button
                type="button"
                className="btn-close"
                aria-label="Close"
                onClick={() => drawerRef.current?.close()}
              />
            </div>
            <div className="drawer-body">
              Content for the drawer goes here. You can place just about any
              Bootstrap component or custom element inside.
            </div>
          </dialog>
        </Demo>
      </div>

      <div className="bw-grid-2">
        <Demo>
          <h3 id="popovers">Popovers</h3>
          <div className="bw-row" ref={popoverRef}>
            {["left", "top", "bottom", "right"].map((placement) => (
              <button
                key={placement}
                type="button"
                className="btn-solid theme-secondary text-capitalize"
                data-bs-toggle="popover"
                data-bs-placement={placement}
                data-bs-title="Popover title"
                data-bs-content="Vivamus sagittis lacus vel augue laoreet rutrum faucibus."
              >
                {placement}
              </button>
            ))}
          </div>
        </Demo>
        <Demo>
          <h3 id="tooltips">Tooltips</h3>
          <div className="bw-row" ref={tooltipRef}>
            {["left", "top", "bottom", "right"].map((placement) => (
              <button
                key={placement}
                type="button"
                className="btn-solid theme-secondary text-capitalize"
                data-bs-toggle="tooltip"
                data-bs-placement={placement}
                data-bs-title={`Tooltip on ${placement}`}
              >
                {placement}
              </button>
            ))}
          </div>
        </Demo>
      </div>

      <Demo>
        <h3 id="toasts">Toasts</h3>
        <div className="toast show" role="alert" aria-live="assertive" aria-atomic="true">
          <div className="toast-header">
            <strong className="me-auto">DBLimp</strong>
            <small>11 mins ago</small>
            <button type="button" className="btn-close" aria-label="Close" />
          </div>
          <div className="toast-body">
            Hello, world! This is a Bootswatch 6 toast message.
          </div>
        </div>
      </Demo>
    </GallerySection>
  );
}

export default function SectionsB() {
  return (
    <>
      <NavsSection />
      <IndicatorsSection />
      <ContainersSection />
      <OverlaysSection />
    </>
  );
}
