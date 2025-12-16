
from .models import Note
from .serializers import NoteSerializer, AIMessageSerializer
from rest_framework.response import Response 
from rest_framework.decorators import api_view
from rest_framework import status
from django.contrib.auth.models import User
from django.contrib.auth import authenticate,login
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework.decorators import api_view, permission_classes, authentication_classes
from rest_framework.permissions import AllowAny, IsAuthenticated
from django.conf import settings

# noteapp/views.py
from .ai import generate_note
# Create your views here.
access_lifetime = settings.SIMPLE_JWT["ACCESS_TOKEN_LIFETIME"]
refresh_lifetime = settings.SIMPLE_JWT["REFRESH_TOKEN_LIFETIME"]
@api_view(['GET','POST'])
@permission_classes([IsAuthenticated])
def note_view(request):
    if request.method == "GET":
        notes = Note.objects.filter(user = request.user)
        serializer = NoteSerializer(notes, many=True)
        return Response(serializer.data)
    elif request.method == "POST":
        serializer = NoteSerializer(data = request.data)
        print("is valid",serializer)
        if serializer.is_valid():
            serializer.save(user=request.user)
            return Response(serializer.data,status=status.HTTP_201_CREATED)
        else:
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)  
        
@api_view(['GET','PUT','DELETE']) 
@permission_classes([AllowAny])   
def notes_detail_view(request, slug):
    try:
        note = Note.objects.get(slug=slug)
    except Note.DoesNotExist:
        return Response({'error': 'Note not found'}, status=status.HTTP_404_NOT_FOUND)
    if request.method == "GET":
        serializer = NoteSerializer(note)
        return Response(serializer.data)
    elif request.method == "PUT":
        print(request.user,"request data")
        try:
            note=Note.objects.get(slug=slug,user=request.user)
        except Note.DoesNotExist:
            return Response({'error': 'Note not found'}, status=status.HTTP_404_NOT_FOUND) 
        serializer = NoteSerializer(note, data=request.data)
        if serializer.is_valid():
            serializer.save(user=request.user)
            return Response(serializer.data)    
    if request.method == "DELETE":
        note = Note.objects.get(slug=slug)  
        if not note:    
            return Response({'error': 'Note not found'}, status=status.HTTP_404_NOT_FOUND)
        note.delete()
        return Response({"message":"List deleted successfully"},status=status.HTTP_204_NO_CONTENT)
          
@api_view(['POST'])  
@permission_classes([AllowAny])  
def signin_view(request):
    if request.method == "POST":
        email = request.data.get('email')
        password = request.data.get('password')
        print(email,password,"data from frontend")
        username = email.split('@')[0]
        if User.objects.filter(email=email).exists():
            return Response({"error": "User with this email already exists"}, status=status.HTTP_400_BAD_REQUEST)
        
        User.objects.create_user(username=username,email=email,password=password)
        
        return Response({"message": "User created successfully"}, status=status.HTTP_201_CREATED)


@api_view(['POST'])
@permission_classes([AllowAny])
def login_view(request):
    if request.method == "POST":
        email = request.data.get('email')
        password = request.data.get('password')
        if not email or not password:
            return Response({"error": "Email and password are required"}, status=status.HTTP_400_BAD_REQUEST)  
        
        username = email.split('@')[0]
        if User.objects.filter(username=username).exists():
            user = authenticate(username=username, password=password)
            if user is not None:
                refresh_token = RefreshToken.for_user(user)
                response = Response({
                    "message": "Login successful",
                    "refresh": str(refresh_token),
                    "access": str(refresh_token.access_token),
                    "username": user.username,
                    "email": user.email
                    })
                
                cookie_options = {
                    'httponly': True,   
                    'samesite': 'Lax',  
                    'secure': False,
                    'path': '/',
                }
                
                response.set_cookie('access_token', str(refresh_token.access_token), **cookie_options,max_age=access_lifetime.total_seconds() )
                response.set_cookie('refresh_token', str(refresh_token), **cookie_options,max_age=refresh_lifetime.total_seconds() )
                return response
            else:
                return Response({"error": "Invalid password"}, status=status.HTTP_400_BAD_REQUEST) 
        else:
            return Response({"error": "User Not Find"}, status=status.HTTP_400_BAD_REQUEST)    
         
@api_view(['GET'])
@permission_classes([IsAuthenticated])
def me(request):
    user = request.user
    print(user,"user from me view")
    return Response({
        "username": user.username,
        "email": user.email,
        "login": True
    }, status=status.HTTP_200_OK)
            
@api_view(['POST'])
@permission_classes([AllowAny]) 
def logout_view(request):
    if request.method == "POST":
        refresh_token = request.COOKIES.get('refresh_token')
        if not refresh_token:
            return Response({"error": "Refresh token not provided"}, status=status.HTTP_400_BAD_REQUEST)
        try:
            token = RefreshToken(refresh_token)
            token.blacklist()
        except Exception as e:
            return Response({"error": "Invalid refresh token"}, status=status.HTTP_400_BAD_REQUEST)
        
        response = Response({"message": "Logout successful"}, status=status.HTTP_200_OK)
        response.delete_cookie('access_token', path='/')
        response.delete_cookie('refresh_token', path='/')
        
        return response
    
    
    


@api_view(["POST"])
@permission_classes([IsAuthenticated])
def ai_create_note(request):
    serializer = AIMessageSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)

    message = serializer.validated_data["message"]

    ai_data = generate_note(message)

    # PREVIEW ONLY — NO DATABASE SAVE
    return Response({
        "reply": "Here’s a preview. Click Create Note to save it.",
        "title": ai_data.get("title", "Quick Note"),
        "body": ai_data.get("body", message),
        "category": ai_data.get("category", "PERSONAL"),
    }, status=200)
