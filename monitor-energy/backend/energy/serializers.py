from rest_framework import serializers
from .models import EnergyConsumption, DailyStatistics, AnomalyAlert, SavingRecommendation


class EnergyConsumptionSerializer(serializers.ModelSerializer):
    device_name = serializers.CharField(source='device.name', read_only=True)

    class Meta:
        model = EnergyConsumption
        fields = ['id', 'device', 'device_name', 'power', 'energy', 'timestamp']


class DailyStatisticsSerializer(serializers.ModelSerializer):
    device_name = serializers.CharField(source='device.name', read_only=True)

    class Meta:
        model = DailyStatistics
        fields = ['id', 'device', 'device_name', 'date', 'total_energy',
                  'avg_power', 'peak_power', 'cost']


class AnomalyAlertSerializer(serializers.ModelSerializer):
    device_name = serializers.CharField(source='device.name', read_only=True)

    class Meta:
        model = AnomalyAlert
        fields = ['id', 'device', 'device_name', 'anomaly_type',
                  'severity', 'description', 'ml_score', 'current_value',
                  'expected_value', 'detected_at', 'resolved_at']


class SavingRecommendationSerializer(serializers.ModelSerializer):
    device_name = serializers.CharField(source='device.name', read_only=True)

    class Meta:
        model = SavingRecommendation
        fields = ['id', 'device', 'device_name', 'scenario_type',
                  'title', 'description', 'current_cost', 'estimated_savings',
                  'savings_percent', 'implemented', 'created_at']
