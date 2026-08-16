# AI Assistance Notes — Shopping App Assignment

## Prompts used during development

1. "Scaffold a React app with Vite, and set up Tailwind CSS v4 with the new CSS-first `@import "tailwindcss"` syntax instead of a `tailwind.config.js`."
2. "Set up a Zustand store called `cartStore` with `addToCart`, `removeFromCart`, `changeQty`, and `clearCart`, persisted to localStorage the same way I did it in my drawwithalina project."
3. "Do the same thing for a `likedStore` that toggles items in and out of a liked list."
4. "Write a `useProducts` custom hook that fetches from the Escuela JS API (`https://api.escuelajs.co/api/v1/products`) and filters out the broken placeholder images that API is known to return."
5. "Build a `Header` component with a search input, and a `searchStore` so the search text is shared between the header and the product grid without prop drilling."
6. "Build a `ProductGrid` and `ProductCard` — grid should filter live off the search store, and each card needs an add-to-cart button and a like heart."
7. "When a user clicks a product card, open a separate modal/div showing the full product details (bigger image, description, price) instead of navigating to a new page."
8. "Build a cart drawer and a liked-items drawer that slide in from the side, each reading from their respective Zustand store."
9. "Run a production build and fix any errors so the app actually compiles cleanly."

## How AI assisted throughout the implementation

I used Claude as a coding assistant for the full build since my Copilot free limit ran out.
I described the feature set I wanted (search, cart, liked, product detail view) modeled on
my own drawwithalina project, and had it generate the Zustand stores, the API hook, and the
components one at a time so I could review each piece before moving to the next. It also ran
the actual `npm run build` to catch compile errors before handing the code back.

## Examples of manual improvements / corrections after reviewing the AI-generated code

- Reviewed the `useProducts` hook and confirmed the `images[0].includes('placeimg')` filter
  actually matches the broken entries the Escuela API returns (this API is known to have some
  bad seed data) rather than just trusting the AI's assumption.
- Checked that `ProductModal` and both drawers stop click propagation (`e.stopPropagation()`)
  on the inner container so clicking the content doesn't also trigger the backdrop's `onClose`
  — verified by clicking around a rendered product card.
- Confirmed the qty stepper in `CartDrawer` can't go below 1 (`Math.max(1, i.qty + delta)`)
  instead of letting it hit 0 and looking like a removed item that's still in the list.
- Simplified this build to plain React + Vite (skipping Next.js/MongoDB/JWT auth from
  drawwithalina) since this assignment doesn't need a backend or login — just an
  independent front-end build with an AI assistant, per the task instructions.
