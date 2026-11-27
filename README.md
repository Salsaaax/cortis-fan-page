# CORTIS Fan Page

A fan page dedicated to CORTIS, built with HTML, CSS, and JavaScript for the Front End Basic Study Club (KSM Veterantech UPNVJ 2026). It started as a mini project with plain HTML and CSS and was continued as the final project by adding JavaScript interactivity and a responsive layout.

**Live demo:** [https://cortis-coer-page.vercel.app/]

![Homepage screenshot](images/homepage.png)

## About
This website introduces CORTIS: the members, the discography, concert activities, merch info, and a short profile of the person who made it. It is a fan-made project and is not affiliated with CORTIS or BIGHIT MUSIC.

## Pages

| Page | File | What it contains |
|---|---|---|
| Home | `index.html` | Hero, description, clickable member cards with bio pop-up, discography table, album cards |
| Concert | `concert.html` | Festivals and special stages, live highlight videos, road to the tour timeline |
| Merch | `merch.html` | Official merch list, jastip (proxy buying) guide, question form |
| Login | `login.html` | Login form and register pop-up (simulation only, no data is sent or stored) |
| Profile | `profile.html` | About the creator, interests and skills, contact |

## JavaScript Features

| Feature | Page | What it does |
|---|---|---|
| Hamburger menu | All pages with a navbar | On small screens the navbar collapses into a ☰ button that opens and closes the menu. Closes on link click, Esc, or when the screen is widened again. |
| Member bio pop-up | Home | Clicking a member card opens a floating pop-up with the member's photo, birth date, nationality, position, and fun facts. Navigate with Prev/Next or the arrow keys; close with ✕, Esc, or by clicking outside. |
| Login validation | Login | Checks for empty fields, a valid email format, and a minimum password length. Errors appear under each field; a valid login shows a welcome message and redirects to Home. |
| Show/hide password | Login | An eye icon toggles the password between hidden and visible. |
| Register pop-up | Login | "Create an Account" opens a register form with name, email, password, and password confirmation, each validated before showing a success message. Includes a "Sign up with Google" button (demo message only). |

## Concepts Applied

**HTML**
- Semantic HTML (`header`, `nav`, `main`, `section`, `footer`)
- Text, lists, tables, media, embedded videos, links, and forms
- Intra-page links, external links, and email link

**CSS**
- Box Model, Position (sticky navbar, absolute overlays, fixed pop-ups)
- Selectors, pseudo-classes, and pseudo-elements
- Flexbox and CSS Grid
- Media queries for a responsive layout on desktop, tablet, and mobile
- Transitions for the menu and pop-up animations

**JavaScript**
- Variables, operators (including `%` for looping through members), conditional statements, and loops
- Functions (`openModal`, `closeModal`, `showMember`, `setMenu`, `isValidEmail`, and more)
- DOM manipulation (`querySelector`, `textContent`, `classList`, `createElement`)
- Events (`click`, `submit`, `keydown`, `input`, `resize`)
- Arrays of objects for member data
- Form validation with regular expressions

## Folder Structure

```
cortis-fan-page/
├── index.html
├── concert.html
├── merch.html
├── login.html
├── profile.html
├── README.md
├── css/
│   ├── style.css      # Home and Profile styles, member pop-up
│   ├── navbar.css     # Hamburger menu and mobile navbar
│   ├── concert.css
│   ├── merch.css
│   ├── login.css
│   └── profile.css
├── js/
│   ├── main.js        # Hamburger menu (used on every page with a navbar)
│   ├── members.js     # Member data and bio pop-up
│   └── login.js       # Login validation, show/hide password, register pop-up
└── images/
```

## How to Run

1. Clone the repository:
```
   git clone https://github.com/Salsaaax/cortis-fan-page.git
```
2. Open the folder in VS Code.
3. Open `index.html` in your browser (or use the Live Server extension).

No installation or build step is needed. An internet connection is needed for the Google Fonts, Bootstrap Icons, and embedded YouTube videos.

## Data Sources
Member information is taken from public profiles and K-pop news articles about CORTIS. For official information, see [ibighit.com/CORTIS](https://ibighit.com/CORTIS).

## Author
**Armellia Salsabilla**
Informatics, UPN Veteran Jakarta
GitHub: [@Salsaaax](https://github.com/Salsaaax)