# Diagrams

Editable Mermaid sources are in [diagrams/](diagrams/). GitHub renders the blocks below.

## 1. Sequence: choosing and switching the language (FR-02, FR-03, AC-01)

Source: [diagrams/sequence-language-switch.mmd](diagrams/sequence-language-switch.mmd)

```mermaid
sequenceDiagram
    actor V as Visitor
    participant B as Browser
    participant S as InfinityFree (static files)
    participant L as localStorage

    V->>B: Opens the site root /
    B->>S: GET /index.html
    S-->>B: Language entry page
    B->>L: read "lang"
    alt saved language exists
        L-->>B: "ru"
        B->>S: GET /ru/index.html
    else no saved language
        L-->>B: null
        B-->>V: Shows KK / RU / EN buttons
        V->>B: Clicks "RU"
        B->>S: GET /ru/index.html
    end
    S-->>B: Russian home page (lang="ru")
    V->>B: On /ru/projects.html clicks "KK"
    B->>L: write lang = "kk"
    B->>S: GET /kk/projects.html
    S-->>B: Same page in Kazakh (lang="kk")
    B-->>V: Projects page in Kazakh
```

## 2. Sequence: contact form (FR-10, FR-11, AC-07, AC-08)

Source: [diagrams/sequence-contact-form.mmd](diagrams/sequence-contact-form.mmd)

```mermaid
sequenceDiagram
    actor V as Visitor
    participant F as Contact form (form.js)
    participant M as Messages (data-* attributes)
    participant E as Visitor's email app

    V->>F: Fills name, email, message and clicks "Open email"
    F->>F: validate(fields)
    alt input is invalid
        F->>M: get message for error code in current language
        M-->>F: "Введите корректный email..."
        F-->>V: Shows error next to the field, sets aria-invalid, focuses field
    else input is valid
        F->>F: build mailto: URL (encodeURIComponent)
        F->>E: window.location = mailto URL
        E-->>V: Draft to emilakshabayev10@gmail.com
        Note over F,E: No data is sent to a server
    end
```

## 3. Component diagram: source, build and output

Source: [diagrams/components.mmd](diagrams/components.mmd)

```mermaid
flowchart LR
    subgraph Source["Repository (source)"]
        content["content/kk.json<br>content/ru.json<br>content/en.json<br><i>texts and metadata</i>"]
        templates["src/templates/*.html<br><i>layout, header, footer</i>"]
        css["src/css/style.css<br><i>tokens, light/dark theme</i>"]
        js["src/js/<br>theme.js, menu.js,<br>lang.js, form.js"]
        assets["src/assets/<br>fonts, icons, photo"]
        build["scripts/build.mjs<br><i>Node, no dependencies</i>"]
    end

    subgraph Output["dist/ (uploaded to InfinityFree)"]
        entry["index.html<br>language entry"]
        pages["kk/ ru/ en/<br>6 pages each"]
        static["css/ js/ assets/"]
    end

    content --> build
    templates --> build
    build --> entry
    build --> pages
    css --> static
    js --> static
    assets --> static

    subgraph Browser
        page["HTML page"]
        store[("localStorage:<br>lang, theme")]
    end
    pages --> page
    static --> page
    page <--> store
```
