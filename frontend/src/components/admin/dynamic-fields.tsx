import { defaultFromFields, type FieldDef } from "@/lib/content-schemas";
import { ImagePickerField } from "./image-picker-field";

/** Plain-language names for fields whose key is not self-explanatory. */
const FIELD_LABELS: Record<string, string> = {
  delayMs: "Show popup after (milliseconds, 1000 = 1 second)",
  enabled: "Show this on the website",
  heading: "Heading",
  faqHeading: "Heading above the questions",
  faqs: "Questions and answers",
  nameLabel: "Name field label",
  emailLabel: "Email field label",
  phoneLabel: "Phone field label",
  messageLabel: "Message field label",
  button: "Button text",
  ctaLabel: "Button text",
  ctaHref: "Button links to (page address)",
  processCtaLabel: "Button text under the steps",
  badgeNumber: "Number on the floating card",
  badgeLabel: "Text on the floating card",
  points: "Short selling points",
  paragraphs: "Paragraphs",
  servicesHeading: "Section heading",
  modelsHeading: "Section heading",
  processHeading: "Section heading",
  industriesHeading: "Section heading",
  clientsHeading: "Section heading",
  numbersHeading: "Section heading",
  testimonialsHeading: "Section heading",
  comparisonHeading: "Section heading",
  purposeHeading: "Section heading",
  valuesHeading: "Section heading",
  comparisonUs: "What INDB offers",
  comparisonThem: "What others do",
  finaleText: "Text above the big logo",
  hoverHint: "Small text on the flip cards",
  heroTitle: "Banner title",
  introLabel: "Small label above heading",
  introHeading: "Intro heading",
  introText: "Intro paragraph",
  introButton: "Intro button text",
  tags: "Floating tags on the photo",
  facts: "Three numbers",
  services: "Items",
  pageBannerImage: "Banner photo behind page titles",
  aboutImageBack: "Home about block: large photo",
  aboutImageTop: "Home about block: small photo",
  aboutPageImageBack: "About page: large photo",
  aboutPageImageTop: "About page: small photo",
  ghost: "Big faded word behind the heading",
  linkLabel: "Button text",
  eyebrow: "Small line above heading",
  nav: "Menu links",
  footerLinks: "Footer links",
  socials: "Social links",
  keywords: "Keywords (comma separated)",
  contactInfo: "Contact details",
  serviceOptions: "Service dropdown options",
  budgetOptions: "Budget dropdown options",
};

function formatKeyLabel(key: string): string {
  if (FIELD_LABELS[key]) return FIELD_LABELS[key];
  return key
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/[_-]+/g, " ")
    .replace(/^\w/, (c) => c.toUpperCase());
}

function StringListField({
  label,
  value,
  placeholder,
  onChange,
}: {
  label: string;
  value: string[];
  placeholder?: string;
  onChange: (next: string[]) => void;
}) {
  const items = value.length ? value : [];
  return (
    <div className="admin-fieldset">
      <div className="admin-fieldset-head">
        <span>{label}</span>
        <button
          type="button"
          className="admin-mini-btn"
          onClick={() => onChange([...items, ""])}
        >
          + Add line
        </button>
      </div>
      <div className="admin-list-rows">
        {items.map((entry, index) => (
          <div className="admin-inline-row" key={index}>
            <input
              type="text"
              value={entry}
              placeholder={placeholder}
              onChange={(event) => {
                const copy = [...items];
                copy[index] = event.target.value;
                onChange(copy);
              }}
            />
            <button
              type="button"
              className="admin-icon-remove"
              onClick={() => onChange(items.filter((_, i) => i !== index))}
              aria-label={`Remove ${label} item ${index + 1}`}
            >
              ×
            </button>
          </div>
        ))}
        {!items.length && (
          <p className="admin-field-empty">No items yet. Click “+ Add line”.</p>
        )}
      </div>
    </div>
  );
}

