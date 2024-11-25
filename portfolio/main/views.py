from django.shortcuts import render

def home(request):
    return render(request, 'home.html')  # Renders a template named home.html

def about(request):
    return render(request, 'about.html')

def projects(request):
    # Add project data
    projects = [
        {'name': 'Math Solver', 'description': 'A tool to solve equations and graph functions', 'link': '/project1/'},
        {'name': 'Weather App', 'description': 'Track real-time weather updates', 'link': '/project2/'},
        {'name': '3D Portfolio', 'description': 'An interactive 3D portfolio using Django and Three.js', 'link': '/project3/'},
    ]
    return render(request, 'projects.html', {'projects': projects})  # Pass the projects to the template

def contact(request):
    return render(request, 'contact.html')
