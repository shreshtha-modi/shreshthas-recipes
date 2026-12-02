# Shreshtha's Favourite Recipes

A static recipe website with ingredients, method and macros for each recipe.

## Put it on GitHub Pages

1. Create a new repository on GitHub, for example `recipes`.
2. Upload everything in this folder (`index.html`, `recipes.json`, `macro.js`, `.nojekyll`, `README.md` and the `img` folder) to the repository. In the web uploader, drag the files and the `img` folder in together, then commit.
3. In the repository go to **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, pick `main` and `/ (root)`, and save.
4. After a minute the site is live at `https://<your-username>.github.io/recipes/`.

Open that link on your phone and use **Add to Home Screen** to keep it like an app.

## Good to know

- Favourites, recipes you add, ticked-off ingredients and photos you choose are saved in the browser on that device. Use **Favourites → Save backup file** to move them to another phone or computer, then **Restore from file** there.
- Opening `index.html` straight from your computer won't load the recipes, because browsers block it. Use GitHub Pages, or run `python3 -m http.server` in this folder and open `http://localhost:8000`.
- Macros are per serving. Some come from the recipe's own published nutrition. The rest are estimates from the listed ingredients, so treat those as a ballpark.