function ColumnsField({
  label,
  value,
  columnCount = 2,
  onChange,
}: {
  label: string;
  value: string[][];
  columnCount?: number;
  onChange: (next: string[][]) => void;
}) {
  const cols = Array.from({ length: Math.max(columnCount, value.length) }, (_, idx) =>
    Array.isArray(value[idx]) ? value[idx] : [],
  );

  return (
    <div className="admin-fieldset">
      <div className="admin-fieldset-head">
        <span>{label}</span>
      </div>
      <div className="admin-columns-grid">
        {cols.map((col, colIndex) => (
          <StringListField
            key={colIndex}
            label={`Column ${colIndex + 1}`}
            value={col}
            onChange={(nextCol) => {
              const copy = [...cols];
              copy[colIndex] = nextCol;
              onChange(copy);
            }}
          />
        ))}
      </div>
    </div>
  );
}

export function SchemaFields({
  fields,
  value,
  onChange,
}: {
  fields: FieldDef[];
  value: Record<string, unknown>;
  onChange: (next: Record<string, unknown>) => void;
}) {
  function setKey(key: string, nextVal: unknown) {
    onChange({ ...value, [key]: nextVal });
  }

  return (
    <div className="admin-fields-stack">
      {fields.map((field) => {
        const raw = value[field.key];

        if (field.type === "text") {
          return (
            <label key={field.key}>
              {field.label}
              <input
                type="text"
                value={typeof raw === "string" ? raw : String(raw ?? "")}
                placeholder={field.placeholder}
                onChange={(event) => setKey(field.key, event.target.value)}
              />
            </label>
          );
        }

        if (field.type === "image") {
          const url = typeof raw === "string" ? raw : "";
          return (
            <ImagePickerField
              key={field.key}
              label={field.label}
              value={url}
              placeholder={field.placeholder}
              onChange={(nextUrl) => setKey(field.key, nextUrl)}
            />
          );
        }

        if (field.type === "textarea") {
          return (
            <label key={field.key}>
              {field.label}
              <textarea
                rows={4}
                value={typeof raw === "string" ? raw : String(raw ?? "")}
                placeholder={field.placeholder}
                onChange={(event) => setKey(field.key, event.target.value)}
              />
            </label>
          );
        }

        if (field.type === "number") {
          return (
            <label key={field.key}>
              {field.label}
              <input
                type="number"
                value={typeof raw === "number" ? raw : Number(raw ?? 0)}
                onChange={(event) => setKey(field.key, Number(event.target.value || 0))}
              />
            </label>
          );
        }

        if (field.type === "boolean") {
          return (
            <label className="admin-check" key={field.key}>
              <input
                type="checkbox"
                checked={Boolean(raw)}
                onChange={(event) => setKey(field.key, event.target.checked)}
              />
              {field.label}
            </label>
          );
        }

        if (field.type === "string-list") {
          const list = Array.isArray(raw) ? raw.map((x) => String(x ?? "")) : [];
          return (
            <StringListField
              key={field.key}
              label={field.label}
              value={list}
              placeholder={field.itemPlaceholder}
              onChange={(next) => setKey(field.key, next)}
            />
          );
        }

        if (field.type === "columns") {
          const cols = Array.isArray(raw)
            ? raw.map((col) =>
                Array.isArray(col) ? col.map((x) => String(x ?? "")) : [],
              )
            : [];
          return (
            <ColumnsField
              key={field.key}
              label={field.label}
              value={cols}
              columnCount={field.columnCount}
              onChange={(next) => setKey(field.key, next)}
            />
          );
        }

        if (field.type === "object") {
          const obj =
            raw && typeof raw === "object" && !Array.isArray(raw)
              ? (raw as Record<string, unknown>)
              : {};
          return (
            <div className="admin-fieldset" key={field.key}>
              <div className="admin-fieldset-head">
                <span>{field.label}</span>
              </div>
              <SchemaFields
                fields={field.fields}
                value={obj}
                onChange={(next) => setKey(field.key, next)}
              />
            </div>
          );
        }

        if (field.type === "array") {
          const list = Array.isArray(raw) ? (raw as Record<string, unknown>[]) : [];
          return (
            <div className="admin-fieldset" key={field.key}>
              <div className="admin-fieldset-head">
                <span>{field.label}</span>
                <button
                  type="button"
                  className="admin-mini-btn"
                  onClick={() =>
                    setKey(field.key, [...list, defaultFromFields(field.fields)])
                  }
                >
                  + Add {field.itemLabel}
                </button>
              </div>
              <div className="admin-repeat-list">
                {list.map((entry, idx) => (
                  <div className="admin-repeat-card" key={idx}>
                    <div className="admin-repeat-head">
                      <strong>
                        {field.itemLabel} #{idx + 1}
                      </strong>
                      <button
                        type="button"
                        className="admin-icon-remove"
                        onClick={() =>
                          setKey(
                            field.key,
                            list.filter((_, i) => i !== idx),
                          )
                        }
                      >
                        Remove
                      </button>
                    </div>
                    <SchemaFields
                      fields={field.fields}
                      value={entry && typeof entry === "object" ? entry : {}}
                      onChange={(nextItem) => {
                        const copy = [...list];
                        copy[idx] = nextItem;
                        setKey(field.key, copy);
                      }}
                    />
                  </div>
                ))}
                {!list.length && (
                  <p className="admin-field-empty">
                    No {field.itemLabel.toLowerCase()}s yet.
                  </p>
                )}
              </div>
            </div>
          );
        }

        if (field.type !== "union") return null;

        // Discriminated union array (e.g. article/project blocks)
        const unionList = Array.isArray(raw) ? (raw as Record<string, unknown>[]) : [];
        const variantKeys = Object.keys(field.variants);
        const firstType = variantKeys[0] ?? "text";

        return (
          <div className="admin-fieldset" key={field.key}>
            <div className="admin-fieldset-head">
              <span>{field.label}</span>
              <button
                type="button"
                className="admin-mini-btn"
                onClick={() => {
                  const v = field.variants[firstType];
                  const fresh = v
                    ? { type: firstType, ...defaultFromFields(v.fields) }
                    : { type: firstType };
                  setKey(field.key, [...unionList, fresh]);
                }}
              >
                + Add {field.itemLabel}
              </button>
            </div>
            <div className="admin-repeat-list">
              {unionList.map((entry, idx) => {
                const currentType =
                  typeof entry?.type === "string" && field.variants[entry.type]
                    ? entry.type
                    : firstType;
                const variant = field.variants[currentType];
                return (
                  <div className="admin-repeat-card" key={idx}>
                    <div className="admin-repeat-head">
                      <select
                        value={currentType}
                        onChange={(event) => {
                          const nextType = event.target.value;
                          const nextVariant = field.variants[nextType];
                          const copy = [...unionList];
                          copy[idx] = nextVariant
                            ? { type: nextType, ...defaultFromFields(nextVariant.fields) }
                            : { type: nextType };
                          setKey(field.key, copy);
                        }}
                      >
                        {variantKeys.map((vKey) => (
                          <option key={vKey} value={vKey}>
                            {field.variants[vKey]?.label ?? vKey}
                          </option>
                        ))}
                      </select>
                      <button
                        type="button"
                        className="admin-icon-remove"
                        onClick={() =>
                          setKey(
                            field.key,
                            unionList.filter((_, i) => i !== idx),
                          )
                        }
                      >
                        Remove
                      </button>
                    </div>
                    {variant && (
                      <SchemaFields
                        fields={variant.fields}
                        value={entry}
                        onChange={(nextItem) => {
                          const copy = [...unionList];
                          copy[idx] = { ...nextItem, type: currentType };
                          setKey(field.key, copy);
                        }}
                      />
                    )}
                  </div>
                );
              })}
              {!unionList.length && (
                <p className="admin-field-empty">
                  No {field.itemLabel.toLowerCase()}s yet.
                </p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

/**
 * Fallback recursive form renderer for dynamic objects (e.g. site settings).
 * Renders strings, numbers, booleans, arrays, and nested objects as real fields.
 */
export function AutoFields({
  value,
  onChange,
}: {
  value: Record<string, unknown>;
  onChange: (next: Record<string, unknown>) => void;
}) {
  function setKey(key: string, nextVal: unknown) {
    onChange({ ...value, [key]: nextVal });
  }

  return (
    <div className="admin-fields-stack">
      {Object.entries(value).map(([key, raw]) => {
        const label = formatKeyLabel(key);

        if (typeof raw === "boolean") {
          return (
            <label className="admin-check" key={key}>
              <input
                type="checkbox"
                checked={raw}
                onChange={(event) => setKey(key, event.target.checked)}
              />
              {label}
            </label>
          );
        }

        if (typeof raw === "number") {
          return (
            <label key={key}>
              {label}
              <input
                type="number"
                value={raw}
                onChange={(event) => setKey(key, Number(event.target.value || 0))}
              />
            </label>
          );
        }

        if (typeof raw === "string" || raw === null || raw === undefined) {
          const text = raw ?? "";
          const lowerKey = key.toLowerCase();
          const isImageKey =
            lowerKey.includes("image") ||
            lowerKey === "src" ||
            lowerKey.includes("avatar") ||
            lowerKey.includes("portrait") ||
            lowerKey.includes("icon");
          const isImageUrl =
            text.startsWith("/images/") ||
            text.startsWith("/uploads/") ||
            /\.(jpe?g|png|webp|gif|svg)$/i.test(text);

          if (isImageKey || isImageUrl) {
            return (
              <ImagePickerField
                key={key}
                label={label}
                value={text}
                onChange={(nextUrl) => setKey(key, nextUrl)}
              />
            );
          }

          const isLong = text.length > 80 || text.includes("\n");

          if (isLong) {
            return (
              <label key={key}>
                {label}
                <textarea
                  rows={3}
                  value={text}
                  onChange={(event) => setKey(key, event.target.value)}
                />
              </label>
            );
          }

          return (
            <label key={key}>
              {label}
              <input
                type="text"
                value={text}
                onChange={(event) => setKey(key, event.target.value)}
              />
            </label>
          );
        }

        if (Array.isArray(raw)) {
          const allStrings = raw.every((item) => typeof item === "string");
          if (allStrings) {
            return (
              <StringListField
                key={key}
                label={label}
                value={raw as string[]}
                onChange={(next) => setKey(key, next)}
              />
            );
          }

          return (
            <div className="admin-fieldset" key={key}>
              <div className="admin-fieldset-head">
                <span>{label}</span>
                {raw.length > 0 && typeof raw[0] === "object" && raw[0] !== null && (
                  <button
                    type="button"
                    className="admin-mini-btn"
                    onClick={() => {
                      const template = Object.fromEntries(
                        Object.entries(raw[0] as Record<string, unknown>).map(
                          ([k, v]) => [
                            k,
                            typeof v === "number"
                              ? 0
                              : typeof v === "boolean"
                                ? false
                                : Array.isArray(v)
                                  ? []
                                  : "",
                          ],
                        ),
                      );
                      setKey(key, [...raw, template]);
                    }}
                  >
                    + Add item
                  </button>
                )}
              </div>
              <div className="admin-repeat-list">
                {raw.map((entry, idx) => (
                  <div className="admin-repeat-card" key={idx}>
                    <div className="admin-repeat-head">
                      <strong>
                        {label} #{idx + 1}
                      </strong>
                      <button
                        type="button"
                        className="admin-icon-remove"
                        onClick={() =>
                          setKey(
                            key,
                            raw.filter((_, i) => i !== idx),
                          )
                        }
                      >
                        Remove
                      </button>
                    </div>
                    {entry && typeof entry === "object" && !Array.isArray(entry) ? (
                      <AutoFields
                        value={entry as Record<string, unknown>}
                        onChange={(nextEntry) => {
                          const copy = [...raw];
                          copy[idx] = nextEntry;
                          setKey(key, copy);
                        }}
                      />
                    ) : (
                      <input
                        type="text"
                        value={String(entry ?? "")}
                        onChange={(event) => {
                          const copy = [...raw];
                          copy[idx] = event.target.value;
                          setKey(key, copy);
                        }}
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>
          );
        }

        return (
          <div className="admin-fieldset" key={key}>
            <div className="admin-fieldset-head">
              <span>{label}</span>
            </div>
            <AutoFields
              value={raw as Record<string, unknown>}
              onChange={(nextObj) => setKey(key, nextObj)}
            />
          </div>
        );
      })}
    </div>
  );
}
