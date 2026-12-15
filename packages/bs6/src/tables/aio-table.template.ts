import type { ComponentTemplateSchema } from "@dblimp/core";

const name = (section: string) => ["$props/name", section];

const gridStyle = {
  marginLeft: "calc(-1 * var(--bs-card-spacer-x, 0px) + 1px)",
  marginRight: "calc(-1 * var(--bs-card-spacer-x, 0px) + 1px)",
  paddingLeft: "calc(var(--bs-card-spacer-x, 0px) - 1px)",
  paddingRight: "calc(var(--bs-card-spacer-x, 0px) - 1px)",
};

/**
 * Schema-first port of Kreditor's `aio-table.json`.
 *
 * Differences from the original template:
 * - Bootstrap 6 responsive grid classes (`md:col-4`) and token fallbacks.
 * - The column selector uses a native `<details>` dropdown wrapping
 *   `CheckboxField` because the bs6 `DropdownButtonContainer` only renders
 *   menu arrays, not arbitrary panel content.
 * - Explicit loading/error/empty status sections replace the legacy
 *   footer-icon checker, and all interactive children emit canonical events.
 */
export const aioTableTemplate: ComponentTemplateSchema = {
  view: {
    gridTableHeadControls: {
      name: name("gridTableHeadControls"),
      component: "GridContainer",
      tag: "div",
      wrapper: false,
      // Prevents JsonRenderComponent from appending children a second time;
      // GridContainer already wraps `props.children` through its row mutation.
      childrenIn: "dbl-grid-children",
      classes: "bg-body-tertiary rounded-top py-2",
      style: gridStyle,
      rowClasses: "row g-2 align-items-center justify-content-between",
      colClasses: "col-12 md:col-4",
      content: {
        leftHeaderTable: {
          name: name("leftHeaderTable"),
          tag: "section",
          classes:
            "d-flex flex-wrap align-items-center gap-2 justify-content-start",
          content: {
            refresh: {
              name: name("refresh"),
              component: "Action",
              wrapper: false,
              icon: "loop",
              classes: "btn-sm btn-link",
              _props: { title: "Refrescar", "aria-label": "Refrescar" },
            },
            sizePagination: {
              name: name("sizePagination"),
              component: "SelectField",
              wrapper: false,
              inline: true,
              label: "Mostrar",
              options: [],
              _propsControl: { "aria-label": "Registros por página" },
            },
            leftHeaderSlot: {
              name: name("leftHeaderSlot"),
              tag: "div",
              classes: "d-flex flex-wrap align-items-center gap-2",
              content: "$props/leftHeaderTable",
            },
          },
        },
        centerHeaderTable: {
          name: name("centerHeaderTable"),
          tag: "section",
          classes:
            "d-flex flex-wrap align-items-center gap-2 justify-content-center",
          content: {
            centerHeaderSlot: {
              name: name("centerHeaderSlot"),
              tag: "div",
              classes: "d-flex flex-wrap align-items-center gap-2",
              content: "$props/centerHeaderTable",
            },
          },
        },
        rightHeaderTable: {
          name: name("rightHeaderTable"),
          tag: "section",
          classes:
            "d-flex flex-wrap align-items-center gap-2 justify-content-end",
          content: {
            rightHeaderSlot: {
              name: name("rightHeaderSlot"),
              tag: "div",
              classes: "d-flex flex-wrap align-items-center gap-2",
              content: "$props/rightHeaderTable",
            },
            showColumnsSelector: {
              name: name("showColumnsSelector"),
              tag: "details",
              classes: "dropdown dbl-table-columns-selector",
              content: {
                columnsSelectorSummary: {
                  name: name("columnsSelectorSummary"),
                  tag: "summary",
                  classes: "btn btn-sm btn-outline theme-secondary",
                  content: "Columnas",
                },
                columnsSelector: {
                  name: name("columnsSelector"),
                  component: "CheckboxField",
                  wrapper: false,
                  inline: false,
                  classes: "p-2 bg-body border rounded shadow-sm",
                  options: [],
                  value: [],
                },
              },
            },
          },
        },
      },
    },
    scrollXTable: {
      name: name("scrollXTable"),
      component: "ScrollContainer",
      tag: "div",
      wrapper: false,
      fullWidth: true,
      scrollBarMode: "external",
      scrollBarOrientation: "horizontal",
      classes: "dbl-table-scroll overflow-auto",
      style: {
        marginLeft: "calc(-1 * var(--bs-card-spacer-x, 0px) + 1px)",
        marginRight: "calc(-1 * var(--bs-card-spacer-x, 0px) + 1px)",
      },
      content: {
        theTable: {
          name: name("theTable"),
          component: "Table",
          tag: "div",
          wrapper: false,
          headerClasses: "table-dark",
          tableClasses: "bg-white mb-0",
          orderActiveClasses: "text-success",
          columns: [],
          data: [],
        },
        statusLoading: {
          name: name("statusLoading"),
          tag: "div",
          classes:
            "alert alert-info d-flex align-items-center gap-2 my-2 mx-2",
          content: {
            loadingSpinner: {
              name: name("loadingSpinner"),
              component: "Icons",
              icon: "spinner",
              classes: "spinner",
            },
            loadingText: {
              name: name("loadingText"),
              tag: "span",
              content: "Cargando...",
            },
          },
        },
        statusError: {
          name: name("statusError"),
          tag: "div",
          classes:
            "alert alert-danger d-flex align-items-center justify-content-between gap-2 my-2 mx-2",
          content: {
            errorMessage: {
              name: name("errorMessage"),
              tag: "span",
              classes: "flex-grow-1",
            },
            retry: {
              name: name("retry"),
              component: "Action",
              wrapper: false,
              icon: "loop",
              classes: "btn btn-sm btn-solid theme-danger",
              _props: { title: "Reintentar", "aria-label": "Reintentar" },
            },
          },
        },
        statusEmpty: {
          name: name("statusEmpty"),
          tag: "div",
          classes: "text-center text-body-secondary p-4",
          content: {
            emptyIcon: {
              name: name("emptyIcon"),
              component: "Icons",
              icon: "circle-info",
              inline: false,
              width: "6rem",
              classes: "text-primary m-auto p-3",
            },
            emptyText: {
              name: name("emptyText"),
              tag: "p",
              classes: "mb-0",
              content: "Sin registros",
            },
          },
        },
      },
    },
    gridTableFooterControls: {
      name: name("gridTableFooterControls"),
      component: "GridContainer",
      tag: "div",
      wrapper: false,
      childrenIn: "dbl-grid-children",
      classes: "sticky-bottom bg-body-tertiary rounded-bottom py-2 mb-3",
      style: gridStyle,
      rowClasses: "row g-2 align-items-center justify-content-between",
      colClasses: "col-12 md:col-4",
      content: {
        leftFooterTable: {
          name: name("leftFooterTable"),
          tag: "section",
          classes:
            "d-flex flex-wrap align-items-center gap-2 justify-content-start",
          content: "$props/leftFooterTable",
        },
        centerFooterTable: {
          name: name("centerFooterTable"),
          tag: "section",
          classes:
            "text-center d-flex flex-column align-items-center justify-content-center gap-2",
          content: {
            pagination: {
              name: name("pagination"),
              component: "PaginationField",
              wrapper: false,
              paginationClasses: "border border-secondary rounded mb-0",
              total: 1,
              value: 1,
            },
            centerFooterSlot: {
              name: name("centerFooterSlot"),
              tag: "div",
              classes: "d-flex flex-wrap align-items-center justify-content-center gap-2",
              content: "$props/centerFooterTable",
            },
          },
        },
        rightFooterTable: {
          name: name("rightFooterTable"),
          tag: "section",
          classes:
            "d-flex flex-wrap align-items-center gap-2 justify-content-end",
          content: "$props/rightFooterTable",
        },
      },
    },
  },
  definitions: {},
};

export default aioTableTemplate;
