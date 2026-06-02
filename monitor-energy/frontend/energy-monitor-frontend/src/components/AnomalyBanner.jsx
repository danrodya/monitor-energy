import React, { useState, useEffect } from 'react';
import { anomalyAPI } from '../services/api';

const severityColors = { high: '#ef4444', medium: '#f59e0b', low: '#3b82f6' };
const severityLabels = { high: 'Высокая', medium: 'Средняя', low: 'Низкая' };

function AnomalyBanner() {
  const [anomalies, setAnomalies] = useState([]);
  const [status, setStatus] = useState('check');

  const fetchAll = async () => {
    try {
      setStatus('check');
      await anomalyAPI.detectAnomalies();
      const res = await anomalyAPI.getAnomalies();
      setAnomalies(res.data);
      setStatus(res.data.length > 0 ? 'alert' : 'ok');
    } catch (err) {
      console.error('AnomalyBanner error:', err);
      setStatus('error');
    }
  };

  const handleResolve = async (id) => {
    try {
      await anomalyAPI.resolveAnomaly(id);
      setAnomalies(prev => prev.filter(a => a.id !== id));
    } catch (err) {
      console.error('Resolve error:', err);
    }
  };

  useEffect(() => {
    fetchAll();
    const i1 = setInterval(fetchAll, 60000);
    return () => clearInterval(i1);
  }, []);

  return (
    <div style={{
      marginBottom: 20, borderRadius: 10, overflow: 'hidden',
      border: status === 'alert' ? '2px solid #ef4444' :
             status === 'error' ? '2px solid #f59e0b' : '2px solid #e5e7eb',
    }}>
      {/* Верхняя строка статуса — видна всегда */}
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: '8px 14px',
        background: status === 'alert' ? '#fef2f2' :
                   status === 'error' ? '#fffbeb' : '#f9fafb',
      }}>
        <div style={{ fontSize: 14, fontWeight: 600 }}>
          {status === 'check' && '⏳ Проверка аномалий...'}
          {status === 'ok' && '✅ Аномалий не обнаружено'}
          {status === 'alert' && `⚠️ Аномалии: ${anomalies.length}`}
          {status === 'error' && '⚠️ Ошибка соединения с сервером'}
        </div>
        <button
          onClick={fetchAll}
          disabled={status === 'check'}
          style={{
            padding: '4px 12px', borderRadius: 6, border: '1px solid #d1d5db',
            background: '#fff', cursor: 'pointer', fontSize: 12,
          }}
        >
          🔄
        </button>
      </div>

      {/* Список аномалий — только если есть */}
      {status === 'alert' && anomalies.map(a => (
        <div key={a.id} style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          padding: '10px 14px', borderTop: '1px solid #fecaca',
          borderLeft: `4px solid ${severityColors[a.severity]}`,
          background: '#fef2f2',
        }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 600, fontSize: 14 }}>{a.device_name}</div>
            <div style={{ fontSize: 13, color: '#6b7280' }}>{a.description}</div>
            <div style={{ fontSize: 12, color: '#9ca3af', marginTop: 2 }}>
              {severityLabels[a.severity]}
              {a.ml_score ? ` | ML: ${(a.ml_score * 100).toFixed(0)}%` : ''}
              {a.current_value ? ` | тек.: ${a.current_value.toFixed(2)}` : ''}
            </div>
          </div>
          <button
            onClick={() => handleResolve(a.id)}
            style={{
              padding: '4px 10px', borderRadius: 4, border: 'none',
              background: '#10b981', color: '#fff', cursor: 'pointer',
              fontSize: 12, whiteSpace: 'nowrap', marginLeft: 10,
            }}
          >
            ✓ Закрыть
          </button>
        </div>
      ))}
    </div>
  );
}

export default AnomalyBanner;
