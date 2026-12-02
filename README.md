# Shreshtha's Favourite Recipes

A static recipe website with ingredients, method and macros for each recipe.

## Put it on GitHub Pages

1. Create a new repository on GitHub, for example `recipes`.
2. Upload everything in this folder (`index.html`, `recipes.json`, `macro.js`, `.nojekyll`, `README.md` and the `img` folder) to the repository. In the web uploader, drag the files and the `img` folder in together, then commit.
3. In the repository go to **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, pick `main` and `/ (root)`, and save.
4. After a minute the site is live at `https://<your-username>.github.io/recipes/`.

Open that link on your phone and use **Add to Home Screen** to keep it like an app.

## Letting anyone add recipes (Supabase)

Visitors without GitHub can send recipes, which appear for everyone after you approve them.

1. Create a free project at supabase.com.
2. In the project open **SQL Editor → New query**, paste everything from `supabase-setup.sql`, and click **Run**.
3. Open **Project Settings → API Keys** (or **Connect**), copy the **Project URL** and the **publishable** (or `anon` `public`) key, and paste them into `site-config.js`. Never use the `secret` / `service_role` key.
4. Push the change to GitHub.

To approve a recipe: Supabase → **Table Editor → recipes**, tick **approved** on its row, and save. Delete a row to remove a recipe.

## Adding recipes yourself (GitHub)

On the site, open **Add**, then **Save recipes to the website (site owner)**, and connect a GitHub fine-grained token that has **Contents: Read and write** on this repository. The steps are shown on that page. After that, every recipe you add (with its photo) is saved into `my-recipes.json` and `img/mine/` in this repo, and appears on the site for everyone about a minute later. Connect once on each phone or computer you add recipes from.

Because the site now commits to the repo itself, run `git pull` before you push changes from your computer.

## Good to know

- Favourites, ticked-off ingredients, recipes added without connecting GitHub, and photos you choose are saved in the browser on that device. Use **Favourites → Save backup file** to move them to another phone or computer, then **Restore from file** there.
- Opening `index.html` straight from your computer won't load the recipes, because browsers block it. Use GitHub Pages, or run `python3 -m http.server` in this folder and open `http://localhost:8000`.
- Macros are per serving. Some come from the recipe's own published nutrition. The rest are estimates from the listed ingredients, so treat those as a ballpark.
