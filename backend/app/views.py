from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
import json
from .models import UserProfile

@csrf_exempt
def login(request):
    data = json.loads(request.body)
    print(f"Received data: {data}")
    response = JsonResponse({
        'message': 'Hello, your data was received successfully!'
    })

    response["Access-Control-Allow-Origin"] = "*"
    return response

@csrf_exempt
def register(request):
    data = json.loads(request.body)
    print(f"Received data: {data}")
    username = data.get('username')
    email = data.get('email')
    password = data.get('password')
    user = UserProfile(username=username, email=email, password=password)
    user.save()
    response = JsonResponse({
        'message': 'Hello, your data was received successfully!'
    })

    response["Access-Control-Allow-Origin"] = "*"
    return response