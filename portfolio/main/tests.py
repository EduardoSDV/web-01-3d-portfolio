import re

from django.contrib.staticfiles import finders
from django.test import SimpleTestCase
from django.urls import reverse

from . import content


class PageTests(SimpleTestCase):
    def test_every_page_loads(self):
        for name in ('home', 'about', 'projects', 'contact'):
            with self.subTest(page=name):
                self.assertEqual(self.client.get(reverse(name)).status_code, 200)

    def test_unknown_page_returns_404(self):
        self.assertEqual(self.client.get('/project1/').status_code, 404)

    def test_each_desk_object_links_to_its_page(self):
        page = self.client.get(reverse('home')).content.decode()
        links = dict(re.findall(r'data-object="(\w+)" href="([^"]+)"', page))
        self.assertEqual(links, {
            'books': reverse('about'),
            'monitor': reverse('projects'),
            'phone': reverse('contact'),
        })

    def test_every_project_is_listed_with_a_full_link(self):
        response = self.client.get(reverse('projects'))
        for project in content.PROJECTS:
            with self.subTest(project=project['name']):
                self.assertContains(response, project['name'])
                self.assertContains(response, f'href="{project["link"]}"')
                self.assertTrue(project['link'].startswith('https://'))

    def test_contact_page_has_email_link(self):
        response = self.client.get(reverse('contact'))
        self.assertContains(response, f'href="mailto:{content.EMAIL}"')

    def test_static_files_exist(self):
        for path in ('css/style.css', 'js/app.js'):
            with self.subTest(file=path):
                self.assertIsNotNone(finders.find(path))
