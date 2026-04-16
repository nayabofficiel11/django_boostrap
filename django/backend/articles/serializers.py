from rest_framework import serializers
from .models import Article


class ArticleSerializer(serializers.ModelSerializer):
    auteur = serializers.CharField(source='created_by.username', read_only=True)

    class Meta:
        model = Article
        fields = ['id', 'titre', 'auteur', 'contenu', 'date_creation', 'date_modif']
        read_only_fields = ['id', 'auteur', 'date_creation', 'date_modif']

    def validate_titre(self, value):
        if not value.strip():
            raise serializers.ValidationError("Le titre est obligatoire.")
        return value

    def validate_contenu(self, value):
        if not value.strip():
            raise serializers.ValidationError("Le contenu est obligatoire.")
        return value
