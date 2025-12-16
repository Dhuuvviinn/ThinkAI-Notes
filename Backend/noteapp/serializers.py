from rest_framework import serializers
from .models import Note
class NoteSerializer(serializers.ModelSerializer):
    username = serializers.CharField(source='user.username', read_only=True)
    class Meta:
        model = Note
        fields = ['id', 'title', 'body', 'slug', 'category', 'created_at', 'updated_at', 'user', 'username']
        extra_kwargs = {'user': {'read_only': True}}
        read_only_fields = ['slug', 'created_at', 'updated_at']
        

class AIMessageSerializer(serializers.Serializer):
    message = serializers.CharField()