from django.shortcuts import render

from . import content


def home(request):
    return render(request, 'home.html')


def about(request):
    return render(request, 'about.html', {'skills': content.SKILLS})


def projects(request):
    return render(request, 'projects.html', {'projects': content.PROJECTS})


def contact(request):
    return render(request, 'contact.html', {
        'email': content.EMAIL,
        'github_url': content.GITHUB_URL,
        'website_url': content.WEBSITE_URL,
    })
