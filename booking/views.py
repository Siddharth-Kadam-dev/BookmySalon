from django.shortcuts import render


def home(request):
    return render(request, "booking/index.html")


def book_appointment(request):
    return render(request, "booking/bookapp.html")