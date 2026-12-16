"""The text shown on the site. Edit this file to update the portfolio."""

EMAIL = 'eduardosuarezdelvalle@hotmail.com'
GITHUB_URL = 'https://github.com/EduardoSDV'
WEBSITE_URL = 'https://eduardosdv.github.io/cs-cv/'

SKILLS = [
    ('Programming languages', 'Python, Java, C, JavaScript, HTML, CSS'),
    ('Frameworks and libraries', 'Django, Flask, SQLAlchemy, Three.js, Bootstrap'),
    ('Databases and tools', 'SQLite, Git, GitHub, GitHub Pages, PyCharm'),
]

PROJECTS = [
    {
        'name': 'Interactive 3D Portfolio',
        'description': 'This site. The home page is a 3D desk where each object '
                       'opens a page, using raycasting to detect what was clicked.',
        'technologies': 'Python, Django, JavaScript, Three.js',
        'link': f'{GITHUB_URL}/web-01-3d-portfolio',
        'link_text': 'View the code',
    },
    {
        'name': 'Notify',
        'description': 'A notes app with user accounts, where each user can add, '
                       'view, and delete their own private notes.',
        'technologies': 'Python, Flask, SQLAlchemy, SQLite, JavaScript',
        'link': f'{GITHUB_URL}/web-02-notify',
        'link_text': 'View the code',
    },
    {
        'name': 'Personal Website',
        'description': 'My online CV, customized from a Bootstrap template and '
                       'published with GitHub Pages.',
        'technologies': 'HTML, CSS, JavaScript, Bootstrap',
        'link': WEBSITE_URL,
        'link_text': 'Visit the site',
    },
]
