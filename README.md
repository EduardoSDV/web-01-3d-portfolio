# Interactive 3D Portfolio

My portfolio website. The home page is a 3D desk: click the books, the monitor, or the phone to open the About, Projects, or Contact page.

**Built with:** Python, Django, JavaScript, and Three.js

## How it works

- **3D scene:** [app.js](portfolio/main/static/js/app.js) builds the desk from simple shapes, with lighting and shadows.
- **Clicking objects:** the mouse position is converted into 3D space, and a ray is cast from the camera to find the object underneath (raycasting).
- **Labels:** each object has a normal link, which is placed above it by projecting its 3D position onto the screen. The site still works with a keyboard, or in a browser that can't show 3D.
- **Pages:** Django views fill reusable templates with the text in [content.py](portfolio/main/content.py).

## Run it

Requires Python 3.8 or newer, and an internet connection to load Three.js.

```
python -m venv .venv
.venv\Scripts\activate          # macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
cd portfolio
python manage.py runserver
```

Then open http://127.0.0.1:8000. There is no database to set up.

## Run the tests

From the `portfolio` folder:

```
python manage.py test
```

## Settings for a real server

| Environment variable | Purpose |
|---|---|
| `DJANGO_DEBUG` | Set to `0` to turn off debug mode |
| `DJANGO_SECRET_KEY` | Required when debug mode is off |
| `DJANGO_ALLOWED_HOSTS` | Your domain names, separated by commas |

With debug mode off, Django doesn't serve the CSS and JavaScript itself. Run `python manage.py collectstatic` and have your web server serve the `staticfiles` folder.
