from django.contrib import admin
from .models import Note
# Register your models here.
class NoteAdmin(admin.ModelAdmin):
    list_display = ['id','title', 'category', 'created_at', 'updated_at', 'user']
admin.site.register(Note, NoteAdmin)