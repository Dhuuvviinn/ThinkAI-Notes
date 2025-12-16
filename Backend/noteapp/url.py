from django.urls import path, re_path
from .views import ai_create_note, note_view, notes_detail_view
from .views import signin_view
from .views import login_view
from .views import logout_view
from .views import me
urlpatterns = [
    path('notes/', note_view, name='note'),
    path('notes/<slug:slug>/', notes_detail_view, name='note-detail'),
    path('signin/', signin_view, name='signin'),
    path("login/",login_view,name="login"),
    path('logout/', logout_view, name='logout'),
    path('me/', me, name='me'),
    path('ai/generate-note/', ai_create_note, name='ai-generate-note'),
]